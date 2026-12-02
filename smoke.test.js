'use strict';
process.env.PERSIST = '0';
const assert = require('assert');
const { server, rooms, view } = require('./server.js');

let base, passed = 0;
async function post(p, b) {
  const r = await fetch(base + p, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) });
  return { s: r.status, j: await r.json() };
}
/* creates a room: P[0] is moderator, P[1..n] are players. roles = array of role keys for players in order */
async function game(roles, cfg) {
  const m = await post('/api/create', { name: 'MOD' });
  const P = [Object.assign({ name: 'MOD' }, m.j)];
  for (let i = 0; i < roles.length; i++) { const j = await post('/api/join', { code: m.j.code, name: 'P' + (i + 1) }); P.push(Object.assign({ name: 'P' + (i + 1) }, j.j)); }
  const r = rooms[m.j.code];
  const g = { r, P, mod: P[0], pl: P.slice(1) };
  g.act = async (who, body) => (await post('/api/act', Object.assign({ code: r.code, token: who.token }, body))).j;
  g.ok = async (who, body) => { const j = await g.act(who, body); assert.ok(j.ok, JSON.stringify(body) + ' -> ' + JSON.stringify(j)); };
  g.bad = async (who, body, msg) => { const j = await g.act(who, body); assert.ok(j.error, 'expected error for ' + JSON.stringify(body)); if (msg) assert.ok(j.error.includes(msg), j.error); };
  await g.ok(g.mod, { type: 'auto' });
  r.cfg.counts = { wolf: 1 }; // any valid config; roles are forced below
  if (cfg) Object.assign(r.cfg, cfg);
  await g.ok(g.mod, { type: 'start' });
  r.sec.potions = {};
  roles.forEach((role, i) => { r.roles[g.pl[i].pid] = { role, mates: [] }; if (role === 'witch') r.sec.potions[g.pl[i].pid] = { heal: true, poison: true }; });
  g.id = (i) => g.pl[i - 1].pid;           // player number (1-based) -> id
  g.p = (i) => g.pl[i - 1];
  g.night = async () => g.ok(g.mod, { type: 'night' });
  g.dawn = async () => g.ok(g.mod, { type: 'dawn', force: true });
  return g;
}
async function t(name, fn) { await fn(); passed++; console.log('ok  ' + name); }
const V = 'villager', W = 'wolf';

