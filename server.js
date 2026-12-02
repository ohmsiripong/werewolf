'use strict';
/* Werewolf server: zero dependencies. Rooms live in memory and are snapshotted to data/rooms.json.
   The server is the single source of truth, so hidden roles never reach a player's phone.
   Night actions are made by the players themselves on their own screens. */
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const DIR = __dirname;
const DATA_DIR = process.env.DATA_DIR || path.join(DIR, 'data');
const DATA_FILE = path.join(DATA_DIR, 'rooms.json');
const PERSIST = process.env.PERSIST !== '0';
const MAX_ROOMS = 2000;
const MAX_PEOPLE = 24;
const ROOM_TTL = 24 * 3600 * 1000;
const STATIC = { '/': 'index.html', '/index.html': 'index.html', '/app.js': 'app.js', '/style.css': 'style.css' };

/* ---------- role table (data-driven) ---------- */
const ROLES = {
  villager: { th: 'ชาวบ้าน', en: 'Villager', team: 'village' },
  seer: { th: 'ผู้หยั่งรู้', en: 'Seer', team: 'village' },
  mystic: { th: 'ผู้หยั่งรู้ลึกลับ', en: 'Mystic Seer', team: 'village' },
  apprentice: { th: 'ศิษย์ผู้หยั่งรู้', en: 'Apprentice Seer', team: 'village' },
  bodyguard: { th: 'บอดี้การ์ด', en: 'Bodyguard', team: 'village' },
  witch: { th: 'แม่มด', en: 'Witch', team: 'village' },
  hunter: { th: 'นายพราน', en: 'Hunter', team: 'village' },
  mason: { th: 'สมาชิกสมาคม', en: 'Mason', team: 'village' },
  lycan: { th: 'มนุษย์หมาป่า', en: 'Lycan', team: 'village' },
  diseased: { th: 'ผู้ติดเชื้อ', en: 'Diseased', team: 'village' },
  prince: { th: 'เจ้าชาย', en: 'Prince', team: 'village' },
  idiot: { th: 'คนโง่', en: 'Idiot', team: 'village' },
  mayor: { th: 'นายกเทศมนตรี', en: 'Mayor', team: 'village' },
  toughguy: { th: 'คนถึก', en: 'Tough Guy', team: 'village' },
  spellcaster: { th: 'นักร่ายมนตร์', en: 'Spellcaster', team: 'village' },
  cursed: { th: 'ผู้ต้องคำสาป', en: 'Cursed', team: 'village' },
  cupid: { th: 'กามเทพ', en: 'Cupid', team: 'village' },
  oldhag: { th: 'แม่มดเฒ่า', en: 'Old Hag', team: 'village' },
  doppelganger: { th: 'ผู้เลียนแบบ', en: 'Doppelganger', team: 'village' },
  drunk: { th: 'คนเมา', en: 'Drunk', team: 'village' },
  ghost: { th: 'ผี', en: 'Ghost', team: 'village' },
  wolf: { th: 'หมาป่า', en: 'Werewolf', team: 'wolf', pack: true },
  wolfcub: { th: 'ลูกหมาป่า', en: 'Wolf Cub', team: 'wolf', pack: true },
  wolfman: { th: 'หมาป่าพราง', en: 'Wolf Man', team: 'wolf', pack: true },
  minion: { th: 'สมุนหมาป่า', en: 'Minion', team: 'wolf' },
  vampire: { th: 'แวมไพร์', en: 'Vampire', team: 'vampire' },
  cultleader: { th: 'ผู้นำลัทธิ', en: 'Cult Leader', team: 'cult' },
  tanner: { th: 'ช่างฟอกหนัง', en: 'Tanner', team: 'tanner' }
};
const ROLE_KEYS = Object.keys(ROLES);
const PACK = ROLE_KEYS.filter((k) => ROLES[k].pack);
const NIGHT_ROLES = ['seer', 'mystic', 'bodyguard', 'witch', 'spellcaster', 'oldhag', 'vampire', 'cultleader', 'cupid', 'doppelganger'];
const FIRST_NIGHT = ['cupid', 'doppelganger']; // act once, on their first night (drunk: night 3)
const seenAsWolf = (role) => role === 'wolf' || role === 'wolfcub' || role === 'lycan';
const maxCount = (k) => (k === 'wolf' ? 12 : k === 'mason' || k === 'vampire' ? 3 : k === 'villager' ? 0 : 1);
const DRUNK_NEVER = ['drunk', 'cupid', 'doppelganger', 'ghost', 'mason']; // cards that cannot be the Drunk's hidden role
const GHOST_QUOTA = 4;
const AUTO_PRIORITY = ['seer', 'bodyguard', 'witch', 'hunter', 'prince', 'mayor', 'toughguy', 'spellcaster', 'lycan', 'diseased', 'idiot', 'apprentice', 'mason'];

let rooms = {};
const conns = {}; // 'CODE:pid' -> Set(res)

if (PERSIST) { try { rooms = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')); Object.values(rooms).forEach(migrate); } catch (e) { rooms = {}; } }

let saveT = null;
function save() {
  if (!PERSIST || saveT) return;
  saveT = setTimeout(() => {
    saveT = null;
    try {
      fs.mkdirSync(DATA_DIR, { recursive: true });
      const tmp = DATA_FILE + '.tmp';
      fs.writeFileSync(tmp, JSON.stringify(rooms));
      fs.renameSync(tmp, DATA_FILE);
    } catch (e) { /* disk may be read-only; the game still works in memory */ }
  }, 800);
}

/* ---------- helpers ---------- */
const rnd = (n) => crypto.randomBytes(n).toString('hex');
const cnt = (r, k) => (r.cfg.counts[k] || 0);
const byJoin = (a, b) => a.joinedAt - b.joinedAt;
const players = (r) => Object.values(r.people).filter((p) => p.id !== r.mod).sort(byJoin);
const nPlayers = (r) => (r.phase === 'lobby' ? players(r).length : r.order.length);
const specialN = (r) => ROLE_KEYS.reduce((s, k) => s + (k === 'villager' ? 0 : cnt(r, k)), 0);
const villN = (r) => nPlayers(r) + (cnt(r, 'drunk') ? 1 : 0) - specialN(r); // with a Drunk the deck has one extra card, kept face down
const alive = (r) => r.order.filter((id) => !r.dead.includes(id));
const roleOf = (r, id) => r.roles[id] && r.roles[id].role;
const teamOf = (r, id) => (r.sec.team[id]) || (ROLES[roleOf(r, id)] || {}).team;
const isPack = (r, id) => PACK.includes(roleOf(r, id));
const nameOf = (r, id) => (r.people[id] && r.people[id].name) || 'ผู้เล่น';
const rn = (k) => (ROLES[k] ? ROLES[k].en + ' (' + ROLES[k].th + ')' : k);
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = crypto.randomInt(i + 1); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
const lg = (r, k, t) => { const l = r.sec.log; l.push({ r: r.round, k, t }); if (l.length > 600) l.shift(); }; // recap log: n = night, d = day, x = death
const pushNews = (r, t, k) => { r.news.push({ r: r.round, t, k: k || null }); r.news = r.news.slice(-40); lg(r, 'd', t); }; // k: death | calm | expelled | muted | info (shown on the morning card)
const notice = (r, id, t) => { const l = (r.sec.notices[id] = r.sec.notices[id] || []); l.push({ r: r.round, t }); if (l.length > 30) l.shift(); };
const alertP = (r, id, t) => { notice(r, id, t); (r.sec.alerts[id] = r.sec.alerts[id] || []).push(t); }; // private note + full-screen alert that must be acknowledged
const weight = (r, id) => (roleOf(r, id) === 'mayor' ? 2 : 1);

function cfgError(r) {
  const n = nPlayers(r);
  if (n < 4) return 'ต้องมีผู้เล่นอย่างน้อย 4 คน';
  const pack = PACK.reduce((s, k) => s + cnt(r, k), 0);
  if (cnt(r, 'wolf') < 1) return 'ต้องมีหมาป่าอย่างน้อย 1 ตัว';
  if (pack * 2 >= n) return 'ฝั่งหมาป่าเยอะเกินไป';
  if ((pack + cnt(r, 'vampire') + cnt(r, 'cultleader')) * 2 >= n - cnt(r, 'ghost')) return 'ฝ่ายตรงข้ามชาวบ้านเยอะเกินไป';
  if (villN(r) < 0) return 'จำนวนบทบาทมากกว่าจำนวนผู้เล่น';
  if (cnt(r, 'mason') === 1) return 'สมาชิกสมาคมต้องมี 2 หรือ 3 คน';
  if (cnt(r, 'apprentice') && !(cnt(r, 'seer') || cnt(r, 'mystic'))) return 'ศิษย์ต้องมีผู้หยั่งรู้หรือผู้หยั่งรู้ลึกลับด้วย';
  return null;
}
function autoCounts(n) {
  const wolf = n <= 6 ? 1 : n <= 10 ? 2 : n <= 14 ? 3 : 4;
  const c = { wolf };
  let room = n - wolf - Math.max(1, Math.floor(n / 6));
  for (const k of AUTO_PRIORITY) {
    const need = k === 'mason' ? 2 : 1;
    if (room >= need) { c[k] = need; room -= need; }
  }
  return c;
}
const defaultCfg = () => ({ counts: { wolf: 2, seer: 1, bodyguard: 1, hunter: 1 }, reveal: true, tie: 'revote', defSec: 60, relaxed: false });

function newRoom(code) {
  return {
    code, created: Date.now(), touched: Date.now(), mod: null, people: {},
    phase: 'lobby', round: 0, cfg: defaultCfg(),
    order: [], roles: {}, dead: [], revealed: {}, news: [], winner: null, winners: [], timerEnd: 0,
    muted: [], expelled: [], recalled: false, signs: [], vote: null, lastTally: null, lastVote: null, stats: { failedVotes: 0, votes: 0 },
    sec: freshSec()
  };
}
function freshSec() {
  return {
    night: freshNight(false, 1), potions: {}, lastGuard: {}, hurt: {}, noKillNext: false, cubNext: false, pendingHunters: [], princeUsed: {}, notices: {},
    team: {}, lovers: [], copy: {}, bitten: {}, curse: [], ghostSent: {}, ghostUsed: {}, alerts: {}, log: [], hidden: null, flag: null, punished: []
  };
}
function migrate(r) { // rooms saved by an older version
  r.expelled = r.expelled || []; r.signs = r.signs || []; r.recalled = !!r.recalled;
  const d = freshSec(), s = r.sec;
  ['team', 'lovers', 'copy', 'bitten', 'curse', 'ghostSent', 'ghostUsed', 'alerts', 'log', 'punished'].forEach((k) => { if (!s[k]) s[k] = d[k]; });
}
function freshNight(blocked, kills) { return { acts: {}, victims: null, kills, blocked: !!blocked }; }
function newCode() {
  const A = 'ABCDEFGHJKMNPQRSTUVWXYZ';
  for (let t = 0; t < 50; t++) {
    let c = '';
    for (let i = 0; i < 4; i++) c += A[crypto.randomInt(A.length)];
    if (!rooms[c]) return c;
  }
  return null;
}
function addPerson(r, name) {
  let nm = String(name || '').trim().slice(0, 14);
  if (!nm) nm = 'ผู้เล่น';
  const taken = new Set(Object.values(r.people).map((p) => p.name));
  if (taken.has(nm)) { let i = 2; while (taken.has(nm.slice(0, 12) + i)) i++; nm = nm.slice(0, 12) + i; }
  const p = { id: rnd(4), token: rnd(16), name: nm, joinedAt: Date.now(), ready: false };
  r.people[p.id] = p;
  return p;
}
const isOnline = (r, id) => !!(conns[r.code + ':' + id] && conns[r.code + ':' + id].size);

/* ---------- night helpers ---------- */
const packAlive = (r) => alive(r).filter((id) => isPack(r, id));
const actDone = (r, id) => !!(r.sec.night.acts[id] && r.sec.night.acts[id].done);
const victimPool = (r) => alive(r).filter((id) => !isPack(r, id));
const killsNeeded = (r) => Math.min(r.sec.night.kills, victimPool(r).length);
const locked = (r) => r.sec.night.blocked || r.sec.night.victims !== null;
function actors(r) {
  const n = r.sec.night;
  return alive(r).filter((id) => {
    const role = roleOf(r, id);
    if (FIRST_NIGHT.includes(role)) return r.round === 1;
    if (role === 'mason') return r.round === 1 || !!(r.sec.flag && alive(r).includes(r.sec.flag.target));
    return NIGHT_ROLES.includes(role) || (isPack(r, id) && !n.blocked);
  });
}
const nightAllDone = (r) => actors(r).every((id) => actDone(r, id));
function pickVictims(r) {
  const t = {};
  packAlive(r).forEach((id) => { const a = r.sec.night.acts[id]; if (a && a.targets) a.targets.forEach((x) => { t[x] = (t[x] || 0) + 1; }); });
  const ids = shuffle(Object.keys(t).filter((x) => alive(r).includes(x)));
  ids.sort((a, b) => t[b] - t[a]);
  return ids.slice(0, r.sec.night.kills);
}
function lockVictims(r) {
  const n = r.sec.night;
  if (n.victims !== null || n.blocked) return;
  const ps = packAlive(r);
  if (ps.length && ps.every((id) => actDone(r, id))) n.victims = pickVictims(r);
}
function nightInfo(r) {
  return {
    required: actors(r).map((id) => ({ id, role: roleOf(r, id), done: actDone(r, id) })),
    victims: r.sec.night.victims, blocked: r.sec.night.blocked, kills: r.sec.night.kills, allDone: nightAllDone(r)
  };
}

/* ---------- vote helpers ---------- */
const voters = (r) => alive(r).filter((id) => !r.expelled.includes(id)); // the Old Hag's victim neither votes nor is voted on
const confirmEligible = (r) => (r.vote ? voters(r).filter((id) => id !== r.vote.accused) : []);
const idiotsAlive = (r) => voters(r).filter((id) => roleOf(r, id) === 'idiot');
function ballotTally(r) {
  const t = {}; let skip = 0;
  voters(r).forEach((id) => {
    const b = r.vote.ballots[id];
    if (!b) return;
    if (b === 'skip') skip++; else t[b] = (t[b] || 0) + weight(r, id);
  });
  return { t, skip };
}

/* ---------- views: what each person is allowed to see ---------- */
function view(r, me) {
  const isMod = r.mod === me.id;
  const pend = r.sec.pendingHunters[0] || null;
  const v = {
    now: Date.now(), code: r.code, phase: r.phase, round: r.round, cfg: r.cfg, order: r.order, dead: r.dead,
    revealed: r.revealed, expelled: r.expelled, recalled: r.recalled, signs: r.signs, news: r.news, winner: r.winner, winners: r.winners, timerEnd: r.timerEnd, muted: r.muted,
    lastTally: r.lastTally, lastVote: r.lastVote, stats: r.stats,
    people: Object.values(r.people).sort(byJoin).map((p) => ({ id: p.id, name: p.name, ready: p.ready, online: isOnline(r, p.id), mod: p.id === r.mod })),
    me: { id: me.id, name: me.name, isMod },
    hunter: { pending: !!pend, me: pend === me.id },
    cfgErr: r.phase === 'lobby' ? cfgError(r) : null
  };
  v.announced = !(r.phase === 'ended' && r.announced === false);
  if (!v.announced) {
    v.announceIn = Math.max(0, (r.announceBy || 0) - Date.now());
    if (!isMod) { v.winner = null; v.winners = []; v.revealed = {}; }
  }
  if (r.phase === 'ended' && v.announced) v.recap = r.sec.log;
  if (r.vote) {
    const q = r.vote;
    const elig = confirmEligible(r);
    const conf = { kill: 0, spare: 0, pressed: 0, eligible: elig.length };
    if (q.confirm) elig.forEach((id) => { const c = q.confirm[id]; if (c) { conf.pressed++; conf[c]++; } });
    v.vote = {
      stage: q.stage, attempt: q.attempt, cands: q.cands, accused: q.accused, defenders: q.defenders, defFor: q.defFor,
      cast: voters(r).filter((id) => q.ballots[id]).length, voters: voters(r).length, conf,
      myBallot: q.ballots[me.id] || null, myConfirm: (q.confirm && q.confirm[me.id]) || null,
      iAmReal: !!(q.real && q.real.includes(me.id))
    };
  }
  if (isMod) {
    v.roles = r.roles;
    v.sec = { pendingHunters: r.sec.pendingHunters, night: r.sec.night, potions: r.sec.potions, hurt: r.sec.hurt, lovers: r.sec.lovers, team: r.sec.team, copy: r.sec.copy, bitten: r.sec.bitten, curse: r.sec.curse, hidden: r.sec.hidden, flag: r.sec.flag, punished: r.sec.punished };
    if (r.phase === 'night') v.nightInfo = nightInfo(r);
    if (r.vote) { v.vote.ballots = r.vote.ballots; v.vote.confirmMap = r.vote.confirm || {}; v.vote.real = r.vote.real || []; }
  } else {
    const ro = r.roles[me.id];
    if (ro) v.myRole = { role: ro.role, mates: ro.mates, was: ro.was || null, team: teamOf(r, me.id) };
    v.myNotices = r.sec.notices[me.id] || [];
    if (r.sec.lovers.includes(me.id)) v.myLover = r.sec.lovers.find((x) => x !== me.id);
    if (r.sec.copy[me.id]) v.myCopy = r.sec.copy[me.id];
    if (ro && ro.role === 'ghost' && r.dead.includes(me.id)) v.ghost = { canSend: r.phase === 'day' && r.sec.ghostSent[me.id] !== r.round && ghostLeft(r, me.id) > 0, left: ghostLeft(r, me.id), roles: allRoles(r) };
    if (r.sec.alerts[me.id] && r.sec.alerts[me.id].length) v.myAlert = r.sec.alerts[me.id][0];
    if (r.phase === 'night' && r.order.includes(me.id) && !r.dead.includes(me.id) && ro) {
      const n = r.sec.night, a = n.acts[me.id], role = ro.role;
      const mn = { role, done: !!(a && a.done) };
      if (PACK.includes(role)) {
        mn.kind = 'wolf'; mn.blocked = n.blocked; mn.need = killsNeeded(r); mn.mine = (a && a.targets) || [];
        mn.locked = locked(r); mn.victims = n.victims; mn.picks = {};
        packAlive(r).forEach((id) => { const x = n.acts[id]; if (x && x.targets) mn.picks[id] = x.targets; });
        mn.pool = victimPool(r);
      } else if (role === 'seer' || role === 'mystic') {
        mn.kind = role; mn.mine = (a && a.target) || null;
        if (a && a.done && a.target) mn.result = role === 'seer' ? { target: a.target, wolf: seenAsWolf(roleOf(r, a.target)) } : { target: a.target, role: roleOf(r, a.target) };
      } else if (role === 'bodyguard') {
        mn.kind = 'bodyguard'; mn.mine = (a && a.target) || null; mn.last = r.sec.lastGuard[me.id] || null;
      } else if (role === 'witch') {
        mn.kind = 'witch'; mn.locked = locked(r); mn.victims = locked(r) ? (n.victims || []) : [];
        mn.potions = r.sec.potions[me.id] || { heal: false, poison: false };
        if (a && a.done) { mn.usedSave = a.save || null; mn.usedPoison = a.poison || null; }
      } else if (role === 'spellcaster' || role === 'oldhag' || role === 'cultleader' || role === 'doppelganger') {
        mn.kind = role; mn.mine = (a && a.target) || null;
      } else if (role === 'vampire') {
        mn.kind = 'vampire'; mn.mine = (a && a.target) || null;
      } else if (role === 'cupid') {
        mn.kind = 'cupid'; mn.mine = (a && a.targets) || [];
      } else if (role === 'mason') {
        mn.kind = 'mason'; mn.first = r.round === 1; mn.flag = (!mn.first && r.sec.flag) ? r.sec.flag.target : null; mn.punish = !!(a && a.punish);
      }
      if (mn.kind && (PACK.includes(role) || actors(r).includes(me.id))) v.myNight = mn;
    }
  }
  return v;
}
function send(res, v) { res.write('data: ' + JSON.stringify(v) + '\n\n'); }
function broadcast(r) {
  r.touched = Date.now();
  Object.values(r.people).forEach((p) => {
    const s = conns[r.code + ':' + p.id];
    if (s) s.forEach((res) => send(res, view(r, p)));
  });
  save();
}
function closeConns(code, pid, evt) {
  const s = conns[code + ':' + pid];
  if (!s) return;
  s.forEach((res) => { try { res.write('event: ' + evt + '\ndata: {}\n\n'); res.end(); } catch (e) { /* closed */ } });
  delete conns[code + ':' + pid];
}

/* ---------- ghost signs ---------- */
const SIGN_TXT = { wolf: '🐺 หมาป่า', village: '🏡 ชาวบ้าน', other: '❓ ฝ่ายอื่น', yes: 'ใช่', no: 'ไม่ใช่', maybe: 'ไม่แน่ใจ' };
function signError(r, b) {
  if (b.kind === 'point') return alive(r).includes(b.target) ? null : 'เลือกผู้เล่นที่ยังมีชีวิต';
  if (b.kind === 'team') return ['wolf', 'village', 'other'].includes(b.val) ? null : 'ไม่ถูกต้อง';
  if (b.kind === 'answer') return ['yes', 'no', 'maybe'].includes(b.val) ? null : 'ไม่ถูกต้อง';
  return 'ไม่ถูกต้อง';
}
const ghostLeft = (r, id) => GHOST_QUOTA - (r.sec.ghostUsed[id] || 0);

/* ---------- game logic ---------- */
function allRoles(r) { const o = {}; r.order.forEach((id) => { if (r.roles[id]) o[id] = r.roles[id].role; }); return o; }
function endGame(r, faction, soloId) {
  if (r.winner) return;
  r.winner = faction;
  r.winners = faction === 'tanner' ? [soloId] : faction === 'lovers' ? r.sec.lovers.slice() : r.order.filter((id) => teamOf(r, id) === faction);
  r.winners = r.winners.filter((id) => !r.sec.punished.includes(id)); // someone punished by the Masons loses even if their side wins
  lg(r, 'x', 'เกมจบ: ' + ({ village: 'ชาวบ้านชนะ', wolf: 'ฝ่ายหมาป่าชนะ', tanner: 'Tanner ชนะ', lovers: 'คู่รักชนะ', vampire: 'ฝ่ายแวมไพร์ชนะ', cult: 'ฝ่ายลัทธิชนะ' }[faction] || faction));
  r.phase = 'ended'; r.timerEnd = 0; r.vote = null; r.revealed = allRoles(r);
  r.announced = false; r.announceBy = Date.now() + 15000; // the result is held back until the Moderator announces it (or 15 s pass)
}
/* Win engine. Priority: lovers (last two standing) > cult > vampire > wolf > village. The Tanner wins at execution time.
   Lovers from different teams form their own faction and are counted in none of the other factions. */
function checkEnd(r) {
  if (r.winner || r.sec.pendingHunters.length) return;
  const A = alive(r), s = r.sec, n = A.length;
  const mixed = s.lovers.length === 2 && s.lovers.every((x) => A.includes(x)) && teamOf(r, s.lovers[0]) !== teamOf(r, s.lovers[1]);
  if (mixed && n === 2) return endGame(r, 'lovers');
  let wolf = 0, vamp = 0, cult = 0;
  A.forEach((id) => {
    if (mixed && s.lovers.includes(id)) return;
    if (isPack(r, id)) wolf++;
    else if (teamOf(r, id) === 'vampire') vamp++;
    else if (teamOf(r, id) === 'cult') cult++;
  });
  if (!wolf && !vamp && !cult && !mixed) return endGame(r, 'village');
  if (cult && cult === n) return endGame(r, 'cult');
  if (vamp && vamp * 2 >= n) return endGame(r, 'vampire');
  if (wolf && wolf * 2 >= n) return endGame(r, 'wolf');
}
/* Give a player a new role mid-game (Doppelganger copying, Drunk sobering up). */
function assume(r, d, role, was, msg) {
  const s = r.sec, me = r.roles[d];
  me.role = role; me.was = was || 'doppelganger'; me.mates = []; delete s.team[d];
  const group = PACK.includes(role) ? (x) => PACK.includes(roleOf(r, x)) : role === 'vampire' ? (x) => roleOf(r, x) === 'vampire' : null;
  if (group) {
    const others = alive(r).filter((x) => x !== d && group(x));
    me.mates = others.slice();
    others.forEach((x) => { r.roles[x].mates = (r.roles[x].mates || []).concat(d); notice(r, x, nameOf(r, d) + ' กลายเป็นพวกเดียวกับคุณแล้ว'); });
  } else if (role === 'minion') me.mates = alive(r).filter((x) => PACK.includes(roleOf(r, x)));
  else if (role === 'apprentice') me.mates = alive(r).filter((x) => roleOf(r, x) === 'seer' || roleOf(r, x) === 'mystic');
  if (role === 'witch') s.potions[d] = { heal: true, poison: true };
  alertP(r, d, msg || 'คนที่คุณเลียนแบบตายแล้ว คุณกลายเป็น ' + rn(role) + ' ใช้พลังได้ตั้งแต่คืนถัดไป');
  lg(r, 'x', nameOf(r, d) + ' ' + (was === 'drunk' ? 'สร่างเมา' : 'เลียนแบบสำเร็จ') + ' กลายเป็น ' + rn(role));
}
/* The one place where a death happens, so every side effect lives here. */
function kill(r, id, cause) {
  if (r.dead.includes(id)) return false;
  const role = roleOf(r, id), s = r.sec;
  r.dead.push(id);
  lg(r, 'x', nameOf(r, id) + ' (' + rn(role) + ') เสียชีวิต: ' + ({ wolf: 'ถูกหมาป่าฆ่า', poison: 'ถูกยาพิษ', vote: 'ถูกโหวตประหาร', shot: 'ถูกนายพรานยิง', bite: 'ถูกแวมไพร์กัด', love: 'ตรอมใจตามคู่รัก', wound: 'บาดเจ็บจากหมาป่าเมื่อคืนก่อน', mason: 'ถูก Mason ลงโทษ' }[cause] || cause));
  if (r.cfg.reveal) r.revealed[id] = role;
  delete s.hurt[id]; delete s.bitten[id];
  if (role === 'hunter') s.pendingHunters.push(id);
  if (role === 'wolfcub') s.cubNext = true;
  if (role === 'diseased' && cause === 'wolf') s.noKillNext = true;
  if (role === 'seer' || role === 'mystic') {
    const ap = alive(r).find((x) => roleOf(r, x) === 'apprentice');
    if (ap) {
      r.roles[ap].role = 'seer'; r.roles[ap].was = 'apprentice'; // always an ordinary Seer
      alertP(r, ap, 'อาจารย์ของคุณตายแล้ว คุณได้รับพลังผู้หยั่งรู้ ใช้ได้ตั้งแต่คืนถัดไป');
    }
  }
  alive(r).forEach((d) => { if (roleOf(r, d) === 'doppelganger' && s.copy[d] === id) assume(r, d, role); });
  if (s.lovers.includes(id)) {
    const o = s.lovers.find((x) => x !== id);
    if (o && !r.dead.includes(o)) { kill(r, o, 'love'); pushNews(r, nameOf(r, o) + ' ตรอมใจตายตามคู่รัก', 'death'); }
  }
  return true;
}
function startGame(r) {
  const ids = players(r).map((p) => p.id), list = [];
  ROLE_KEYS.forEach((k) => { const c = k === 'villager' ? villN(r) : cnt(r, k); for (let i = 0; i < c; i++) list.push(k); });
  shuffle(list);
  let hidden = null;
  if (cnt(r, 'drunk')) { // the deck holds one extra card: it is set aside face down and becomes the Drunk's role on night 3
    const packLeft = (skip) => list.filter((k, j) => j !== skip && PACK.includes(k)).length;
    let at = list.findIndex((k, j) => !DRUNK_NEVER.includes(k) && (!PACK.includes(k) || packLeft(j) >= 1));
    if (at < 0) at = list.findIndex((k) => k !== 'drunk');
    hidden = list.splice(at, 1)[0];
  }
  const pack = ids.filter((_, i) => PACK.includes(list[i]));
  const masons = ids.filter((_, i) => list[i] === 'mason');
  const mentors = ids.filter((_, i) => list[i] === 'seer' || list[i] === 'mystic');
  const vamps = ids.filter((_, i) => list[i] === 'vampire');
  r.roles = {}; const potions = {};
  ids.forEach((id, i) => {
    const role = list[i];
    let mates = [];
    if (PACK.includes(role)) mates = pack.filter((w) => w !== id);
    else if (role === 'vampire') mates = vamps.filter((m) => m !== id);
    else if (role === 'minion') mates = pack.slice();
    else if (role === 'mason') mates = masons.filter((m) => m !== id);
    else if (role === 'apprentice') mates = mentors.slice(); // the apprentice knows the mentor, not the other way round
    r.roles[id] = { role, mates };
    r.people[id].ready = false;
    if (role === 'witch') potions[id] = { heal: true, poison: true };
  });
  r.order = ids; r.dead = []; r.revealed = {}; r.news = []; r.winner = null; r.winners = []; r.timerEnd = 0; r.round = 0;
  r.muted = []; r.expelled = []; r.signs = []; r.vote = null; r.lastTally = null; r.lastVote = null; r.stats = { failedVotes: 0, votes: 0 };
  r.sec = freshSec(); r.sec.potions = potions; r.sec.hidden = hidden; r.recalled = false;
  ids.forEach((id) => { if (r.roles[id].role === 'ghost') r.dead.push(id); }); // the Ghost is dead from the start and speaks only through signs
  r.phase = 'deal';
}
function startNight(r) {
  const s = r.sec;
  // a Cursed player bitten last night turns into a werewolf now
  s.curse.forEach((id) => {
    if (r.dead.includes(id) || roleOf(r, id) !== 'cursed') return;
    const pack = alive(r).filter((x) => PACK.includes(roleOf(r, x)));
    r.roles[id].role = 'wolf'; r.roles[id].was = 'cursed'; r.roles[id].mates = pack.slice(); delete s.team[id];
    lg(r, 'x', nameOf(r, id) + ' (ผู้ต้องคำสาป) กลายเป็นหมาป่า');
    pack.forEach((x) => { r.roles[x].mates = (r.roles[x].mates || []).concat(id); notice(r, x, nameOf(r, id) + ' (ผู้ต้องคำสาป) กลายเป็นหมาป่าร่วมฝูงของคุณแล้ว'); });
    alertP(r, id, 'คำสาปทำงาน! คุณกลายเป็นหมาป่าแล้ว ร่วมล่าตั้งแต่คืนนี้');
  });
  s.curse = [];
  if (s.flag && !alive(r).includes(s.flag.target)) s.flag = null;
  // the Drunk sobers up on the third night and takes the role that was set aside at the deal
  if (r.round + 1 === 3) {
    alive(r).filter((id) => roleOf(r, id) === 'drunk').forEach((id) => {
      const role = s.hidden || 'villager';
      assume(r, id, role, 'drunk', 'คุณสร่างเมาแล้ว! บทบาทจริงของคุณคือ ' + rn(role) + ' ใช้พลังได้ตั้งแต่คืนนี้');
    });
  }
  checkEnd(r);
  if (r.winner) return;
  s.night = freshNight(s.noKillNext, s.cubNext ? 2 : 1);
  s.noKillNext = false; s.cubNext = false;
  r.muted = []; r.expelled = []; r.recalled = false; r.vote = null; r.timerEnd = 0;
  r.round += 1; r.phase = 'night';
}
function resolveNight(r) {
  const n = r.sec.night, acts = n.acts, s = r.sec;
  if (n.victims === null && !n.blocked) n.victims = pickVictims(r);
  const victims = n.blocked ? [] : (n.victims || []);
  const guarded = [], deaths = [];
  let saved = null, poison = null, spell = null;
  const hag = [], bites = [], recruits = [];
  let punish = null;
  const nm = (x) => nameOf(r, x), VERB = { bodyguard: 'ปกป้อง', spellcaster: 'ใบ้', oldhag: 'ขับ', vampire: 'กัด', cultleader: 'ชักชวน', doppelganger: 'เลียนแบบ', seer: 'ตรวจ', mystic: 'ตรวจ' };
  if (n.blocked) lg(r, 'n', 'ฝูงหมาป่าโจมตีไม่ได้คืนนี้ (ผู้ติดเชื้อ)');
  Object.keys(acts).forEach((id) => {
    const role = roleOf(r, id), a = acts[id], who = nm(id) + ' (' + rn(role) + ') ';
    if (PACK.includes(role) && a.targets) lg(r, 'n', who + 'เลือกเหยื่อ ' + a.targets.map(nm).join(', '));
    else if (VERB[role]) lg(r, 'n', who + (a.target ? VERB[role] + ' ' + nm(a.target) + (role === 'seer' ? ' → ' + (seenAsWolf(roleOf(r, a.target)) ? 'เป็นหมาป่า' : 'ไม่ใช่หมาป่า') : role === 'mystic' ? ' → ' + rn(roleOf(r, a.target)) : '') : 'ไม่ได้ใช้ความสามารถ'));
    else if (role === 'witch') lg(r, 'n', who + (a.save || a.poison ? [a.save ? 'ชุบชีวิต ' + nm(a.save) : '', a.poison ? 'วางยาพิษ ' + nm(a.poison) : ''].filter(Boolean).join(' และ ') : 'ไม่ได้ใช้ยา'));
    else if (role === 'cupid' && a.targets) lg(r, 'n', who + 'จับคู่ ' + a.targets.map(nm).join(' ❤ '));
    else if (role === 'mason' && a.punish) lg(r, 'n', who + 'ลงโทษ ' + (s.flag ? nm(s.flag.target) : ''));
  });
  if (victims.length) lg(r, 'n', 'ฝูงหมาป่าล็อกเหยื่อ: ' + victims.map(nm).join(', '));
  Object.keys(acts).forEach((id) => {
    const role = roleOf(r, id), a = acts[id];
    if (role === 'bodyguard' && a.target) guarded.push(a.target);
    if (role === 'witch') {
      const pot = s.potions[id];
      if (pot && a.save) { saved = a.save; pot.heal = false; }
      if (pot && a.poison) { poison = a.poison; pot.poison = false; }
    }
    if (role === 'spellcaster' && a.target) spell = a.target;
    if (role === 'mason' && a.punish && r.round > 1 && s.flag && alive(r).includes(s.flag.target)) punish = s.flag.target;
    if (role === 'oldhag' && a.target) hag.push({ id, t: a.target });
    if (role === 'vampire' && a.target) bites.push({ id, t: a.target });
    if (role === 'cultleader' && a.target) recruits.push({ id, t: a.target });
    if (role === 'cupid' && a.targets && r.round === 1) {
      s.lovers = a.targets.slice();
      a.targets.forEach((x, i) => alertP(r, x, 'กามเทพจับคู่คุณกับ ' + nameOf(r, a.targets[1 - i]) + ' ถ้าคนใดคนหนึ่งตาย อีกคนจะตายตาม'));
    }
    if (role === 'doppelganger' && a.target && r.round === 1) s.copy[id] = a.target;
  });
  Object.keys(s.hurt).forEach((id) => { if (s.hurt[id] < r.round) deaths.push({ id, cause: 'wound' }); });
  victims.forEach((v) => {
    if (deaths.find((d) => d.id === v)) return;
    if (guarded.includes(v) || saved === v) return;
    if (roleOf(r, v) === 'cursed') {
      s.curse.push(v); lg(r, 'x', nm(v) + ' (ผู้ต้องคำสาป) ถูกหมาป่าโจมตีแต่ไม่ตาย ถูกสาป');
      alertP(r, v, 'หมาป่าโจมตีคุณ แต่คุณไม่ตาย คุณถูกสาป และจะกลายเป็นหมาป่าตั้งแต่คืนถัดไป');
      return;
    }
    if (roleOf(r, v) === 'vampire') {
      lg(r, 'x', nm(v) + ' (แวมไพร์) ถูกหมาป่าโจมตีแต่ไม่ตาย');
      notice(r, v, 'หมาป่าโจมตีคุณ แต่แวมไพร์ไม่ตายจากเขี้ยวหมาป่า');
      return;
    }
    if (roleOf(r, v) === 'toughguy') {
      s.hurt[v] = r.round;
      notice(r, v, 'หมาป่าโจมตีคุณ คุณบาดเจ็บสาหัสแต่ยังไม่ตาย คุณจะตายตอนรุ่งสางของวันพรุ่งนี้');
      return;
    }
    deaths.push({ id: v, cause: 'wolf' });
  });
  if (poison && !deaths.find((d) => d.id === poison)) deaths.push({ id: poison, cause: 'poison' });
  if (punish && !deaths.find((d) => d.id === punish)) { deaths.push({ id: punish, cause: 'mason' }); s.punished.push(punish); }
  s.flag = null;
  alive(r).forEach((id) => { if (roleOf(r, id) === 'bodyguard') s.lastGuard[id] = (acts[id] && acts[id].target) || null; });
  r.phase = 'day'; r.timerEnd = 0;
  const died = [];
  deaths.forEach((d) => { if (kill(r, d.id, d.cause)) died.push(d.id); });
  if (spell && !r.dead.includes(spell)) r.muted = [spell];
  // the actors below must still be alive at dawn
  const live = (x) => alive(r).includes(x);
  r.expelled = [];
  hag.forEach((h) => { if (live(h.id) && live(h.t) && !r.expelled.includes(h.t)) r.expelled.push(h.t); });
  bites.forEach((b) => { if (live(b.id) && live(b.t) && teamOf(r, b.t) !== 'vampire') s.bitten[b.t] = r.round; });
  recruits.forEach((c) => {
    if (!live(c.id)) return;
    if (!live(c.t)) return notice(r, c.id, 'เป้าหมายที่คุณเลือกชักชวนตายไปแล้ว');
    const tt = teamOf(r, c.t);
    if (tt === 'wolf' || tt === 'vampire' || tt === 'cult') return lg(r, 'x', nameOf(r, c.t) + ' ปฏิเสธการชักชวน') || notice(r, c.id, 'การชักชวน ' + nameOf(r, c.t) + ' ล้มเหลว เขาไม่ยอมเข้าลัทธิ');
    s.team[c.t] = 'cult';
    const members = r.order.filter((x) => live(x) && teamOf(r, x) === 'cult');
    members.forEach((x) => { r.roles[x].mates = members.filter((y) => y !== x); });
    notice(r, c.id, 'ชักชวน ' + nameOf(r, c.t) + ' เข้าลัทธิสำเร็จ');
    lg(r, 'x', nameOf(r, c.t) + ' ถูกชักชวนเข้าลัทธิสำเร็จ');
    alertP(r, c.t, 'คุณถูกชักชวนเข้าลัทธิของ ' + nameOf(r, c.id) + ' คุณเป็นฝ่ายลัทธิแล้ว สมาชิก: ' + members.filter((y) => y !== c.t).map((y) => nameOf(r, y)).join(', '));
  });
  if (punish) pushNews(r, nm(punish) + ' ถูก Mason ลงโทษเพราะละเมิดกฎ เสียชีวิตและแพ้เกมทันที', 'death');
  pushNews(r, died.length ? 'เช้านี้พบว่า ' + died.map((d) => nameOf(r, d)).join(' และ ') + ' เสียชีวิตในคืนที่ผ่านมา' : 'คืนที่ผ่านมาสงบ ไม่มีใครเสียชีวิต', died.length ? 'death' : 'calm');
  if (r.muted.length) pushNews(r, nameOf(r, r.muted[0]) + ' ถูกใบ้ในวันนี้ พูดไม่ได้', 'muted');
  if (r.expelled.length) pushNews(r, nameOf(r, r.expelled[0]) + ' ถูกขับออกจากหมู่บ้านในวันนี้ ไม่มีสิทธิ์โหวตและไม่ถูกโหวต', 'expelled');
  checkEnd(r);
}
function shoot(r, target) {
  const hid = r.sec.pendingHunters.shift();
  if (target && !r.dead.includes(target)) {
    kill(r, target, 'shot');
    pushNews(r, nameOf(r, hid) + ' ยิงพา ' + nameOf(r, target) + ' ไปด้วย', 'death');
  } else pushNews(r, nameOf(r, hid) + ' ไม่ได้ยิงใคร', 'info');
  checkEnd(r);
}

/* Vampire bites are slow: the bitten die when the day's vote concludes, or when the day ends without one. */
function applyBites(r) {
  const ids = Object.keys(r.sec.bitten);
  r.sec.bitten = {};
  const died = ids.filter((id) => kill(r, id, 'bite'));
  if (died.length) pushNews(r, died.map((d) => nameOf(r, d)).join(' และ ') + ' ถูกแวมไพร์กัดและสิ้นใจ', 'death');
  checkEnd(r);
}

/* ---------- voting ---------- */
function openVote(r) {
  r.stats.votes += 1;
  r.vote = { stage: 'ballot', attempt: 1, cands: null, ballots: {}, accused: null, defenders: [], defFor: null, real: [], confirm: null };
  r.phase = 'vote'; r.timerEnd = 0; r.lastTally = null;
}
function failVote(r, why) {
  r.stats.failedVotes += 1;
  pushNews(r, 'โหวตไม่ผ่าน · ' + why + ' · ไม่มีใครตาย');
  r.vote = null; r.phase = 'day'; r.timerEnd = 0;
  applyBites(r);
}
function startDefense(r, who, defFor) {
  const q = r.vote;
  q.stage = 'defense'; q.defFor = defFor; q.defenders = who; r.phase = 'defense';
  r.timerEnd = Date.now() + r.cfg.defSec * 1000;
}
function startConfirm(r) {
  const q = r.vote;
  q.stage = 'confirm'; q.confirm = {}; r.phase = 'confirm'; r.timerEnd = 0;
  q.real = voters(r).filter((id) => id !== q.accused && q.ballots[id] === q.accused);
}
function closeBallot(r) {
  const q = r.vote, n = voters(r).length;
  const { t, skip } = ballotTally(r);
  r.lastTally = { t, skip, attempt: q.attempt };
  lg(r, 'd', 'ผลโหวตรอบ ' + q.attempt + ': ' + voters(r).map((id) => nameOf(r, id) + '→' + (q.ballots[id] === 'skip' ? 'งดออกเสียง' : q.ballots[id] ? nameOf(r, q.ballots[id]) : 'ไม่ได้โหวต')).join(', '));
  const ids = Object.keys(t);
  let max = 0; ids.forEach((k) => { if (t[k] > max) max = t[k]; });
  if (!ids.length) return failVote(r, 'ไม่มีใครถูกโหวต');
  const top = ids.filter((k) => t[k] === max);
  if (top.length > 1) {
    if (r.cfg.tie === 'revote' && q.attempt === 1) {
      pushNews(r, 'คะแนนเสมอระหว่าง ' + top.map((k) => nameOf(r, k)).join(' กับ ') + ' ให้แก้ต่างแล้วโหวตใหม่อีกครั้ง');
      q.cands = top; return startDefense(r, top, 'tie');
    }
    return failVote(r, 'คะแนนเสมอ');
  }
  const pass = r.cfg.relaxed ? max * 3 > n : max * 2 > n;
  if (!pass) return failVote(r, 'คะแนนสูงสุด ' + max + ' จาก ' + n + ' ไม่เกินเกณฑ์');
  q.accused = top[0];
  if (r.muted.includes(q.accused)) {
    pushNews(r, nameOf(r, q.accused) + ' ถูกกล่าวหาแต่ถูกใบ้อยู่ จึงไม่มีสิทธิ์แก้ต่าง');
    return startConfirm(r);
  }
  pushNews(r, nameOf(r, q.accused) + ' ถูกกล่าวหา ให้แก้ต่าง');
  startDefense(r, [q.accused], 'accused');
}
function afterDefense(r) {
  const q = r.vote;
  if (q.defFor === 'tie') {
    q.stage = 'ballot'; q.attempt = 2; q.ballots = {}; q.defFor = null; q.defenders = []; r.phase = 'vote'; r.timerEnd = 0;
  } else startConfirm(r);
}
function resolveConfirm(r) { resolveConfirmCore(r); if (!r.winner) applyBites(r); }
function resolveConfirmCore(r) {
  const q = r.vote, acc = q.accused;
  let killW = 0, realW = 0, pk = 0, ps = 0;
  confirmEligible(r).forEach((id) => { const c = q.confirm[id]; if (c === 'kill') pk++; else if (c === 'spare') ps++; });
  q.real.forEach((id) => { const w = weight(r, id); realW += w; if (q.confirm[id] !== 'spare') killW += w; });
  const exec = killW * 2 > realW;
  r.lastVote = { accused: acc, kill: pk, spare: ps, executed: exec };
  lg(r, 'd', 'ยืนยันผล ' + nameOf(r, acc) + ': ' + confirmEligible(r).map((id) => nameOf(r, id) + (q.real.includes(id) ? '*' : '') + ':' + (q.confirm[id] === 'kill' ? 'ประหาร' : q.confirm[id] === 'spare' ? 'ไว้ชีวิต' : 'ไม่กด')).join(', ') + ' (* = คนที่โหวตจริง)');
  r.vote = null; r.timerEnd = 0;
  const head = 'ยืนยัน ประหาร ' + pk + ' · ไว้ชีวิต ' + ps + ' · ';
  if (!exec) {
    r.stats.failedVotes += 1;
    pushNews(r, head + nameOf(r, acc) + ' รอดชีวิต');
    r.phase = 'day'; return;
  }
  r.phase = 'dusk';
  const role = roleOf(r, acc);
  if (role === 'prince' && !r.sec.princeUsed[acc]) {
    r.sec.princeUsed[acc] = true; r.revealed[acc] = 'prince';
    pushNews(r, head + nameOf(r, acc) + ' คือ ' + rn('prince') + ' เปิดตัวและรอดชีวิตจากการโหวตครั้งนี้');
    return;
  }
  kill(r, acc, 'vote');
  pushNews(r, head + nameOf(r, acc) + ' ถูกประหาร', 'death');
  if (role === 'tanner' && teamOf(r, acc) === 'tanner') return endGame(r, 'tanner', acc);
  checkEnd(r);
}
function resetRoom(r) {
  const keep = { code: r.code, created: r.created, mod: r.mod, people: r.people, cfg: r.cfg };
  Object.assign(r, newRoom(r.code), keep);
  Object.values(r.people).forEach((p) => { p.ready = false; });
}

const MOD_ONLY = new Set(['cfg', 'auto', 'opt', 'kick', 'transfer', 'start', 'night', 'dawn', 'timer', 'openvote', 'closevote', 'defensedone', 'closeconfirm', 'abortvote', 'noexec', 'recall', 'masonflag', 'reset']);
const NO = 'ทำรายการนี้ไม่ได้ในตอนนี้';
const okAlive = (r, x) => !!x && alive(r).includes(x);

/* returns an error string, or null on success */
function act(r, me, b) {
  const t = b.type, isMod = r.mod === me.id;
  if (MOD_ONLY.has(t) && !isMod) return 'ทำได้เฉพาะModerator';
  const pend = r.sec.pendingHunters[0] || null;
  switch (t) {
    case 'ready':
      if (r.phase !== 'deal' || !r.order.includes(me.id)) return NO;
      me.ready = true; return null;
    case 'leave':
      if (r.phase !== 'lobby') return 'ออกจากห้องได้เฉพาะตอนรอผู้เล่น';
      if (isMod) return 'Moderatorต้องโอนหน้าที่ให้คนอื่นก่อนออก';
      delete r.people[me.id]; closeConns(r.code, me.id, 'left'); return null;
    case 'cfg': {
      if (r.phase !== 'lobby') return NO;
      const k = String(b.role);
      if (!ROLES[k] || k === 'villager') return 'ไม่ถูกต้อง';
      let val = Math.floor(+b.value);
      if (!(val >= 0)) return 'ไม่ถูกต้อง';
      if (k === 'mason' && val === 1) val = cnt(r, 'mason') === 0 ? 2 : 0; // stepping from 0 -> 2, 2 -> 1 -> 0
      val = Math.min(maxCount(k), val);
      if (val) r.cfg.counts[k] = val; else delete r.cfg.counts[k];
      return null;
    }
    case 'auto': if (r.phase !== 'lobby') return NO; r.cfg.counts = autoCounts(nPlayers(r)); return null;
    case 'opt': {
      if (r.phase !== 'lobby' && r.phase !== 'deal' && r.phase !== 'dusk' && r.phase !== 'day') return NO;
      if (b.key === 'reveal' && r.phase === 'lobby') { r.cfg.reveal = !!b.value; return null; }
      if (b.key === 'relaxed') { r.cfg.relaxed = !!b.value; return null; }
      if (b.key === 'tie') { if (b.value !== 'revote' && b.value !== 'none') return 'ไม่ถูกต้อง'; r.cfg.tie = b.value; return null; }
      if (b.key === 'defSec') { r.cfg.defSec = Math.max(10, Math.min(300, Math.floor(+b.value) || 60)); return null; }
      return NO;
    }
    case 'kick':
      if (r.phase !== 'lobby' || !r.people[b.id] || b.id === me.id) return NO;
      delete r.people[b.id]; closeConns(r.code, b.id, 'kicked'); return null;
    case 'transfer':
      if (r.phase !== 'lobby' || !r.people[b.id] || b.id === me.id) return NO;
      r.mod = b.id; return null;
    case 'start': {
      if (r.phase !== 'lobby') return NO;
      const e = cfgError(r); if (e) return e;
      startGame(r); return null;
    }
    case 'night':
      if (!(r.phase === 'deal' || r.phase === 'dusk') || pend) return NO;
      startNight(r); return null;
    case 'nightact': {
      if (r.phase !== 'night' || !alive(r).includes(me.id)) return NO;
      const role = roleOf(r, me.id), n = r.sec.night, tg = b.target || null;
      if (PACK.includes(role)) {
        if (n.blocked) return 'คืนนี้โจมตีไม่ได้';
        if (n.victims !== null) return 'ล็อกเป้าหมายแล้ว';
        const ts = Array.isArray(b.targets) ? Array.from(new Set(b.targets)) : [];
        const need = killsNeeded(r);
        if (ts.length !== need || !ts.every((x) => okAlive(r, x) && !isPack(r, x))) return 'เลือกเหยื่อไม่ถูกต้อง ต้องเลือก ' + need + ' คน';
        n.acts[me.id] = { targets: ts, done: true };
        lockVictims(r); return null;
      }
      if (!actors(r).includes(me.id)) return NO;
      if (actDone(r, me.id)) return 'คุณทำไปแล้วในคืนนี้';
      if (role === 'seer' || role === 'mystic') {
        if (!okAlive(r, tg) || tg === me.id) return 'เลือกไม่ถูกต้อง';
        n.acts[me.id] = { target: tg, done: true };
      } else if (role === 'bodyguard') {
        if (tg && (!okAlive(r, tg) || r.sec.lastGuard[me.id] === tg)) return 'เลือกไม่ถูกต้อง ห้ามปกป้องคนเดิมติดกันสองคืน';
        n.acts[me.id] = { target: tg, done: true };
      } else if (role === 'spellcaster') {
        if (tg && (!okAlive(r, tg) || tg === me.id)) return 'เลือกไม่ถูกต้อง';
        n.acts[me.id] = { target: tg, done: true };
      } else if (role === 'witch') {
        if (!locked(r)) return 'ยังไม่ถึงตาคุณ รอหมาป่าเลือกก่อน';
        const pot = r.sec.potions[me.id] || { heal: false, poison: false };
        const sv = b.save || null;
        if (sv && (!pot.heal || !(n.victims || []).includes(sv))) return 'ใช้ยาชุบชีวิตไม่ได้';
        if (tg && (!pot.poison || !okAlive(r, tg) || tg === me.id)) return 'ใช้ยาพิษไม่ได้';
        n.acts[me.id] = { save: sv, poison: tg, done: true };
      } else if (role === 'mason') {
        n.acts[me.id] = r.round === 1 ? { done: true } : { punish: !!b.punish, done: true };
      } else if (role === 'oldhag' || role === 'cultleader') {
        if (tg && (!okAlive(r, tg) || tg === me.id)) return 'เลือกไม่ถูกต้อง';
        n.acts[me.id] = { target: tg, done: true };
      } else if (role === 'vampire') {
        if (tg && (!okAlive(r, tg) || teamOf(r, tg) === 'vampire')) return 'เลือกไม่ถูกต้อง กัดพวกเดียวกันไม่ได้';
        n.acts[me.id] = { target: tg, done: true };
      } else if (role === 'cupid') {
        const ts = Array.isArray(b.targets) ? Array.from(new Set(b.targets)) : [];
        if (ts.length !== 2 || !ts.every((x) => okAlive(r, x))) return 'ต้องเลือกคู่รัก 2 คนที่ต่างกัน';
        n.acts[me.id] = { targets: ts, done: true };
      } else if (role === 'doppelganger') {
        if (!okAlive(r, tg) || tg === me.id) return 'เลือกไม่ถูกต้อง';
        n.acts[me.id] = { target: tg, done: true };
      }
      return null;
    }
    case 'announce':
      if (r.phase !== 'ended' || r.announced !== false) return null;
      if (!isMod && Date.now() < (r.announceBy || 0)) return NO;
      r.announced = true; return null;
    case 'ack':
      if (!(r.sec.alerts[me.id] || []).length) return NO;
      r.sec.alerts[me.id].shift(); return null;
    case 'recall':
      if ((r.phase !== 'day' && r.phase !== 'dusk') || !r.expelled.length) return NO;
      r.recalled = true; pushNews(r, 'Moderator เรียก ' + nameOf(r, r.expelled[0]) + ' กลับเข้าหมู่บ้าน (ยังโหวตไม่ได้ในวันนี้)'); return null;
    case 'masonflag': {
      if (r.phase !== 'day' && r.phase !== 'dusk') return NO;
      if (!b.id) { r.sec.flag = null; return null; }
      if (!okAlive(r, b.id) || roleOf(r, b.id) === 'mason') return 'เลือกไม่ถูกต้อง';
      if (!alive(r).some((x) => roleOf(r, x) === 'mason')) return 'ไม่มี Mason ที่ยังมีชีวิต';
      r.sec.flag = { target: b.id, round: r.round };
      lg(r, 'd', 'Moderator ตัดสินว่า ' + nameOf(r, b.id) + ' ละเมิดกฎ Mason (รอ Mason ตัดสินในคืนถัดไป)'); return null;
    }
    case 'ghostsign': {
      if (r.phase !== 'day' || !r.dead.includes(me.id) || roleOf(r, me.id) !== 'ghost') return NO;
      if (r.sec.ghostSent[me.id] === r.round) return 'วันนี้ส่งสัญญาณไปแล้ว';
      if (ghostLeft(r, me.id) <= 0) return 'โควตาสัญญาณหมดแล้ว';
      const e = signError(r, b); if (e) return e;
      r.signs.push({ r: r.round, kind: b.kind, target: b.kind === 'point' ? b.target : null, val: b.kind === 'point' ? null : b.val });
      r.sec.ghostSent[me.id] = r.round; r.sec.ghostUsed[me.id] = (r.sec.ghostUsed[me.id] || 0) + 1;
      pushNews(r, b.kind === 'point' ? 'ผีชี้ไปที่ ' + nameOf(r, b.target) : b.kind === 'team' ? 'ผีชูสัญลักษณ์ ' + SIGN_TXT[b.val] : 'ผีตอบ “' + SIGN_TXT[b.val] + '”');
      return null;
    }
    case 'dawn': {
      if (r.phase !== 'night') return NO;
      if (!nightAllDone(r) && !b.force) return 'ยังมีคนทำการไม่ครบ';
      resolveNight(r); return null;
    }
    case 'timer': {
      if (r.phase !== 'day' && r.phase !== 'defense') return NO;
      const s = Math.max(0, Math.min(1800, +b.sec || 0));
      r.timerEnd = s ? Date.now() + s * 1000 : 0; return null;
    }
    case 'openvote':
      if (r.phase !== 'day' || pend) return NO;
      openVote(r); return null;
    case 'noexec':
      if (r.phase !== 'day' || pend) return NO;
      pushNews(r, 'วันนี้ไม่มีใครถูกประหาร', 'calm'); r.phase = 'dusk'; r.timerEnd = 0; applyBites(r); return null;
    case 'vote': {
      if (r.phase !== 'vote' || !r.vote || !alive(r).includes(me.id)) return NO;
      if (r.expelled.includes(me.id)) return 'คุณถูกขับออกจากหมู่บ้านวันนี้ โหวตไม่ได้';
      const tg = b.target, q = r.vote;
      if (tg === 'skip') {
        if (roleOf(r, me.id) === 'idiot') return 'คนโง่ต้องเลือกโหวตให้ใครสักคน';
      } else if (!okAlive(r, tg) || r.expelled.includes(tg) || tg === me.id || (q.cands && !q.cands.includes(tg))) return 'เลือกไม่ถูกต้อง';
      q.ballots[me.id] = tg; return null;
    }
    case 'closevote': {
      if (r.phase !== 'vote' || !r.vote) return NO;
      if (idiotsAlive(r).some((id) => !r.vote.ballots[id])) return 'ต้องรอคนโง่โหวตก่อน';
      closeBallot(r); return null;
    }
    case 'defensedone':
      if (r.phase !== 'defense' || !r.vote) return NO;
      afterDefense(r); return null;
    case 'confirmvote': {
      if (r.phase !== 'confirm' || !r.vote || !confirmEligible(r).includes(me.id)) return NO;
      if (b.choice !== 'kill' && b.choice !== 'spare') return 'ไม่ถูกต้อง';
      if (b.choice === 'spare' && roleOf(r, me.id) === 'idiot') return 'คนโง่ไว้ชีวิตไม่ได้';
      r.vote.confirm[me.id] = b.choice;
      if (confirmEligible(r).every((id) => r.vote.confirm[id])) resolveConfirm(r);
      return null;
    }
    case 'closeconfirm': {
      if (r.phase !== 'confirm' || !r.vote) return NO;
      if (confirmEligible(r).some((id) => roleOf(r, id) === 'idiot' && !r.vote.confirm[id])) return 'ต้องรอคนโง่กดยืนยันก่อน';
      resolveConfirm(r); return null;
    }
    case 'abortvote':
      if (!r.vote) return NO;
      pushNews(r, 'Moderatorยกเลิกการโหวตรอบนี้'); r.vote = null; r.phase = 'day'; r.timerEnd = 0; return null;
    case 'shoot': {
      if (!pend) return NO;
      if (me.id !== pend && !isMod) return 'เป็นสิทธิ์ของนายพราน';
      const tg = b.id || null;
      if (tg && (!okAlive(r, tg) || tg === pend)) return 'เลือกไม่ถูกต้อง';
      shoot(r, tg); return null;
    }
    case 'reset': resetRoom(r); return null;
    default: return 'ไม่รู้จักคำสั่งนี้';
  }
}

/* ---------- http ---------- */
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8' };
function headers(extra) {
  return Object.assign({
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'no-referrer',
    'Content-Security-Policy': "default-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; script-src 'self'; connect-src 'self'; frame-ancestors 'none'"
  }, extra || {});
}
function json(res, code, obj) { res.writeHead(code, headers({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' })); res.end(JSON.stringify(obj)); }
function readBody(req) {
  return new Promise((resolve, reject) => {
    let s = '';
    req.on('data', (c) => { s += c; if (s.length > 8192) { reject(new Error('big')); req.destroy(); } });
    req.on('end', () => { try { resolve(s ? JSON.parse(s) : {}); } catch (e) { reject(e); } });
    req.on('error', reject);
  });
}
const findByToken = (r, token) => Object.values(r.people).find((p) => typeof token === 'string' && p.token === token);

async function api(req, res, u) {
  let b;
  try { b = await readBody(req); } catch (e) { return json(res, 400, { error: 'ข้อมูลไม่ถูกต้อง' }); }
  const p = u.pathname;
  if (p === '/api/create') {
    if (Object.keys(rooms).length >= MAX_ROOMS) return json(res, 503, { error: 'เซิร์ฟเวอร์เต็มชั่วคราว ลองใหม่ภายหลัง' });
    const code = newCode();
    if (!code) return json(res, 503, { error: 'สร้างห้องไม่สำเร็จ' });
    const r = newRoom(code); rooms[code] = r;
    const me = addPerson(r, b.name); r.mod = me.id;
    save();
    return json(res, 200, { code, pid: me.id, token: me.token });
  }
  if (p === '/api/join') {
    const r = rooms[String(b.code || '').toUpperCase()];
    if (!r) return json(res, 404, { error: 'ไม่พบห้องนี้ ตรวจรหัสอีกครั้ง' });
    if (r.phase !== 'lobby') return json(res, 409, { error: 'เกมในห้องนี้เริ่มไปแล้ว' });
    if (Object.keys(r.people).length >= MAX_PEOPLE) return json(res, 409, { error: 'ห้องเต็มแล้ว' });
    const me = addPerson(r, b.name);
    broadcast(r);
    return json(res, 200, { code: r.code, pid: me.id, token: me.token });
  }
  if (p === '/api/act') {
    const r = rooms[String(b.code || '').toUpperCase()];
    if (!r) return json(res, 404, { error: 'ไม่พบห้องนี้' });
    const me = findByToken(r, b.token);
    if (!me) return json(res, 403, { error: 'ไม่ได้อยู่ในห้องนี้' });
    const err = act(r, me, b);
    if (err) return json(res, 400, { error: err });
    broadcast(r);
    return json(res, 200, { ok: true });
  }
  return json(res, 404, { error: 'ไม่พบ' });
}

function sse(req, res, u) {
  const code = String(u.searchParams.get('code') || '').toUpperCase();
  const r = rooms[code];
  const me = r && findByToken(r, u.searchParams.get('token'));
  if (!r || !me) return json(res, r ? 403 : 404, { error: 'ไม่พบห้องหรือสิทธิ์เข้าห้อง' });
  res.writeHead(200, headers({ 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store', Connection: 'keep-alive', 'X-Accel-Buffering': 'no' }));
  res.write('retry: 2000\n\n');
  const key = code + ':' + me.id;
  (conns[key] = conns[key] || new Set()).add(res);
  send(res, view(r, me));
  broadcast(r); // others see this person come online
  req.on('close', () => {
    const s = conns[key];
    if (s) { s.delete(res); if (!s.size) delete conns[key]; }
    if (rooms[code]) broadcast(rooms[code]);
  });
}

function stat(req, res, u) {
  const p = u.pathname;
  if (p === '/healthz') { res.writeHead(200, headers({ 'Content-Type': 'text/plain' })); return res.end('ok'); }
  const name = STATIC[p];
  if (!name) { res.writeHead(404, headers({ 'Content-Type': 'text/plain; charset=utf-8' })); return res.end('ไม่พบหน้านี้'); }
  fs.readFile(path.join(DIR, name), (err, buf) => {
    if (err) { res.writeHead(404, headers({ 'Content-Type': 'text/plain; charset=utf-8' })); return res.end('ไม่พบหน้านี้'); }
    res.writeHead(200, headers({ 'Content-Type': MIME[path.extname(name)] || 'application/octet-stream', 'Cache-Control': 'no-cache' }));
    res.end(buf);
  });
}

const server = http.createServer((req, res) => {
  const u = new URL(req.url, 'http://localhost');
  try {
    if (req.method === 'GET' && u.pathname === '/api/events') return sse(req, res, u);
    if (req.method === 'POST' && u.pathname.startsWith('/api/')) return api(req, res, u);
    if (req.method === 'GET') return stat(req, res, u);
    res.writeHead(405); res.end();
  } catch (e) { try { res.writeHead(500); res.end('error'); } catch (x) { /* ignore */ } }
});

setInterval(() => { Object.keys(conns).forEach((k) => conns[k].forEach((res) => { try { res.write(': ping\n\n'); } catch (e) { /* closed */ } })); }, 25000).unref();
setInterval(() => {
  const now = Date.now();
  Object.keys(rooms).forEach((c) => { if (now - rooms[c].touched > ROOM_TTL) { delete rooms[c]; } });
  save();
}, 600000).unref();

module.exports = { server, rooms, ROLES, view };
if (require.main === module) {
  const port = process.env.PORT || 3000;
  server.listen(port, '0.0.0.0', () => console.log('Werewolf พร้อมแล้วที่พอร์ต ' + port));
}