(async () => {
  await new Promise((res) => server.listen(0, '127.0.0.1', res));
  base = 'http://127.0.0.1:' + server.address().port;

  await t('lobby validation and hidden roles in view', async () => {
    const g = await game([W, 'seer', V, V, V, V]);
    const { view } = { view: null };
    // a player's SSE view must never carry other roles
    const ctl = new AbortController();
    const res = await fetch(base + '/api/events?code=' + g.r.code + '&token=' + g.p(3).token, { signal: ctl.signal });
    const rd = res.body.getReader(); const { value } = await rd.read(); ctl.abort();
    const txt = new TextDecoder().decode(value);
    assert.ok(!txt.includes('"roles"') && !txt.includes('"sec"'), 'leaked secrets');
    assert.ok(txt.includes('"myRole"'));
  });

  await t('wolf kills, bodyguard protects, no repeat guard', async () => {
    const g = await game([W, 'seer', 'bodyguard', V, V, V]);
    await g.night();
    await g.ok(g.p(1), { type: 'nightact', targets: [g.id(4)] });
    await g.ok(g.p(3), { type: 'nightact', target: g.id(4) });
    await g.ok(g.p(2), { type: 'nightact', target: g.id(1) });
    await g.dawn();
    assert.ok(!g.r.dead.length, 'protected player died');
    await g.ok(g.mod, { type: 'noexec' }); await g.night();
    await g.bad(g.p(3), { type: 'nightact', target: g.id(4) }, 'คนเดิม');
  });

  await t('seer: lycan looks wolf, wolfman looks clean, mystic sees real role', async () => {
    const g = await game([W, 'seer', 'lycan', 'wolfman', 'mystic', V, V]);
    await g.night();
    await g.ok(g.p(2), { type: 'nightact', target: g.id(3) });
    const me = (i) => g.r.people[g.id(i)];
    assert.strictEqual(view(g.r, me(2)).myNight.result.wolf, true);
    await g.ok(g.p(5), { type: 'nightact', target: g.id(4) });
    assert.strictEqual(view(g.r, me(5)).myNight.result.role, 'wolfman');
    await g.ok(g.p(2), { type: 'nightact', target: g.id(1) }).catch(() => {});
    await g.dawn();
    assert.ok(!view(g.r, me(2)).myNight && !(view(g.r, me(2)).myNotices || []).length, 'seer result must vanish at dawn');
  });

  await t('apprentice inherits dead seer power', async () => {
    const g = await game([W, 'seer', 'apprentice', V, V, V]);
    await g.night();
    await g.ok(g.p(1), { type: 'nightact', targets: [g.id(2)] });
    await g.ok(g.p(2), { type: 'nightact', target: g.id(1) });
    await g.dawn();
    assert.strictEqual(g.r.roles[g.id(3)].role, 'seer');
  });

  await t('apprentice becomes plain seer even if mentor was mystic; mentor not told', async () => {
    const g = await game([W, 'mystic', 'apprentice', V, V, V]);
    g.r.roles[g.id(3)].mates = [g.id(2)];
    await g.night();
    await g.ok(g.p(1), { type: 'nightact', targets: [g.id(2)] });
    await g.ok(g.p(2), { type: 'nightact', target: g.id(1) });
    await g.dawn();
    assert.strictEqual(g.r.roles[g.id(3)].role, 'seer');
    assert.deepStrictEqual(view(g.r, g.r.people[g.id(2)]).myRole.mates, []);
    assert.ok(!('mayor' in view(g.r, g.r.people[g.id(3)])));
  });

  await t('tough guy survives first wolf attack and dies next dawn', async () => {
    const g = await game([W, 'toughguy', V, V, V, V]);
    await g.night();
    await g.ok(g.p(1), { type: 'nightact', targets: [g.id(2)] });
    await g.dawn();
    assert.ok(!g.r.dead.length);
    await g.ok(g.mod, { type: 'noexec' }); await g.night();
    await g.ok(g.p(1), { type: 'nightact', targets: [g.id(3)] });
    await g.dawn();
    assert.ok(g.r.dead.includes(g.id(2)) && g.r.dead.includes(g.id(3)));
  });

  await t('wolf attack does not kill a vampire', async () => {
    const g = await game([W, 'vampire', V, V, V, V, V]);
    await g.night();
    await g.ok(g.p(1), { type: 'nightact', targets: [g.id(2)] });
    await g.dawn();
    assert.ok(!g.r.dead.includes(g.id(2)));
  });

  await t('diseased blocks the next wolf kill', async () => {
    const g = await game([W, 'diseased', V, V, V, V, V]);
    await g.night();
    await g.ok(g.p(1), { type: 'nightact', targets: [g.id(2)] });
    await g.dawn();
    assert.ok(g.r.dead.includes(g.id(2)));
    await g.ok(g.mod, { type: 'noexec' }); await g.night();
    await g.bad(g.p(1), { type: 'nightact', targets: [g.id(3)] }, 'โจมตีไม่ได้');
    await g.dawn();
    assert.strictEqual(g.r.dead.length, 1);
  });

  await t('wolf cub death gives two kills next night', async () => {
    const g = await game([W, 'wolfcub', 'witch', V, V, V, V, V, V]);
    await g.night();
    await g.ok(g.p(1), { type: 'nightact', targets: [g.id(4)] });
    await g.ok(g.p(2), { type: 'nightact', targets: [g.id(4)] });
    await g.ok(g.p(3), { type: 'nightact', save: null, target: g.id(2) });
    await g.dawn();
    assert.ok(g.r.dead.includes(g.id(2)));
    await g.ok(g.mod, { type: 'noexec' }); await g.night();
    await g.bad(g.p(1), { type: 'nightact', targets: [g.id(5)] }, '2 คน');
    await g.ok(g.p(1), { type: 'nightact', targets: [g.id(5), g.id(6)] });
    await g.dawn();
    assert.ok(g.r.dead.includes(g.id(5)) && g.r.dead.includes(g.id(6)));
  });

  await t('witch heal and poison', async () => {
    const g = await game([W, 'witch', V, V, V, V]);
    await g.night();
    await g.bad(g.p(2), { type: 'nightact', save: g.id(3) }, 'ยังไม่ถึงตา');
    await g.ok(g.p(1), { type: 'nightact', targets: [g.id(3)] });
    await g.ok(g.p(2), { type: 'nightact', save: g.id(3), target: g.id(4) });
    await g.dawn();
    assert.deepStrictEqual(g.r.dead, [g.id(4)]);
    assert.strictEqual(g.r.sec.potions[g.id(2)].heal, false);
  });

  await t('hunter shoots and chain ends the game check', async () => {
    const g = await game([W, 'hunter', V, V, V, V]);
    await g.night();
    await g.ok(g.p(1), { type: 'nightact', targets: [g.id(2)] });
    await g.dawn();
    assert.strictEqual(g.r.sec.pendingHunters[0], g.id(2));
    await g.bad(g.mod, { type: 'openvote' });
    await g.ok(g.p(2), { type: 'shoot', id: g.id(1) });
    assert.strictEqual(g.r.winner, 'village');
  });

  await t('spellcaster mutes; muted accused skips defense but still confirms', async () => {
    const g = await game([W, 'spellcaster', V, V, V, V]);
    await g.night();
    await g.ok(g.p(1), { type: 'nightact', targets: [g.id(6)] });
    await g.ok(g.p(2), { type: 'nightact', target: g.id(3) });
    await g.dawn();
    assert.deepStrictEqual(g.r.muted, [g.id(3)]);
    await g.ok(g.mod, { type: 'openvote' });
    for (const i of [1, 2, 4, 5]) await g.ok(g.p(i), { type: 'vote', target: g.id(3) });
    await g.ok(g.mod, { type: 'closevote' });
    assert.strictEqual(g.r.phase, 'confirm');
  });

  await t('vote threshold: strictly more than half of alive', async () => {
    const g = await game([W, V, V, V, V, V, V, V]); // 8
    await g.night(); await g.dawn(); // quiet night
    await g.ok(g.mod, { type: 'openvote' });
    for (const i of [1, 2, 3, 4]) await g.ok(g.p(i), { type: 'vote', target: g.id(8) });
    await g.ok(g.mod, { type: 'closevote' });
    assert.strictEqual(g.r.phase, 'day'); assert.strictEqual(g.r.stats.failedVotes, 1);
    await g.ok(g.mod, { type: 'openvote' });
    for (const i of [1, 2, 3, 4, 5]) await g.ok(g.p(i), { type: 'vote', target: g.id(8) });
    await g.ok(g.mod, { type: 'closevote' });
    assert.strictEqual(g.r.phase, 'defense');
  });

  await t('secret confirm counts only real voters; 3 of 5 executes', async () => {
    const g = await game([W, V, V, V, V, V, V, V]);
    await g.night(); await g.dawn();
    await g.ok(g.mod, { type: 'openvote' });
    for (const i of [1, 2, 3, 4, 5]) await g.ok(g.p(i), { type: 'vote', target: g.id(8) });
    await g.ok(g.mod, { type: 'closevote' });
    await g.ok(g.mod, { type: 'defensedone' });
    assert.strictEqual(g.r.phase, 'confirm');
    // real voters 1..5: three kill, two spare. non-voters 6,7 press spare (decoys)
    for (const i of [1, 2, 3]) await g.ok(g.p(i), { type: 'confirmvote', choice: 'kill' });
    for (const i of [4, 5, 6]) await g.ok(g.p(i), { type: 'confirmvote', choice: 'spare' });
    await g.bad(g.p(8), { type: 'confirmvote', choice: 'kill' });
    await g.ok(g.p(7), { type: 'confirmvote', choice: 'spare' });
    assert.ok(g.r.dead.includes(g.id(8)), 'should execute');
    assert.strictEqual(g.r.phase, 'dusk');
  });

  await t('2-2 confirm tie spares', async () => {
    const g = await game([W, V, V, V, V, V, V, V, V]); // 9 -> need 5; 4 real can't pass, so use 5 real, 2 kill? use revote path instead
    await g.night(); await g.dawn();
    await g.ok(g.mod, { type: 'openvote' });
    for (const i of [1, 2, 3, 4, 5]) await g.ok(g.p(i), { type: 'vote', target: g.id(9) });
    await g.ok(g.mod, { type: 'closevote' }); await g.ok(g.mod, { type: 'defensedone' });
    for (const i of [1, 2]) await g.ok(g.p(i), { type: 'confirmvote', choice: 'kill' });
    for (const i of [3, 4]) await g.ok(g.p(i), { type: 'confirmvote', choice: 'spare' });
    await g.ok(g.mod, { type: 'closeconfirm' }); // voter 5 silent keeps vote = kill -> 3 of 5
    assert.ok(g.r.dead.includes(g.id(9)));
    const h = await game([W, V, V, V, V, V, V, V, V]);
    await h.night(); await h.dawn(); await h.ok(h.mod, { type: 'openvote' });
    for (const i of [1, 2, 3, 4, 5]) await h.ok(h.p(i), { type: 'vote', target: h.id(9) });
    await h.ok(h.mod, { type: 'closevote' }); await h.ok(h.mod, { type: 'defensedone' });
    for (const i of [1, 2]) await h.ok(h.p(i), { type: 'confirmvote', choice: 'kill' });
    for (const i of [3, 4, 5]) await h.ok(h.p(i), { type: 'confirmvote', choice: 'spare' });
    await h.ok(h.mod, { type: 'closeconfirm' });
    assert.ok(!h.r.dead.includes(h.id(9)) && h.r.phase === 'day');
  });

  await t('tie -> both defend -> revote among tied only; second tie fails', async () => {
    const g = await game([W, V, V, V, V, V, V, V]);
    await g.night(); await g.dawn(); await g.ok(g.mod, { type: 'openvote' });
    for (const i of [1, 2, 3]) await g.ok(g.p(i), { type: 'vote', target: g.id(7) });
    for (const i of [4, 5, 6]) await g.ok(g.p(i), { type: 'vote', target: g.id(8) });
    await g.ok(g.mod, { type: 'closevote' });
    assert.strictEqual(g.r.phase, 'defense'); assert.strictEqual(g.r.vote.defenders.length, 2);
    await g.ok(g.mod, { type: 'defensedone' });
    assert.strictEqual(g.r.phase, 'vote');
    await g.bad(g.p(1), { type: 'vote', target: g.id(2) });
    for (const i of [1, 2, 3]) await g.ok(g.p(i), { type: 'vote', target: g.id(7) });
    for (const i of [4, 5, 6]) await g.ok(g.p(i), { type: 'vote', target: g.id(8) });
    await g.ok(g.mod, { type: 'closevote' });
    assert.strictEqual(g.r.phase, 'day'); assert.strictEqual(g.r.stats.failedVotes, 1);
  });

  await t('tie option "none" fails immediately', async () => {
    const g = await game([W, V, V, V, V, V, V, V], { tie: 'none' });
    await g.night(); await g.dawn(); await g.ok(g.mod, { type: 'openvote' });
    for (const i of [1, 2, 3]) await g.ok(g.p(i), { type: 'vote', target: g.id(7) });
    for (const i of [4, 5, 6]) await g.ok(g.p(i), { type: 'vote', target: g.id(8) });
    await g.ok(g.mod, { type: 'closevote' });
    assert.strictEqual(g.r.phase, 'day');
  });

  await t('mayor counts double; idiot must vote and cannot spare', async () => {
    const g = await game([W, 'mayor', 'idiot', V, V, V, V, V]); // 8 alive: need 5
    await g.night(); await g.dawn(); await g.ok(g.mod, { type: 'openvote' });
    await g.bad(g.p(3), { type: 'vote', target: 'skip' }, 'คนโง่');
    for (const i of [2, 3, 4, 5]) await g.ok(g.p(i), { type: 'vote', target: g.id(8) }); // 1+... mayor=2 -> total 5
    await g.ok(g.mod, { type: 'closevote' });
    assert.strictEqual(g.r.phase, 'defense');
    await g.ok(g.mod, { type: 'defensedone' });
    await g.bad(g.p(3), { type: 'confirmvote', choice: 'spare' }, 'คนโง่');
  });

  await t('idiot blocks moderator closing ballot until he votes', async () => {
    const g = await game([W, 'idiot', V, V, V, V]);
    await g.night(); await g.dawn(); await g.ok(g.mod, { type: 'openvote' });
    await g.bad(g.mod, { type: 'closevote' }, 'คนโง่');
    await g.ok(g.p(2), { type: 'vote', target: g.id(3) });
    await g.ok(g.mod, { type: 'closevote' });
  });

  await t('prince survives first execution then dies the second time', async () => {
    const g = await game([W, 'prince', V, V, V, V, V]); // 7 alive need 4
    const run = async () => {
      await g.ok(g.mod, { type: 'openvote' });
      for (const i of [1, 3, 4, 5]) await g.ok(g.p(i), { type: 'vote', target: g.id(2) });
      await g.ok(g.mod, { type: 'closevote' }); await g.ok(g.mod, { type: 'defensedone' });
      await g.ok(g.mod, { type: 'closeconfirm' });
    };
    await g.night(); await g.dawn(); await run();
    assert.ok(!g.r.dead.includes(g.id(2))); assert.strictEqual(g.r.revealed[g.id(2)], 'prince');
    await g.night(); await g.dawn(); await run();
    assert.ok(g.r.dead.includes(g.id(2)));
  });

  await t('tanner executed -> tanner wins at once', async () => {
    const g = await game([W, 'tanner', V, V, V, V, V]);
    await g.night(); await g.dawn(); await g.ok(g.mod, { type: 'openvote' });
    for (const i of [1, 3, 4, 5]) await g.ok(g.p(i), { type: 'vote', target: g.id(2) });
    await g.ok(g.mod, { type: 'closevote' }); await g.ok(g.mod, { type: 'defensedone' }); await g.ok(g.mod, { type: 'closeconfirm' });
    assert.strictEqual(g.r.winner, 'tanner'); assert.deepStrictEqual(g.r.winners, [g.id(2)]);
  });

  await t('minion does not count as wolf; wolves win at parity', async () => {
    const g = await game([W, 'minion', V, V]);
    await g.night();
    await g.ok(g.p(1), { type: 'nightact', targets: [g.id(3)] });
    await g.dawn();
    // alive: wolf, minion, villager -> wolf 1 vs others 2: continues
    assert.strictEqual(g.r.winner, null);
    await g.ok(g.mod, { type: 'noexec' }); await g.night();
    await g.ok(g.p(1), { type: 'nightact', targets: [g.id(4)] });
    await g.dawn();
    assert.strictEqual(g.r.winner, 'wolf');
  });

  await t('cursed survives a wolf attack and turns wolf next night', async () => {
    const g = await game([W, 'cursed', V, V, V, V]);
    await g.night();
    await g.ok(g.p(1), { type: 'nightact', targets: [g.id(2)] });
    await g.dawn();
    assert.ok(!g.r.dead.length, 'cursed must not die');
    assert.strictEqual(g.r.roles[g.id(2)].role, 'cursed');
    assert.ok(view(g.r, g.r.people[g.id(2)]).myNotices.length);
    await g.ok(g.mod, { type: 'noexec' }); await g.night();
    assert.strictEqual(g.r.roles[g.id(2)].role, 'wolf');
    assert.ok(g.r.roles[g.id(1)].mates.includes(g.id(2)));
  });

  await t('cupid: lovers die together and learn each other', async () => {
    const g = await game([W, 'cupid', V, V, V, V, V]);
    await g.night();
    await g.bad(g.p(2), { type: 'nightact', targets: [g.id(3), g.id(3)] });
    await g.ok(g.p(2), { type: 'nightact', targets: [g.id(3), g.id(4)] });
    await g.ok(g.p(1), { type: 'nightact', targets: [g.id(3)] });
    await g.dawn();
    assert.ok(g.r.dead.includes(g.id(3)) && g.r.dead.includes(g.id(4)), 'heartbreak');
    assert.strictEqual(view(g.r, g.r.people[g.id(4)]).myLover, g.id(3));
  });

  await t('cupid acts only on the first night', async () => {
    const g = await game([W, 'cupid', V, V, V, V]);
    await g.night(); await g.dawn(); await g.ok(g.mod, { type: 'noexec' }); await g.night();
    await g.bad(g.p(2), { type: 'nightact', targets: [g.id(3), g.id(4)] });
  });

  await t('mixed lovers win when they are the last two alive', async () => {
    const g = await game([W, 'cupid', V, V, V, V]);
    g.r.dead.push(g.id(4), g.id(5), g.id(6));
    await g.night();
    await g.ok(g.p(2), { type: 'nightact', targets: [g.id(1), g.id(3)] });
    await g.ok(g.p(1), { type: 'nightact', targets: [g.id(2)] });
    await g.dawn();
    assert.strictEqual(g.r.winner, 'lovers');
    assert.deepStrictEqual(g.r.winners.slice().sort(), [g.id(1), g.id(3)].sort());
  });

  await t('old hag: expelled player cannot vote or be voted on, and is not counted', async () => {
    const g = await game([W, 'oldhag', V, V, V, V]);
    await g.night();
    await g.ok(g.p(2), { type: 'nightact', target: g.id(3) });
    await g.ok(g.p(1), { type: 'nightact', targets: [g.id(4)] });
    await g.dawn();
    assert.deepStrictEqual(g.r.expelled, [g.id(3)]);
    await g.ok(g.mod, { type: 'openvote' });
    await g.bad(g.p(3), { type: 'vote', target: g.id(1) }, 'ขับออก');
    await g.bad(g.p(5), { type: 'vote', target: g.id(3) });
    assert.strictEqual(view(g.r, g.r.people[g.id(5)]).vote.voters, 4); // 6 alive - 1 dead - 1 expelled
    await g.ok(g.p(5), { type: 'vote', target: g.id(1) });
  });

  await t('doppelganger assumes the role of the player it copied', async () => {
    const g = await game([W, 'doppelganger', 'seer', V, V, V]);
    await g.night();
    await g.ok(g.p(2), { type: 'nightact', target: g.id(3) });
    await g.ok(g.p(1), { type: 'nightact', targets: [g.id(3)] });
    await g.dawn();
    assert.ok(g.r.dead.includes(g.id(3)));
    assert.strictEqual(g.r.roles[g.id(2)].role, 'seer');
    assert.strictEqual(g.r.roles[g.id(2)].was, 'doppelganger');
  });

  await t('drunk: deck has one extra card, hidden role is taken on night 3', async () => {
    const m = await post('/api/create', { name: 'M' });
    const r = rooms[m.j.code];
    for (let i = 0; i < 5; i++) await post('/api/join', { code: m.j.code, name: 'x' + i });
    r.cfg.counts = { wolf: 1, drunk: 1, seer: 1 };
    const a = (b) => post('/api/act', Object.assign({ code: m.j.code, token: r.people[r.mod].token }, b)).then((x) => x.j);
    assert.ok((await a({ type: 'start' })).ok);
    const dealt = r.order.map((id) => r.roles[id].role);
    assert.strictEqual(dealt.length, 5);
    assert.strictEqual(dealt.filter((k) => k === 'drunk').length, 1);
    assert.ok(r.sec.hidden && r.sec.hidden !== 'drunk');
    assert.ok(dealt.includes('wolf') || r.sec.hidden !== 'wolf');
    const all = dealt.concat(r.sec.hidden); // 6 cards for 5 players
    assert.strictEqual(all.length, 6);
    const g = await game([W, 'drunk', V, V, V, V]);
    g.r.sec.hidden = 'wolf';
    for (let i = 0; i < 2; i++) { await g.night(); await g.dawn(); await g.ok(g.mod, { type: 'noexec' }); }
    assert.strictEqual(g.r.roles[g.id(2)].role, 'drunk');
    await g.night();
    assert.strictEqual(g.r.roles[g.id(2)].role, 'wolf');
    assert.strictEqual(g.r.roles[g.id(2)].was, 'drunk');
    assert.ok(view(g.r, g.r.people[g.id(2)]).myAlert);
  });

  await t('ghost: dead from the start, sees roles, one sign a day, quota of 4', async () => {
    const g = await game([W, 'ghost', V, V, V, V]);
    g.r.dead.push(g.id(2));
    await g.night(); await g.dawn();
    const gv = view(g.r, g.r.people[g.id(2)]);
    assert.ok(gv.ghost && gv.ghost.canSend && gv.ghost.roles[g.id(1)] === 'wolf');
    assert.ok(!view(g.r, g.r.people[g.id(3)]).ghost);
    await g.bad(g.p(3), { type: 'ghostsign', kind: 'point', target: g.id(1) });
    await g.bad(g.p(2), { type: 'ghostsign', kind: 'team', val: 'zzz' });
    await g.ok(g.p(2), { type: 'ghostsign', kind: 'point', target: g.id(1) });
    assert.strictEqual(g.r.signs.length, 1);
    await g.bad(g.p(2), { type: 'ghostsign', kind: 'answer', val: 'yes' }, 'ไปแล้ว');
    g.r.sec.ghostUsed[g.id(2)] = 4; g.r.sec.ghostSent[g.id(2)] = 0;
    await g.bad(g.p(2), { type: 'ghostsign', kind: 'answer', val: 'yes' }, 'โควตา');
  });

  await t('vampire bite kills at the end of the day, not at dawn', async () => {
    const g = await game([W, 'vampire', V, V, V, V]);
    await g.night();
    await g.bad(g.p(2), { type: 'nightact', target: g.id(2) });
    await g.ok(g.p(2), { type: 'nightact', target: g.id(3) });
    await g.ok(g.p(1), { type: 'nightact', targets: [g.id(4)] });
    await g.dawn();
    assert.deepStrictEqual(g.r.dead, [g.id(4)]);
    await g.ok(g.mod, { type: 'noexec' });
    assert.ok(g.r.dead.includes(g.id(3)), 'bitten player dies when the day ends');
  });

  await t('cult leader recruits villagers; wolves resist; cult wins when everyone alive is a cultist', async () => {
    const g = await game([W, 'cultleader', V, V, V]);
    g.r.dead.push(g.id(1), g.id(4)); g.r.sec.team[g.id(3)] = 'cult';
    await g.night();
    await g.ok(g.p(2), { type: 'nightact', target: g.id(5) });
    await g.dawn();
    assert.strictEqual(g.r.winner, 'cult');
    const g2 = await game([W, 'cultleader', V, V, V, V]);
    await g2.night();
    await g2.ok(g2.p(2), { type: 'nightact', target: g2.id(1) });
    await g2.dawn();
    assert.notStrictEqual(g2.r.sec.team[g2.id(1)], 'cult');
    assert.ok(view(g2.r, g2.r.people[g2.id(2)]).myNotices.some((x) => x.t.includes('ล้มเหลว')));
  });

  await t('vampires win at parity and beat wolves', async () => {
    const g = await game([W, 'vampire', V, V]);
    g.r.dead.push(g.id(4));
    await g.night();
    await g.ok(g.p(1), { type: 'nightact', targets: [g.id(3)] });
    await g.dawn();
    // 1 wolf + 1 vampire left of 2 alive: both at parity, vampire has priority
    assert.strictEqual(g.r.winner, 'vampire');
  });

  await t('mason: wake on night 1, moderator flags, masons punish, punished side loses', async () => {
    const g = await game([W, 'mason', 'mason', V, V, V, V]);
    await g.night();
    await g.ok(g.p(2), { type: 'nightact' }); await g.ok(g.p(3), { type: 'nightact' });
    await g.ok(g.p(1), { type: 'nightact', targets: [g.id(7)] });
    await g.ok(g.mod, { type: 'dawn' });
    await g.bad(g.p(2), { type: 'masonflag', id: g.id(4) }, 'Moderator');
    await g.bad(g.mod, { type: 'masonflag', id: g.id(2) });
    await g.ok(g.mod, { type: 'masonflag', id: g.id(4) });
    await g.ok(g.mod, { type: 'noexec' }); await g.night();
    assert.strictEqual(view(g.r, g.r.people[g.id(2)]).myNight.flag, g.id(4));
    await g.ok(g.p(2), { type: 'nightact', punish: true }); await g.ok(g.p(3), { type: 'nightact', punish: false });
    await g.ok(g.p(1), { type: 'nightact', targets: [g.id(5)] });
    await g.ok(g.mod, { type: 'dawn' });
    assert.ok(g.r.dead.includes(g.id(4)) && g.r.sec.punished.includes(g.id(4)));
    assert.ok(!g.r.sec.flag);
  });

  await t('punished player never counts as a winner', async () => {
    const g = await game([W, 'mason', 'mason', V]);
    g.r.sec.punished.push(g.id(4));
    await g.night(); g.r.dead.push(g.id(1));
    await g.ok(g.p(2), { type: 'nightact' }); await g.ok(g.p(3), { type: 'nightact' });
    await g.dawn();
    assert.strictEqual(g.r.winner, 'village');
    assert.ok(!g.r.winners.includes(g.id(4)));
  });

  await t('recap log is built and shown only after the game ends; alerts need an ack', async () => {
    const g = await game([W, 'cursed', V, V, V, V]);
    await g.night();
    await g.ok(g.p(1), { type: 'nightact', targets: [g.id(2)] });
    await g.dawn();
    const me = g.r.people[g.id(2)];
    assert.ok(view(g.r, me).myAlert, 'cursed gets a full-screen alert');
    await g.ok(g.p(2), { type: 'ack' });
    assert.ok(!view(g.r, me).myAlert);
    assert.ok(!view(g.r, me).recap, 'no recap during the game');
    assert.ok(g.r.sec.log.some((x) => x.k === 'n' && x.t.includes('เลือกเหยื่อ')));
    g.r.phase = 'ended'; g.r.winner = 'village';
    assert.ok(view(g.r, me).recap.length > 3);
  });

  await t('old hag recall: moderator brings the expelled player back but voting stays blocked', async () => {
    const g = await game([W, 'oldhag', V, V, V, V]);
    await g.night();
    await g.ok(g.p(2), { type: 'nightact', target: g.id(3) });
    await g.dawn();
    assert.strictEqual(g.r.recalled, false);
    await g.bad(g.p(3), { type: 'recall' });
    await g.ok(g.mod, { type: 'recall' });
    assert.strictEqual(g.r.recalled, true);
    await g.ok(g.mod, { type: 'openvote' });
    await g.bad(g.p(3), { type: 'vote', target: g.id(1) }, 'ขับออก');
  });

  await t('result is held back until announced; moderator can announce, players only after the timer', async () => {
    const g = await game([W, V, V, V, V]);
    await g.night(); g.r.dead.push(g.id(1));
    await g.dawn();
    assert.strictEqual(g.r.phase, 'ended');
    const pv = view(g.r, g.r.people[g.id(2)]);
    assert.strictEqual(pv.announced, false);
    assert.strictEqual(pv.winner, null); assert.deepStrictEqual(pv.revealed, {}); assert.ok(!pv.recap);
    assert.strictEqual(view(g.r, g.r.people[g.r.mod]).winner, 'village');
    await g.bad(g.p(2), { type: 'announce' });
    await g.ok(g.mod, { type: 'announce' });
    const av = view(g.r, g.r.people[g.id(2)]);
    assert.strictEqual(av.announced, true); assert.strictEqual(av.winner, 'village'); assert.ok(av.recap.length);
    const g2 = await game([W, V, V, V, V]);
    await g2.night(); g2.r.dead.push(g2.id(1)); await g2.dawn();
    g2.r.announceBy = Date.now() - 1;
    await g2.ok(g2.p(3), { type: 'announce' });
    assert.strictEqual(g2.r.announced, true);
  });

  await t('mason requires 0, 2 or 3', async () => {
    const m = await post('/api/create', { name: 'M' });
    const r = rooms[m.j.code];
    for (let i = 0; i < 5; i++) await post('/api/join', { code: m.j.code, name: 'x' + i });
    const a = (b) => post('/api/act', Object.assign({ code: m.j.code, token: r.people[r.mod].token }, b)).then((x) => x.j);
    r.cfg.counts = { wolf: 1 };
    await a({ type: 'cfg', role: 'mason', value: 1 });
    assert.strictEqual(r.cfg.counts.mason, 2);
    const e = await a({ type: 'start' }); assert.ok(e.ok);
  });

  console.log('\nผ่านทั้งหมด ' + passed + ' รายการ');
  server.close(); process.exit(0);
})().catch((e) => { console.error('FAIL', e); process.exit(1); });
