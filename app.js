(function () {
'use strict';

/* ---------- original illustrations, one per role ---------- */
var _u = 0;
function sky(c1, c2, body) {
  var id = 'sk' + (++_u);
  return '<svg viewBox="0 0 240 150" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient></defs><rect width="240" height="150" fill="url(#' + id + ')"/><g fill="#fff" opacity=".7"><circle cx="24" cy="22" r="1.2"/><circle cx="62" cy="12" r="1"/><circle cx="208" cy="20" r="1.2"/><circle cx="196" cy="72" r="1"/><circle cx="14" cy="64" r="1"/></g>' + body + '</svg>';
}
function artWolf() { return sky('#2a0f1e', '#6a1f26', '<circle cx="178" cy="46" r="30" fill="#f4c27a"/><circle cx="178" cy="46" r="30" fill="none" stroke="#fbe3b0" stroke-opacity=".4" stroke-width="6"/><path d="M0 124 Q60 100 120 116 T240 108 V150 H0Z" fill="#120a12"/><path d="M70 72 L78 36 L98 58 Q110 54 122 58 L142 36 L150 72 Q156 102 130 122 L110 136 L90 122 Q64 102 70 72Z" fill="#1d1420"/><path d="M96 108 Q110 100 124 108 L110 130Z" fill="#2c2030"/><ellipse cx="94" cy="88" rx="8" ry="4" transform="rotate(20 94 88)" fill="#ffcf4d"/><ellipse cx="126" cy="88" rx="8" ry="4" transform="rotate(-20 126 88)" fill="#ffcf4d"/><circle cx="95" cy="88" r="1.8" fill="#2a0f0f"/><circle cx="125" cy="88" r="1.8" fill="#2a0f0f"/><path d="M103 112 H117 L110 121Z" fill="#07040a"/>'); }
function artVillager() { return sky('#1a2a4a', '#3d4d70', '<circle cx="40" cy="34" r="14" fill="#f2e3b5"/><polygon points="22,134 38,92 54,134" fill="#1f4a35"/><polygon points="40,134 58,84 76,134" fill="#245a3f"/><rect x="142" y="50" width="12" height="24" fill="#5a3a2e"/><circle cx="150" cy="40" r="6" fill="#aab" opacity=".5"/><circle cx="158" cy="28" r="8" fill="#aab" opacity=".35"/><rect x="92" y="84" width="84" height="50" fill="#6b4a35"/><polygon points="82,86 134,48 186,86" fill="#9a3b2e"/><rect x="128" y="104" width="18" height="30" fill="#3b2519"/><rect x="100" y="94" width="16" height="16" fill="#ffd27a"/><rect x="156" y="94" width="14" height="16" fill="#ffd27a"/><rect y="132" width="240" height="18" fill="#1d2d1d"/>'); }
function artSeer() { return sky('#1a1240', '#3b2a70', '<g fill="#ffe9a8"><circle cx="40" cy="40" r="2"/><circle cx="196" cy="48" r="2.4"/><circle cx="52" cy="100" r="1.6"/><circle cx="188" cy="104" r="1.8"/></g><path d="M88 120 Q120 110 152 120 L162 138 H78Z" fill="#c9a24a"/><circle cx="120" cy="76" r="38" fill="#4b2f9a"/><circle cx="120" cy="76" r="38" fill="#b9a3ff" opacity=".35"/><path d="M92 76 Q120 54 148 76 Q120 98 92 76Z" fill="#f5ecff"/><circle cx="120" cy="76" r="9" fill="#2b1a66"/><circle cx="123" cy="73" r="3" fill="#fff"/><ellipse cx="104" cy="52" rx="10" ry="5" transform="rotate(-35 104 52)" fill="#fff" opacity=".35"/>'); }
function artDoctor() { return sky('#0f2b2e', '#1f4d4d', '<path d="M20 134 Q26 98 44 92 Q40 116 20 134Z" fill="#2f7a55"/><path d="M220 134 Q214 98 196 92 Q200 116 220 134Z" fill="#2f7a55"/><rect x="106" y="30" width="28" height="9" rx="2" fill="#a1744a"/><path d="M108 40 H132 V66 L158 108 Q164 124 148 124 H92 Q76 124 82 108 L108 66Z" fill="#d7f1ea" opacity=".9"/><path d="M88 100 H152 L158 110 Q162 124 148 124 H92 Q78 124 82 110Z" fill="#3fbf8f"/><rect x="116" y="86" width="8" height="24" fill="#f1fff8"/><rect x="108" y="94" width="24" height="8" fill="#f1fff8"/><circle cx="100" cy="82" r="3" fill="#bff3dd"/><circle cx="140" cy="76" r="2" fill="#bff3dd"/><rect y="132" width="240" height="18" fill="#0d2022"/>'); }
function artHunter() { return sky('#2b2418', '#52401f', '<circle cx="196" cy="34" r="14" fill="#f2dca0"/><polygon points="10,134 28,70 46,134" fill="#16261b"/><polygon points="40,134 62,56 84,134" fill="#1b3122"/><polygon points="170,134 192,64 214,134" fill="#16261b"/><polygon points="204,134 222,84 240,134" fill="#1b3122"/><rect y="130" width="240" height="20" fill="#14160f"/><path d="M92 26 Q150 76 92 126" stroke="#c8a064" stroke-width="6" fill="none" stroke-linecap="round"/><line x1="92" y1="26" x2="92" y2="126" stroke="#e8e0c8" stroke-width="1.5"/><line x1="92" y1="76" x2="196" y2="76" stroke="#d8cfb0" stroke-width="3"/><polygon points="196,69 212,76 196,83" fill="#d8cfb0"/><polygon points="92,76 102,70 102,82" fill="#b64a3a"/>'); }
function artWitch() { return sky('#2a1440', '#4d2563', '<polygon points="164,66 182,16 200,66" fill="#1f1530"/><rect x="167" y="52" width="30" height="6" fill="#d9a24a"/><ellipse cx="182" cy="66" rx="28" ry="6" fill="#1f1530"/><circle cx="56" cy="40" r="12" fill="#e8d9ff" opacity=".85"/><path d="M96 150 Q100 134 106 150Z" fill="#f08a2b"/><path d="M114 150 Q120 128 126 150Z" fill="#f6b73c"/><path d="M134 150 Q140 134 146 150Z" fill="#f08a2b"/><path d="M76 84 Q120 72 164 84 Q176 128 152 136 H88 Q64 128 76 84Z" fill="#1c1a24"/><ellipse cx="120" cy="84" rx="44" ry="9" fill="#2c2a38"/><ellipse cx="120" cy="84" rx="37" ry="6" fill="#8be04e"/><circle cx="108" cy="70" r="5" fill="#a8f06a"/><circle cx="130" cy="64" r="3.5" fill="#a8f06a"/><circle cx="120" cy="52" r="2.5" fill="#a8f06a"/>'); }
var G = '<rect y="132" width="240" height="18" fill="#0d1218" opacity=".6"/>';
function artMystic() { return sky('#150d38', '#35206b', '<g fill="#ffe9a8"><circle cx="38" cy="38" r="2"/><circle cx="200" cy="40" r="2.4"/><circle cx="48" cy="104" r="1.6"/></g><circle cx="120" cy="72" r="44" fill="none" stroke="#c9a24a" stroke-width="3" stroke-dasharray="4 6"/><circle cx="120" cy="72" r="32" fill="#2a1a6e"/><circle cx="120" cy="72" r="32" fill="#9f86ff" opacity=".35"/><path d="M96 72 Q120 50 144 72 Q120 94 96 72Z" fill="#f5ecff"/><circle cx="120" cy="72" r="8" fill="#e6b84f"/><circle cx="120" cy="72" r="3.5" fill="#2b1a66"/><polygon points="120,22 124,32 135,32 126,38 129,48 120,42 111,48 114,38 105,32 116,32" fill="#ffe9a8"/><path d="M86 112 H154 L146 134 H94Z" fill="#c9a24a"/>'); }
function artApprentice() { return sky('#1a1a3c', '#364070', '<path d="M60 110 Q90 96 120 108 Q150 96 180 110 V134 Q150 124 120 134 Q90 124 60 134Z" fill="#e9dcb8"/><path d="M120 108 V134" stroke="#8a6b3c" stroke-width="2"/><path d="M72 114 Q92 108 112 116 M72 122 Q92 116 112 124 M128 116 Q148 108 168 114 M128 124 Q148 116 168 122" stroke="#9a8460" stroke-width="1.5" fill="none"/><path d="M96 66 Q120 46 144 66 Q120 86 96 66Z" fill="#f5ecff" opacity=".9"/><circle cx="120" cy="66" r="7" fill="#7a5cff"/><circle cx="122" cy="64" r="2.4" fill="#fff"/><g fill="#ffe9a8"><circle cx="70" cy="50" r="2"/><circle cx="176" cy="46" r="2.4"/><circle cx="190" cy="84" r="1.6"/></g>' + G); }
function artMason() { return sky('#1f2530', '#3a4452', '<rect y="96" width="240" height="54" fill="#59616d"/><g stroke="#3b424c" stroke-width="2"><line x1="0" y1="114" x2="240" y2="114"/><line x1="0" y1="132" x2="240" y2="132"/><line x1="40" y1="96" x2="40" y2="114"/><line x1="110" y1="96" x2="110" y2="114"/><line x1="180" y1="96" x2="180" y2="114"/><line x1="75" y1="114" x2="75" y2="132"/><line x1="145" y1="114" x2="145" y2="132"/><line x1="210" y1="114" x2="210" y2="132"/></g><path d="M120 24 L84 100 M120 24 L156 100" stroke="#d9a24a" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M92 82 Q120 70 148 82" stroke="#d9a24a" stroke-width="3" fill="none"/><circle cx="120" cy="26" r="6" fill="#f2dca0"/><path d="M148 38 V92 H196 V82 H158 V38Z" fill="#b9c2d0"/><circle cx="48" cy="40" r="12" fill="#f2e3b5" opacity=".8"/>'); }
function artLycan() { return sky('#1c2540', '#37405e', '<circle cx="180" cy="44" r="26" fill="#f2e3b5"/><circle cx="188" cy="38" r="24" fill="#1c2540" opacity=".0"/><path d="M80 134 Q82 92 120 88 Q158 92 160 134Z" fill="#4a5a76"/><circle cx="120" cy="64" r="22" fill="#e6c8a4"/><path d="M100 50 L96 28 L112 42Z M140 50 L144 28 L128 42Z" fill="#6b5a4a"/><path d="M98 58 Q120 40 142 58 Q138 46 120 44 Q102 46 98 58Z" fill="#6b5a4a"/><circle cx="112" cy="64" r="2.6" fill="#2a1c14"/><circle cx="128" cy="64" r="2.6" fill="#2a1c14"/><path d="M110 76 Q120 82 130 76" stroke="#8a5a40" stroke-width="2" fill="none"/><path d="M106 78 l4 6 l4 -6 M126 78 l4 6 l4 -6" fill="#fff"/>' + G); }
function artWolfman() { return sky('#2a0f1e', '#5a1a26', '<circle cx="184" cy="42" r="26" fill="#f4c27a" opacity=".9"/><path d="M0 124 Q60 104 120 116 T240 110 V150 H0Z" fill="#120a12"/><path d="M76 134 Q74 96 120 92 Q166 96 164 134Z" fill="#241a2a"/><path d="M96 64 Q120 42 144 64 Q146 96 120 108 Q94 96 96 64Z" fill="#efe2cf"/><path d="M104 66 Q112 62 116 68 Q112 74 104 72Z M124 68 Q128 62 136 66 Q136 72 128 74Z" fill="#14101a"/><ellipse cx="110" cy="68" rx="3" ry="2" fill="#ffcf4d"/><ellipse cx="130" cy="68" rx="3" ry="2" fill="#ffcf4d"/><path d="M110 88 Q120 94 130 88" stroke="#6a3a30" stroke-width="2.4" fill="none"/><path d="M92 58 L84 30 L108 48Z M148 58 L156 30 L132 48Z" fill="#1d1420"/>'); }
function artDiseased() { return sky('#1c2a1c', '#3b4d2a', '<g fill="#a8d86a" opacity=".5"><circle cx="50" cy="60" r="14"/><circle cx="188" cy="52" r="18"/><circle cx="170" cy="96" r="10"/><circle cx="66" cy="98" r="9"/></g><path d="M82 134 Q84 96 120 92 Q156 96 158 134Z" fill="#5a6b44"/><circle cx="120" cy="66" r="24" fill="#b8cc8c"/><g fill="#6b8a3a"><circle cx="108" cy="58" r="4"/><circle cx="132" cy="72" r="5"/><circle cx="124" cy="52" r="3"/><circle cx="110" cy="78" r="3"/></g><path d="M106 64 l8 4 M106 68 l8 -4 M126 64 l8 4 M126 68 l8 -4" stroke="#2a3a1a" stroke-width="2"/><path d="M112 82 Q120 78 128 82" stroke="#2a3a1a" stroke-width="2" fill="none"/><circle cx="154" cy="40" r="4" fill="#d9f09a" opacity=".8"/><circle cx="166" cy="28" r="3" fill="#d9f09a" opacity=".7"/>' + G); }
function artWolfcub() { return sky('#2a1030', '#5c2848', '<circle cx="46" cy="40" r="20" fill="#f4c27a"/><path d="M0 126 Q60 108 120 120 T240 112 V150 H0Z" fill="#150c16"/><path d="M82 66 L84 36 L104 54 Q120 50 136 54 L156 36 L158 66 Q162 98 138 118 L120 128 L102 118 Q78 98 82 66Z" fill="#3a2a3c"/><path d="M100 104 Q120 96 140 104 L120 124Z" fill="#6a5468"/><ellipse cx="104" cy="82" rx="8" ry="6" fill="#ffd96a"/><ellipse cx="136" cy="82" rx="8" ry="6" fill="#ffd96a"/><circle cx="105" cy="83" r="3.5" fill="#241018"/><circle cx="135" cy="83" r="3.5" fill="#241018"/><circle cx="107" cy="81" r="1.2" fill="#fff"/><circle cx="137" cy="81" r="1.2" fill="#fff"/><path d="M113 104 H127 L120 112Z" fill="#07040a"/>'); }
function artPrince() { return sky('#10284a', '#2d4a7a', '<path d="M82 62 H158 V104 Q158 128 120 142 Q82 128 82 104Z" fill="#c43b3b"/><path d="M82 62 H158 V104 Q158 128 120 142 Q82 128 82 104Z" fill="none" stroke="#f2c14a" stroke-width="4"/><path d="M120 62 V142" stroke="#f2c14a" stroke-width="3"/><path d="M84 94 H156" stroke="#f2c14a" stroke-width="3"/><path d="M92 54 L100 22 L112 40 L120 16 L128 40 L140 22 L148 54Z" fill="#f2c14a"/><rect x="92" y="50" width="56" height="9" rx="2" fill="#d9a22a"/><circle cx="100" cy="22" r="4" fill="#e04a5a"/><circle cx="120" cy="16" r="4" fill="#4aa8e0"/><circle cx="140" cy="22" r="4" fill="#e04a5a"/><g fill="#fff" opacity=".8"><circle cx="44" cy="40" r="2"/><circle cx="200" cy="30" r="2"/></g>'); }
function artIdiot() { return sky('#3a1c4a', '#6a2f6a', '<path d="M70 70 Q50 30 38 46 Q62 70 76 80Z" fill="#e0553f"/><path d="M170 70 Q190 30 202 46 Q178 70 164 80Z" fill="#3fa8d9"/><path d="M80 70 Q120 24 160 70Z" fill="#f2c14a"/><path d="M120 24 Q120 70 120 70 Q100 50 80 70Z" fill="#e0553f" opacity=".0"/><circle cx="38" cy="46" r="7" fill="#fff0a0"/><circle cx="202" cy="46" r="7" fill="#fff0a0"/><circle cx="120" cy="24" r="7" fill="#fff0a0"/><ellipse cx="120" cy="88" rx="30" ry="26" fill="#f6dcc0"/><circle cx="108" cy="84" r="3" fill="#2a1a2a"/><circle cx="132" cy="84" r="5" fill="#2a1a2a"/><path d="M104 100 Q120 112 136 98" stroke="#a83a3a" stroke-width="3" fill="none"/><circle cx="104" cy="94" r="4" fill="#f09a9a" opacity=".7"/><rect x="90" y="112" width="60" height="22" fill="#3fa8d9"/><path d="M90 112 L120 128 L150 112" fill="#e0553f"/>'); }
function artMayor() { return sky('#2a2418', '#52462a', '<path d="M70 134 Q74 100 120 96 Q166 100 170 134Z" fill="#32384a"/><path d="M96 98 L144 134 M144 98 L96 134" stroke="#e0553f" stroke-width="9"/><circle cx="120" cy="116" r="12" fill="#f2c14a"/><text x="120" y="121" text-anchor="middle" font-size="14" font-weight="700" fill="#5a3a10" font-family="sans-serif">2</text><ellipse cx="120" cy="82" rx="46" ry="8" fill="#1a1a22"/><rect x="92" y="38" width="56" height="44" rx="4" fill="#1a1a22"/><rect x="92" y="68" width="56" height="9" fill="#c43b3b"/><circle cx="120" cy="92" r="18" fill="#f0d4b6" opacity=".0"/>'); }
function artToughguy() { return sky('#2a1c1c', '#5a3a2e', '<path d="M60 110 Q64 70 92 62 L132 62 Q168 66 176 96 L176 120 Q150 130 120 124 Q84 130 60 110Z" fill="#d9a07a"/><g fill="#c48862"><rect x="96" y="40" width="18" height="30" rx="8"/><rect x="116" y="36" width="18" height="34" rx="8"/><rect x="136" y="40" width="18" height="30" rx="8"/><rect x="156" y="52" width="16" height="26" rx="8"/></g><rect x="86" y="98" width="70" height="14" fill="#f4efe2" transform="rotate(-8 120 105)"/><path d="M112 94 v22 M101 105 h22" stroke="#c43b3b" stroke-width="5" transform="rotate(-8 120 105)"/><g stroke="#fff" stroke-width="3" opacity=".6"><path d="M40 60 l-14 -8 M42 76 l-16 0 M200 60 l14 -8 M198 76 l16 0"/></g>' + G); }
function artSpellcaster() { return sky('#14123a', '#33286a', '<g fill="#ffe9a8"><polygon points="52,40 55,48 63,48 57,53 59,61 52,56 45,61 47,53 41,48 49,48"/><polygon points="190,52 192,58 198,58 193,62 195,68 190,64 185,68 187,62 182,58 188,58"/></g><path d="M60 126 L162 44" stroke="#c9a24a" stroke-width="7" stroke-linecap="round"/><circle cx="166" cy="40" r="9" fill="#e6b8ff"/><circle cx="166" cy="40" r="15" fill="#e6b8ff" opacity=".3"/><ellipse cx="112" cy="106" rx="34" ry="22" fill="#d95a7a"/><path d="M80 106 Q112 96 144 106 Q112 122 80 106Z" fill="#7a1a3a"/><path d="M98 98 l28 16 M126 98 l-28 16" stroke="#ffe9a8" stroke-width="5" stroke-linecap="round"/>'); }
function artMinion() { return sky('#220f1c', '#4a1a28', '<circle cx="190" cy="36" r="20" fill="#e8c27a" opacity=".85"/><path d="M0 126 Q60 106 120 120 T240 110 V150 H0Z" fill="#120a12"/><path d="M70 138 Q70 80 120 56 Q170 80 170 138Z" fill="#2a1a30"/><path d="M92 82 Q120 62 148 82 Q148 104 120 108 Q92 104 92 82Z" fill="#0c0610"/><ellipse cx="108" cy="90" rx="6" ry="3.4" fill="#ff5a4a"/><ellipse cx="132" cy="90" rx="6" ry="3.4" fill="#ff5a4a"/><rect x="174" y="84" width="8" height="30" fill="#6a4a30"/><rect x="170" y="74" width="16" height="14" rx="3" fill="#f6b73c"/><circle cx="178" cy="81" r="14" fill="#f6b73c" opacity=".3"/>'); }
function artTanner() { return sky('#2a2216', '#5a4426', '<rect x="46" y="28" width="148" height="6" rx="3" fill="#6a4a2e"/><rect x="46" y="28" width="6" height="104" fill="#6a4a2e"/><rect x="188" y="28" width="6" height="104" fill="#6a4a2e"/><path d="M62 40 Q120 30 178 40 L170 84 L180 124 Q120 136 60 124 L72 84Z" fill="#b87a44"/><path d="M62 40 Q120 30 178 40 L170 84 L180 124 Q120 136 60 124 L72 84Z" fill="none" stroke="#8a5a30" stroke-width="3" stroke-dasharray="6 4"/><path d="M96 70 Q120 60 144 70 Q140 100 120 108 Q100 100 96 70Z" fill="#9a6532" opacity=".7"/><circle cx="108" cy="80" r="3" fill="#3a2410"/><circle cx="132" cy="80" r="3" fill="#3a2410"/><path d="M108 94 Q120 90 132 94" stroke="#3a2410" stroke-width="2.4" fill="none"/>' + G); }

function artCursed() { return sky('#1c1030', '#3b1a4a', '<circle cx="168" cy="44" r="26" fill="#f0d8a0"/><circle cx="178" cy="38" r="22" fill="#2a1540"/><circle cx="96" cy="78" r="44" fill="#7a3aa8" opacity=".35"/><circle cx="96" cy="78" r="26" fill="#d9c8e8"/><circle cx="88" cy="74" r="3" fill="#2a1540"/><circle cx="104" cy="74" r="3" fill="#2a1540"/><path d="M84 90 Q96 98 108 90" stroke="#2a1540" stroke-width="3" fill="none"/><path d="M76 60 l-8 -16 l16 8z M116 60 l8 -16 l-16 8z" fill="#7a3aa8"/>' + G); }
function artCupid() { return sky('#3a1030', '#8a2a5a', '<path d="M120 112 C64 74 78 38 104 44 C114 47 120 56 120 56 C120 56 126 47 136 44 C162 38 176 74 120 112Z" fill="#ff6f9c"/><path d="M40 128 L196 40" stroke="#f4e3b0" stroke-width="5" stroke-linecap="round"/><path d="M196 40 l-16 2 l8 12z" fill="#f4e3b0"/><path d="M40 128 l-10 -2 l4 -10 M40 128 l-2 10 l10 -4" stroke="#f4e3b0" stroke-width="4" fill="none"/>'); }
function artOldhag() { return sky('#1a2a22', '#33503f', '<circle cx="190" cy="36" r="16" fill="#e8f0c0"/><path d="M96 134 Q90 74 112 58 Q130 50 144 64 Q158 84 150 134Z" fill="#3a2a4a"/><circle cx="124" cy="62" r="14" fill="#b9c79a"/><path d="M112 54 Q124 40 138 54 L132 60 Q124 54 116 60Z" fill="#2a1d38"/><path d="M164 134 L176 60" stroke="#8a6a3a" stroke-width="5" stroke-linecap="round"/><path d="M118 70 Q124 76 130 70" stroke="#2a3a22" stroke-width="2" fill="none"/>' + G); }
function artDoppel() { return sky('#10243a', '#24476a', '<rect x="118" y="20" width="4" height="110" fill="#9ad0ff" opacity=".7"/><circle cx="82" cy="70" r="26" fill="#e8d4b0"/><circle cx="158" cy="70" r="26" fill="#e8d4b0" opacity=".75"/><circle cx="74" cy="66" r="3" fill="#1a2a3a"/><circle cx="90" cy="66" r="3" fill="#1a2a3a"/><circle cx="150" cy="66" r="3" fill="#1a2a3a"/><circle cx="166" cy="66" r="3" fill="#1a2a3a"/><path d="M72 80 Q82 88 92 80 M148 80 Q158 88 168 80" stroke="#1a2a3a" stroke-width="3" fill="none"/><path d="M56 134 Q82 104 108 134 M132 134 Q158 104 184 134" fill="#4a7ab0"/>'); }
function artDrunk() { return sky('#2a1a10', '#5a3a1a', '<g transform="rotate(-24 120 80)"><rect x="104" y="30" width="32" height="84" rx="10" fill="#2f7a4a"/><rect x="113" y="12" width="14" height="24" rx="3" fill="#2f7a4a"/><rect x="108" y="58" width="24" height="26" fill="#f1e2b0"/></g><path d="M170 50 q12 -14 24 0 q12 14 -4 24 q-14 8 -8 -8" stroke="#f4c27a" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="52" cy="48" r="3" fill="#f4c27a"/><circle cx="68" cy="30" r="2" fill="#f4c27a"/>' + G); }
function artGhost() { return sky('#0e1624', '#243652', '<path d="M82 124 V70 Q82 30 120 30 Q158 30 158 70 V124 L144 112 L132 126 L120 112 L108 126 L96 112Z" fill="#eef4ff" opacity=".92"/><circle cx="106" cy="68" r="6" fill="#1a2438"/><circle cx="134" cy="68" r="6" fill="#1a2438"/><ellipse cx="120" cy="88" rx="7" ry="9" fill="#1a2438"/><g fill="#cfe0ff"><circle cx="40" cy="40" r="2"/><circle cx="200" cy="30" r="2"/><circle cx="196" cy="100" r="1.6"/></g>'); }
function artVampire() { return sky('#2a0a14', '#5a1428', '<circle cx="120" cy="52" r="34" fill="#e8c8a8"/><circle cx="120" cy="52" r="34" fill="none" stroke="#ff6a6a" stroke-opacity=".35" stroke-width="7"/><path d="M20 94 Q50 70 80 98 Q64 92 50 106 Q36 92 20 94Z M220 94 Q190 70 160 98 Q176 92 190 106 Q204 92 220 94Z" fill="#12060c"/><path d="M96 100 Q120 90 144 100 L144 134 H96Z" fill="#12060c"/><path d="M108 110 l4 14 l4 -14 M124 110 l4 14 l4 -14" fill="#f4f4f4"/><path d="M104 108 Q120 116 136 108" stroke="#c0303a" stroke-width="3" fill="none"/>'); }
function artCult() { return sky('#160a28', '#3a1a5a', '<polygon points="120,20 160,92 80,92" fill="none" stroke="#d9a8ff" stroke-width="3"/><ellipse cx="120" cy="64" rx="22" ry="12" fill="#12081e" stroke="#d9a8ff" stroke-width="3"/><circle cx="120" cy="64" r="6" fill="#d9a8ff"/><path d="M84 134 Q86 100 120 96 Q154 100 156 134Z" fill="#1c0c30"/><path d="M104 104 Q120 92 136 104 L130 118 Q120 110 110 118Z" fill="#2a1445"/><g fill="#d9a8ff"><circle cx="40" cy="44" r="2"/><circle cx="200" cy="48" r="2"/></g>'); }
var ROLES = {
  villager: { th: 'ชาวบ้าน', en: 'VILLAGER', team: 'village', hue: '#78b47a', art: artVillager,
    abil: ['ไม่มีพลังพิเศษ อาวุธของคุณคือสายตาและคำพูด', 'สังเกตท่าทีคนรอบโต๊ะ ตั้งคำถาม แล้วโหวตไล่หมาป่า'], tip: 'คนที่เงียบเกินไปกับคนที่พูดมากเกินไป ใครน่าสงสัยกว่ากัน' },
  seer: { th: 'ผู้หยั่งรู้', en: 'SEER', team: 'village', hue: '#a58bff', art: artSeer,
    abil: ['ทุกคืน เลือกผู้เล่น 1 คน แล้วรู้ทันทีว่าเป็นหมาป่าหรือไม่', 'มนุษย์หมาป่า (Lycan) จะเห็นเป็นหมาป่า ส่วนหมาป่าพราง (Wolf Man) และสมุนจะเห็นว่าไม่ใช่'], tip: 'ข้อมูลคืออาวุธที่แรงที่สุด แต่เปิดตัวเร็วไป หมาป่าจะมาหาคุณ' },
  mystic: { th: 'ผู้หยั่งรู้ลึกลับ', en: 'MYSTIC SEER', team: 'village', hue: '#8b7bff', art: artMystic,
    abil: ['ทุกคืน เลือกผู้เล่น 1 คน แล้วรู้ “บทบาทจริง” ของเขาโดยตรง', 'เห็นบทบาทปัจจุบัน เช่น มนุษย์หมาป่าจะเห็นเป็นมนุษย์หมาป่า'], tip: 'คุณรู้มากกว่าใคร เลือกจังหวะเปิดข้อมูลให้ดี' },
  apprentice: { th: 'ศิษย์ผู้หยั่งรู้', en: 'APPRENTICE SEER', team: 'village', hue: '#9fb0ff', art: artApprentice,
    abil: ['ตอนนี้ยังไม่มีพลัง รอคอยอย่างอดทน', 'คุณรู้ว่าใครคืออาจารย์ แต่อาจารย์ไม่รู้ว่าคุณคือศิษย์', 'เมื่ออาจารย์ตาย คุณจะกลายเป็นผู้หยั่งรู้ธรรมดา ใช้ได้ตั้งแต่คืนถัดไป'], tip: 'อย่าเปิดตัวเร็ว ปล่อยให้ผู้หยั่งรู้ตัวจริงเป็นเป้าแทน' },
  bodyguard: { th: 'บอดี้การ์ด', en: 'BODYGUARD', team: 'village', hue: '#4fd1a5', art: artDoctor,
    abil: ['ทุกคืน เลือกปกป้องผู้เล่น 1 คน คนนั้นจะรอดจากการฆ่าของหมาป่าในคืนนั้น', 'ปกป้องตัวเองได้ แต่ห้ามเลือกคนเดิมติดกันสองคืน', 'กันได้เฉพาะหมาป่า ไม่กันยาพิษหรือการโหวต'], tip: 'คนที่ดูเป็นผู้หยั่งรู้มักเป็นเป้า ลองปกป้องคนที่พูดมีน้ำหนัก' },
  witch: { th: 'แม่มด', en: 'WITCH', team: 'village', hue: '#c77dff', art: artWitch,
    abil: ['มียาชุบชีวิต 1 ขวด ช่วยคนที่หมาป่าเลือกในคืนนั้น', 'มียาพิษ 1 ขวด กำจัดผู้เล่น 1 คน', 'ใช้ยาได้อย่างละครั้งตลอดเกม'], tip: 'ยาพิษที่ใช้พลาดแพงกว่าที่คิด รอให้แน่ใจก่อน' },
  hunter: { th: 'นายพราน', en: 'HUNTER', team: 'village', hue: '#d9a24a', art: artHunter,
    abil: ['เมื่อตาย ไม่ว่าด้วยสาเหตุใด ได้เลือกยิงพาไป 1 คนบนจอของคุณ', 'การมีนายพรานอยู่ทำให้หมาป่าต้องคิดหนักก่อนลงมือ'], tip: 'ถ้ารู้ตัวว่าจะโดนโหวต ลองคิดว่าใครบนโต๊ะนี้ดูพิรุธที่สุด' },
  mason: { th: 'สมาชิกสมาคม', en: 'MASON', team: 'village', hue: '#8fa3b8', art: artMason,
    abil: ['คืนแรก Mason ทุกคนตื่นมาทำความรู้จักและจำกันให้แม่น หลังจากนั้นจะไม่ตื่นอีก', 'ทุกคนห้ามเปิดเผยหรือพูดเป็นนัยถึงตัวตนของ Mason', 'ถ้ามีคนละเมิด Moderator เป็นผู้ตัดสิน แล้ว Mason ลงโทษให้เขาตายในคืนถัดไป ผู้ถูกลงโทษแพ้เกมทันที แม้ฝ่ายตัวเองจะชนะ'], tip: 'ลงโทษได้เฉพาะเมื่อ Moderator ยืนยันว่าละเมิดจริง ใช้อย่างระวัง' },
  lycan: { th: 'มนุษย์หมาป่า', en: 'LYCAN', team: 'village', hue: '#b0a0c8', art: artLycan,
    abil: ['คุณอยู่ฝ่ายชาวบ้าน', 'แต่ผู้หยั่งรู้ที่ตรวจคุณจะเห็นว่า “เป็นหมาป่า”'], tip: 'ถ้ามีคนบอกว่าคุณเป็นหมาป่า อธิบายให้เป็น ถ้าไม่อยากโดนโหวต' },
  diseased: { th: 'ผู้ติดเชื้อ', en: 'DISEASED', team: 'village', hue: '#9ccc65', art: artDiseased,
    abil: ['ถ้าคุณถูกหมาป่าฆ่าตาย หมาป่าจะฆ่าใครไม่ได้ในคืนถัดไป', 'ถ้าคุณรอดจากการโจมตี จะไม่เกิดผลนี้'], tip: 'ตายอย่างมีค่า ซื้อเวลาให้ฝ่ายชาวบ้านหนึ่งคืน' },
  prince: { th: 'เจ้าชาย', en: 'PRINCE', team: 'village', hue: '#e0b24a', art: artPrince,
    abil: ['เมื่อถูกโหวตประหาร จะเปิดตัวและรอดชีวิตจากการโหวตครั้งนั้น', 'รอดได้ครั้งเดียว ครั้งต่อไปตายตามปกติ'], tip: 'ให้เพื่อนโหวตคุณจนสุด เพื่อเปิดตัวในจังหวะที่คุ้มที่สุดได้' },
  idiot: { th: 'คนโง่', en: 'IDIOT', team: 'village', hue: '#f08a8a', art: artIdiot,
    abil: ['ทุกรอบโหวต คุณถูกบังคับให้เลือกโหวตใครสักคน งดออกเสียงไม่ได้', 'ในรอบยืนยัน คุณกดได้แค่ “ประหาร” ไว้ชีวิตไม่ได้', 'ตอนโหวตใหม่หลังเสมอ ต้องเลือกจากคนที่เสมอเท่านั้น'], tip: 'ฟังให้ดีก่อนโหวต เพราะคุณไม่มีทางถอย' },
  mayor: { th: 'นายกเทศมนตรี', en: 'MAYOR', team: 'village', hue: '#e0a050', art: artMayor,
    abil: ['คะแนนโหวตของคุณนับเป็น 2 เสียง ทั้งรอบโหวตและรอบยืนยัน', 'ไม่ต้องเปิดตัว จะบอกทุกคนหรือเก็บเป็นความลับก็ได้ ตามที่คุณเห็นสมควร'], tip: 'คุณคือเป้าล่อ ใช้เสียงของคุณให้มีน้ำหนักจริงๆ' },
  toughguy: { th: 'คนถึก', en: 'TOUGH GUY', team: 'village', hue: '#d98a60', art: artToughguy,
    abil: ['ถ้าถูกหมาป่าโจมตีครั้งแรก คุณจะยังไม่ตาย', 'แต่คุณจะตายตอนรุ่งสางของวันถัดไป ใช้เวลานั้นให้คุ้ม'], tip: 'รู้ตัวว่าเหลือเวลาไม่มาก บอกข้อมูลที่รู้ให้ทันก่อนหมดเวลา' },
  spellcaster: { th: 'นักร่ายมนตร์', en: 'SPELLCASTER', team: 'village', hue: '#e07ad9', art: artSpellcaster,
    abil: ['ทุกคืน เลือกใบ้ผู้เล่น 1 คน เขาจะพูดไม่ได้ตลอดวันถัดไป (ทุกคนเห็นป้ายถูกใบ้)', 'ถ้าคนที่ถูกใบ้ถูกกล่าวหาในการโหวต เขาจะไม่มีสิทธิ์แก้ต่าง', 'การห้ามพูดจริงๆ อาศัยความซื่อสัตย์ของคนบนโต๊ะ'], tip: 'ใบ้คนที่ชี้นำเกมเก่งที่สุดในวันนั้น' },
  cursed: { th: 'ผู้ต้องคำสาป', en: 'CURSED', team: 'village', hue: '#9a6ad0', art: artCursed,
    abil: ['คุณเป็นชาวบ้านธรรมดา ผู้หยั่งรู้เห็นว่าไม่ใช่หมาป่า', 'ถ้าหมาป่าเลือกโจมตีคุณ คุณจะไม่ตาย แต่จะกลายเป็นหมาป่าตั้งแต่คืนถัดไป', 'ถ้ามีคนปกป้องหรือช่วยคุณไว้ คำสาปจะไม่ทำงาน'], tip: 'อย่าเพิ่งบอกใครว่าคุณเป็นอะไร ถ้ากลายเป็นหมาป่า คุณต้องเปลี่ยนฝั่งแบบเนียนๆ' },
  cupid: { th: 'กามเทพ', en: 'CUPID', team: 'village', hue: '#ff7aa8', art: artCupid,
    abil: ['คืนแรกคืนเดียว เลือกผู้เล่น 2 คนให้เป็นคู่รัก (เลือกตัวเองได้)', 'ทั้งคู่จะรู้ว่าอีกคนคือใคร ถ้าคนหนึ่งตาย อีกคนตายตาม', 'ถ้าคู่รักอยู่คนละฝ่ายและเหลือกันสองคนสุดท้าย คู่รักชนะ'], tip: 'การจับคู่คนละฝ่ายสร้างเกมที่ไม่มีใครคาดเดาได้' },
  oldhag: { th: 'แม่มดเฒ่า', en: 'OLD HAG', team: 'village', hue: '#6fbf8f', art: artOldhag,
    abil: ['ทุกคืน เลือกผู้เล่น 1 คนให้ถูกขับออกจากหมู่บ้านในวันถัดไป', 'คนที่ถูกขับพูดได้ แต่โหวตไม่ได้ และไม่มีใครโหวตเขาได้ (ทุกคนเห็นว่าใครถูกขับ)', 'ข้ามคืนได้ ถ้าไม่อยากขับใคร'], tip: 'ขับคนที่น่าสงสัยออกจากการโหวตไม่ได้ แต่ขับเพื่อนที่กำลังจะโดนโหวตผิดได้' },
  doppelganger: { th: 'ผู้เลียนแบบ', en: 'DOPPELGANGER', team: 'village', hue: '#6ab0e8', art: artDoppel,
    abil: ['คืนแรกคืนเดียว เลือกผู้เล่น 1 คน', 'เมื่อคนนั้นตาย คุณจะได้บทบาทของเขาทันทีและใช้พลังได้ตั้งแต่คืนถัดไป', 'ถ้าเขาไม่เคยตาย คุณก็เป็นแค่ชาวบ้านธรรมดา'], tip: 'เลือกคนที่มีแนวโน้มจะเป็นตัวสำคัญ แต่ก็อย่าเลือกคนที่ตายไวเกินไป' },
  drunk: { th: 'คนเมา', en: 'DRUNK', team: 'village', hue: '#d9a24a', art: artDrunk,
    abil: ['ตอนเริ่มเกม ไพ่ 1 ใบถูกคว่ำไว้ที่ไม่มีใครเห็น', 'คุณเมาจนไม่มีความสามารถในสองคืนแรก คุณนับเป็นฝ่ายชาวบ้านไปก่อน', 'คืนที่ 3 คุณสร่างเมาและได้บทบาทจากไพ่ใบที่คว่ำไว้ อาจเป็นฝ่ายหมาป่าหรือแวมไพร์ก็ได้'], tip: 'ทำตัวเป็นชาวบ้านไปก่อน เพราะวันหนึ่งคุณอาจต้องเปลี่ยนฝั่ง' },
  ghost: { th: 'ผี', en: 'GHOST', team: 'village', hue: '#bcd4ff', art: artGhost,
    abil: ['คุณตายตั้งแต่เริ่มเกม โหวตไม่ได้ แต่คุณเห็นบทบาททุกคน', 'วันละ 1 ครั้ง ส่งสัญญาณให้ทุกคนเห็น: ชี้ผู้เล่น, ชูสัญลักษณ์ทีม (🐺/🏡/❓) หรือตอบ ใช่/ไม่ใช่/ไม่แน่ใจ', 'ส่งได้รวม 4 ครั้งตลอดเกม'], tip: 'ผีช่วยชาวบ้านได้ แต่ถ้าชี้ชัดเกินไป หมาป่าก็จะใช้สัญญาณนั้นหลอกได้' },
  wolf: { th: 'หมาป่า', en: 'WEREWOLF', team: 'wolf', hue: '#e0553f', art: artWolf,
    abil: ['ทุกคืน ตื่นพร้อมฝั่งหมาป่าแล้วร่วมกันเลือกเหยื่อ', 'กลางวัน ทำตัวเป็นชาวบ้าน โยนความสงสัยให้คนอื่น', 'ฝั่งหมาป่าชนะเมื่อจำนวนหมาป่ามากกว่าหรือเท่ากับคนที่เหลือ'], tip: 'อย่าปกป้องเพื่อนหมาป่าแรงเกินไป คนที่แก้ต่างให้กันมักถูกจับตา' },
  wolfcub: { th: 'ลูกหมาป่า', en: 'WOLF CUB', team: 'wolf', hue: '#e0704f', art: artWolfcub,
    abil: ['ทำหน้าที่เหมือนหมาป่า ตื่นพร้อมฝูงและเลือกเหยื่อ', 'ถ้าคุณตาย ในคืนถัดไปหมาป่าที่เหลือฆ่าได้ 2 คน'], tip: 'การตายของคุณคือของขวัญให้ฝูง ยอมเสี่ยงได้ถ้าคุ้ม' },
  wolfman: { th: 'หมาป่าพราง', en: 'WOLF MAN', team: 'wolf', hue: '#c8503f', art: artWolfman, 
    abil: ['ฝั่งหมาป่า ตื่นพร้อมฝูงและเลือกเหยื่อตามปกติ', 'แต่ผู้หยั่งรู้ที่ตรวจคุณจะเห็นว่า “ไม่ใช่หมาป่า”', 'ผู้หยั่งรู้ลึกลับยังเห็นบทบาทจริงของคุณ'], tip: 'ถ้ามีคนอ้างว่าตรวจคุณแล้วบริสุทธิ์ ใช้มันให้เป็นประโยชน์' },
  minion: { th: 'สมุนหมาป่า', en: 'MINION', team: 'wolf', hue: '#b04a4a', art: artMinion,
    abil: ['คุณรู้ว่าใครเป็นฝ่ายหมาป่า แต่หมาป่าไม่รู้ว่าคุณคือสมุน', 'คุณไม่ตื่นกลางคืน และไม่นับเป็นหมาป่าตอนนับจำนวน', 'ชนะเมื่อฝั่งหมาป่าชนะ ถ้าหมาป่าตายหมด คุณแพ้ด้วย'], tip: 'ใช้ที่ที่หมาป่าไม่รู้ตัวคุณ ช่วยแบบแนบเนียน' },
  vampire: { th: 'แวมไพร์', en: 'VAMPIRE', team: 'vampire', hue: '#c0303a', art: artVampire,
    abil: ['ทุกคืน เลือกกัดผู้เล่น 1 คน คนที่ถูกกัดจะตายเมื่อการโหวตของวันนั้นจบ หรือเมื่อจบวันโดยไม่โหวต', 'รู้ว่าใครเป็นแวมไพร์ด้วยกัน กัดพวกเดียวกันไม่ได้', 'บอดี้การ์ดและยาชุบชีวิตกันการกัดไม่ได้', 'หมาป่ากัดคุณไม่ตาย คุณทนเขี้ยวหมาป่าได้ตลอดเกม (แต่ตายจากการโหวต ยาพิษ ฯลฯ ได้)', 'ชนะเมื่อแวมไพร์มีจำนวนไม่น้อยกว่าคนที่เหลือ'], tip: 'การกัดไม่ได้ตายทันที ใช้ช่วงเวลานั้นเนียนตัวให้ดี' },
  cultleader: { th: 'ผู้นำลัทธิ', en: 'CULT LEADER', team: 'cult', hue: '#b074ff', art: artCult,
    abil: ['ทุกคืน เลือกผู้เล่น 1 คนเพื่อชักชวนเข้าลัทธิ', 'คนที่ถูกชักชวนจะรู้ตัวตอนเช้า และรู้ว่าใครเป็นสมาชิกลัทธิ แต่ยังคงบทบาทและพลังเดิม', 'ฝั่งหมาป่าและแวมไพร์ไม่ยอมเข้าลัทธิ คุณจะรู้ว่าล้มเหลว', 'ชนะเมื่อทุกคนที่ยังมีชีวิตเป็นสมาชิกลัทธิ'], tip: 'ชักชวนคนที่มีพลัง แล้วค่อยๆ ควบคุมโต๊ะ' },
  tanner: { th: 'ช่างฟอกหนัง', en: 'TANNER', team: 'tanner', hue: '#c08a50', art: artTanner,
    abil: ['คุณไม่อยู่ฝ่ายไหน ต้องการให้ตัวเองถูกโหวตประหารเท่านั้น', 'ถ้าคุณถูกประหารจากการโหวต คุณชนะคนเดียวและเกมจบทันที'], tip: 'ทำตัวน่าสงสัยพอดี แต่ไม่ให้เนียนจนเกินไป' }
};
var GROUPS = [['ฝ่ายชาวบ้าน', ['villager', 'seer', 'mystic', 'apprentice', 'bodyguard', 'witch', 'hunter', 'mason', 'lycan', 'diseased', 'prince', 'idiot', 'mayor', 'toughguy', 'spellcaster', 'cursed', 'cupid', 'oldhag', 'doppelganger', 'drunk', 'ghost']], ['ฝ่ายหมาป่า', ['wolf', 'wolfcub', 'wolfman', 'minion']], ['ฝ่ายแวมไพร์', ['vampire']], ['ฝ่ายลัทธิ', ['cultleader']], ['ฝ่ายอิสระ', ['tanner']]];
var ORDER = []; GROUPS.forEach(function (g) { ORDER = ORDER.concat(g[1]); });
var TEAMTH = { village: 'ฝ่ายชาวบ้าน', wolf: 'ฝ่ายหมาป่า', vampire: 'ฝ่ายแวมไพร์', cult: 'ฝ่ายลัทธิ', tanner: 'ฝ่ายอิสระ' };
var WINTH = { village: 'ชาวบ้านชนะ', wolf: 'ฝ่ายหมาป่าชนะ', tanner: 'ช่างฟอกหนังชนะ', lovers: 'คู่รักชนะ', vampire: 'ฝ่ายแวมไพร์ชนะ', cult: 'ฝ่ายลัทธิชนะ' };
var PHASE = { lobby: 'ห้องรอ', deal: 'แจกการ์ด', night: 'กลางคืน', day: 'กลางวัน', vote: 'โหวต', defense: 'แก้ต่าง', confirm: 'ยืนยัน', dusk: 'ย่ำค่ำ', ended: 'จบเกม' };
var PACK = ['wolf', 'wolfcub', 'wolfman'];
var MAXC = { wolf: 12, mason: 3, vampire: 3 };

/* ---------- state ---------- */
var V = null, PL = {}, RL = {}, SEC = null;
var creds = null, code = '', es = null, offset = 0, conn = 'idle', landMsg = '';
var POWER = { villager: 1, seer: 7, mystic: 9, apprentice: 4, bodyguard: 3, witch: 4, hunter: 3, mason: 2, lycan: -1, diseased: 3, prince: 3, idiot: 1, mayor: 2, toughguy: 3, spellcaster: 3,
  cursed: -2, cupid: 0, oldhag: 3, doppelganger: 1, drunk: 1, ghost: 2, wolf: -6, wolfcub: -8, wolfman: -7, minion: -3, vampire: -9, cultleader: -7, tanner: -2 };
var TABS = [['village', '🏡', 'ชาวบ้าน'], ['wolf', '🐺', 'หมาป่า'], ['vampire', '🩸', 'แวมไพร์'], ['cult', '🔮', 'ลัทธิ'], ['free', '⭐', 'อิสระ']];
var nightOpen = false, nightTimer = null, ghostShow = false, ghostTimer = null, prevAnn = null, annTimer = null, endAnim = false;
var lobbyTab = 'village', evSeen = -1, evAnimated = -1, fxUntil = 0, prevPhase = null, fxOn = true;
try { fxOn = localStorage.getItem('ww:fx') !== '0'; } catch (e) { /* storage blocked */ }
function fmtP(n) { return n > 0 ? '+' + n : n < 0 ? '−' + Math.abs(n) : '0'; }
function pw(r) { var n = POWER[r] || 0; return '<span class="pw ' + (n > 0 ? 'pos' : n < 0 ? 'neg' : 'zero') + '" title="ค่าพลัง (เห็นเฉพาะ Moderator)">' + fmtP(n) + '</span>'; }
function roleCount(r) { return r === 'villager' ? Math.max(0, villN()) : cnt(r); }
function groupStat(gi) { var c = 0, p = 0; GROUPS[gi][1].forEach(function (r) { var k = roleCount(r); c += k; p += k * (POWER[r] || 0); }); return { c: c, p: p }; }
function balancePanel() {
  var tot = 0, parts = TABS.map(function (t, gi) { var g = groupStat(gi); tot += g.p; return g; });
  var lvl = Math.abs(tot) <= 3 ? 'ok' : Math.abs(tot) <= 8 ? 'mid' : 'bad';
  var h = '<section class="panel bal ' + lvl + '"><div class="balh"><b>ค่าพลังรวมทั้งโต๊ะ</b><span class="pw big ' + (tot > 0 ? 'pos' : tot < 0 ? 'neg' : 'zero') + '">' + fmtP(tot) + '</span></div>' +
    '<p class="dim">ยิ่งใกล้ 0 ยิ่งสมดุล (ชาวบ้านเป็นบวก ฝั่งตรงข้ามเป็นลบ) เป็นแค่แนวทาง ไม่บังคับ ผู้เล่นไม่เห็นตัวเลขนี้</p>';
  h += '<div class="tabs" role="tablist">' + TABS.map(function (t, gi) {
    return '<button class="tab' + (lobbyTab === t[0] ? ' on' : '') + '" role="tab" data-a="tab" data-id="' + t[0] + '"><span>' + t[1] + '</span><b>' + t[2] + '</b><small>' + parts[gi].c + ' ใบ · ' + fmtP(parts[gi].p) + '</small></button>';
  }).join('') + '</div></section>';
  return h;
}
var showCard = false, cardTimer = null, busy = false, toastMsg = '', sheet = null;
var confirmLeave = false, sel = null, selList = [], saveSel = null, confirmReset = false, confirmForce = false, rosterOpen = false, ballotOpen = false, lastKey = '', lastPhaseKey = '';
var nameDraft = lsGet('ww:name') || '', codeDraft = '';

function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
function lsDel(k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } }

/* ---------- helpers ---------- */
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function $(id) { return document.getElementById(id); }
function pname(id) { return (PL[id] && PL[id].name) || 'ผู้เล่น'; }
function hue(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 360; return h; }
function av(id) { return '<span class="av" style="background:hsl(' + hue(id) + ' 45% 36%)">' + esc(Array.from(pname(id))[0] || '?') + '</span>'; }
function enName(r) { return ROLES[r].en.toLowerCase().replace(/(^| )([a-z])/g, function (m, s, c) { return s + c.toUpperCase(); }); }
function rn(r) { return enName(r) + ' (' + ROLES[r].th + ')'; }
function chip(r) { return '<span class="chip" style="--c:' + ROLES[r].hue + '">' + rn(r) + '</span>'; }
function moonSvg(s) { var id = 'mn' + (++_u); return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 100 100" aria-hidden="true"><defs><mask id="' + id + '"><rect width="100" height="100" fill="#fff"/><circle cx="68" cy="40" r="32" fill="#000"/></mask></defs><circle cx="50" cy="50" r="38" fill="#e6b84f" mask="url(#' + id + ')"/></svg>'; }
function panel(t, b) { return '<section class="panel"><h2>' + t + '</h2><p class="dim">' + b + '</p></section>'; }
function isDead(id) { return V.dead.indexOf(id) > -1; }
function order() { return V.order.length ? V.order : V.people.filter(function (p) { return !p.mod; }).map(function (p) { return p.id; }); }
function alive() { return order().filter(function (id) { return !isDead(id); }); }
function cnt(r) { return (V.cfg && V.cfg.counts && V.cfg.counts[r]) || 0; }
function nPlayers() { return V.phase === 'lobby' ? V.people.filter(function (p) { return !p.mod; }).length : V.order.length; }
function villN() { var s = 0; ORDER.forEach(function (r) { if (r !== 'villager') s += cnt(r); }); return nPlayers() + (cnt('drunk') ? 1 : 0) - s; }
function roleOf(id) { return RL[id] && RL[id].role; }
function myRoleKey() { return V.myRole && V.myRole.role; }
function toast(m) { toastMsg = m; render(); setTimeout(function () { if (toastMsg === m) { toastMsg = ''; render(); } }, 4500); }
function roomLink() { return location.origin + location.pathname + '#' + (V ? V.code : code); }
function isMuted(id) { return (V.muted || []).indexOf(id) > -1; }

var rq = 0;
function render() {
  if (rq) return;
  rq = setTimeout(function () {
    rq = 0;
    var a = document.activeElement;
    if (a && (a.id === 'nameInput' || a.id === 'codeInput')) return;
    draw();
  }, 30);
}

/* ---------- network ---------- */
async function post(path, body) {
  var r = await fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  var j = {};
  try { j = await r.json(); } catch (e) { /* empty body */ }
  if (!r.ok) throw new Error(j.error || 'เกิดข้อผิดพลาด ลองอีกครั้ง');
  return j;
}
async function act(type, data) {
  if (busy || !creds) return;
  busy = true; render();
  try { await post('/api/act', Object.assign({ code: code, token: creds.token, type: type }, data || {})); }
  catch (e) { toast(e.message); }
  busy = false; render();
}
function enter(c, cr) {
  code = c; creds = cr;
  lsSet('ww:' + c, JSON.stringify(cr));
  try { history.replaceState(null, '', location.pathname + '#' + c); } catch (e) { /* ignore */ }
  connect();
}
function leaveRoom(msg) {
  if (es) { es.close(); es = null; }
  if (code) lsDel('ww:' + code);
  V = null; creds = null; code = ''; conn = 'idle'; landMsg = msg || '';
  try { history.replaceState(null, '', location.pathname); } catch (e) { /* ignore */ }
  render();
}
function connect() {
  if (es) es.close();
  conn = 'connecting';
  es = new EventSource('/api/events?code=' + encodeURIComponent(code) + '&token=' + encodeURIComponent(creds.token));
  es.onmessage = function (e) { var was = V && V.recalled; V = JSON.parse(e.data); try { if (V.recalled && !was && (V.expelled || []).indexOf(V.me.id) > -1 && navigator.vibrate) navigator.vibrate([200, 100, 200]); } catch (x) { /* unsupported */ } offset = V.now - Date.now(); conn = 'open'; render(); };
  es.addEventListener('kicked', function () { leaveRoom('คุณถูกเชิญออกจากห้อง'); });
  es.addEventListener('left', function () { leaveRoom(''); });
  es.onerror = function () {
    if (es && es.readyState === 2) leaveRoom('ไม่พบห้องนี้แล้ว อาจหมดอายุหรือถูกลบ');
    else { conn = 'lost'; render(); }
  };
}
async function createRoom() {
  var ne = $('nameInput'), n = (ne ? ne.value : nameDraft).trim();
  if (!n) { toast('ใส่ชื่อก่อนนะ'); return; }
  lsSet('ww:name', n);
  busy = true; render();
  try { var j = await post('/api/create', { name: n }); landMsg = ''; busy = false; enter(j.code, { pid: j.pid, token: j.token }); }
  catch (e) { busy = false; toast(e.message); }
}
async function joinRoom() {
  var ne = $('nameInput'), ce = $('codeInput');
  var n = (ne ? ne.value : nameDraft).trim(), c = ((ce ? ce.value : codeDraft) || urlCode()).trim().toUpperCase();
  if (!n) { toast('ใส่ชื่อก่อนนะ'); return; }
  if (c.length !== 4) { toast('รหัสห้องมี 4 ตัวอักษร'); return; }
  lsSet('ww:name', n);
  busy = true; render();
  try { var j = await post('/api/join', { code: c, name: n }); landMsg = ''; busy = false; enter(j.code, { pid: j.pid, token: j.token }); }
  catch (e) { busy = false; toast(e.message); }
}

/* ---------- shared views ---------- */
function topbar() {
  var r = V && V.round > 0 && V.phase !== 'ended' && V.phase !== 'lobby' ? ' · รอบ ' + V.round : '';
  var right = V ? (PHASE[V.phase] || '…') + r + ' · ห้อง ' + V.code + (V.me.isMod ? ' · Moderator' : '') : '';
  return '<header class="top"><div class="brand">' + moonSvg(26) + '<span>Werewolf</span></div>' + (right ? '<div class="pill">' + esc(right) + '</div>' : '') + '</header>';
}
function matesLabel(role, team) { return team === 'cult' ? 'สมาชิกลัทธิคนอื่น' : role === 'vampire' ? 'แวมไพร์พวกเดียวกัน' : role === 'apprentice' ? 'อาจารย์ของคุณ (เขาไม่รู้ว่าคุณคือศิษย์)' : PACK.indexOf(role) > -1 ? 'เพื่อนฝั่งหมาป่าของคุณ' : role === 'minion' ? 'ฝ่ายหมาป่าที่คุณรู้จัก' : 'สมาชิกสมาคมคนอื่น'; }
function roleCard(id, o) {
  o = o || {}; var R = ROLES[id];
  return '<article class="rc"><div class="art">' + R.art() + '</div><div class="rb"><div class="rt"><h3>' + enName(id) + '</h3><span class="tm ' + (o.team || R.team) + '">' + TEAMTH[o.team || R.team] + '</span></div><div class="en">(' + R.th + ')</div><ul>' + R.abil.map(function (a) { return '<li>' + a + '</li>'; }).join('') + '</ul>' +
    (o.mates && o.mates.length ? '<div class="mates"><b>' + matesLabel(id, o.team) + '</b>' + o.mates.map(function (m) { return '<span class="mt">' + esc(pname(m)) + '</span>'; }).join('') + '</div>' : '') +
    (o.was ? '<p class="dim">' + ({ apprentice: 'คุณเคยเป็นศิษย์ผู้หยั่งรู้ ตอนนี้ได้รับพลังเต็มแล้ว', doppelganger: 'คุณได้บทบาทนี้จากการเลียนแบบ', cursed: 'คุณถูกคำสาปจนกลายเป็นหมาป่า', drunk: 'คุณสร่างเมาแล้ว' }[o.was] || '') + '</p>' : '') +
    '<p class="tip">' + R.tip + '</p></div></article>';
}
function badges(id) {
  var s = '';
  if (V.me.isMod && roleOf(id) === 'mayor') s += '<span class="chip" style="--c:#e0a050">นายก ×2</span>';
  if ((V.expelled || []).indexOf(id) > -1) s += '<span class="chip" style="--c:#6fbf8f">ถูกขับออก</span>';
  if (V.me.isMod && SEC && (SEC.lovers || []).indexOf(id) > -1) s += '<span class="chip" style="--c:#ff7aa8">คู่รัก</span>';
  if (isMuted(id)) s += '<span class="chip" style="--c:#e07ad9">ถูกใบ้</span>';
  return s;
}
function board(showRoles) {
  return '<div class="pgrid">' + order().map(function (id) {
    var d = isDead(id), r = (showRoles && roleOf(id)) || V.revealed[id];
    return '<div class="pc' + (d ? ' dead' : '') + '">' + av(id) + '<span class="pn">' + esc(pname(id)) + '</span>' + badges(id) + (r ? chip(r) : (d ? '<span class="chip">ตาย</span>' : '')) + '</div>';
  }).join('') + '</div>';
}
function newsPanel() {
  var n = V.news.slice(-8).reverse();
  if (!n.length) return '';
  return '<section class="panel"><h2>ข่าวหมู่บ้าน</h2><ol class="news">' + n.map(function (x) { return '<li><small>รอบ ' + x.r + '</small>' + esc(x.t) + '</li>'; }).join('') + '</ol></section>';
}
function noticePanel() {
  var n = V.myNotices || [];
  if (!n.length) return '';
  return '<section class="panel secret"><h2>บันทึกส่วนตัว (เห็นแค่คุณ)</h2><ol class="news">' + n.slice().reverse().map(function (x) { return '<li><small>รอบ ' + x.r + '</small>' + esc(x.t) + '</li>'; }).join('') + '</ol></section>';
}
function tallyPanel() {
  var lt = V.lastTally;
  if (!lt || V.phase === 'vote' && !(lt.attempt === 1 && V.vote && V.vote.attempt === 2)) return '';
  var ids = Object.keys(lt.t).sort(function (a, b) { return lt.t[b] - lt.t[a]; });
  return '<section class="panel"><h2>ผลนับคะแนนล่าสุด' + (lt.attempt === 2 ? ' (โหวตใหม่)' : '') + '</h2><div class="stack">' + (ids.length ? ids.map(function (id) { return '<div class="pc">' + av(id) + '<span class="pn">' + esc(pname(id)) + '</span><span class="chip">' + lt.t[id] + ' คะแนน</span></div>'; }).join('') : '<p class="dim">ไม่มีใครถูกโหวต</p>') + '</div>' + (lt.skip ? '<p class="dim">งดออกเสียง ' + lt.skip + ' คน</p>' : '') + '</section>';
}
function guidePanel() {
  if (sheet !== 'guide') return '';
  var rs = ORDER.filter(function (r) { return r === 'villager' ? villN() > 0 : cnt(r) > 0; });
  return '<section class="stack" id="guide"><h2>บทบาทในเกมนี้</h2>' + rs.map(function (r) { return (V.me.isMod && V.phase === 'lobby' ? '<p class="pwline">ค่าพลัง ' + pw(r) + ' <small>(เห็นเฉพาะ Moderator)</small></p>' : '') + roleCard(r); }).join('') + '</section>';
}
function timerHtml() { return V.timerEnd > 0 ? '<div class="timer" id="timer" data-end="' + V.timerEnd + '"></div>' : ''; }
function cardSection() {
  if (!V.myRole) return '<div class="panel center dim">กำลังรอการ์ดจากModerator…</div>';
  if (!showCard) return '<button class="cardback" data-a="flip">' + moonSvg(88) + '<span>แตะเพื่อเปิดดูการ์ดของคุณ</span><small>ระวังคนข้างๆ แอบมอง</small></button>';
  return '<div class="stack">' + roleCard(V.myRole.role, { mates: V.myRole.mates, was: V.myRole.was, team: V.myRole.team }) + '<button class="btn ghost" data-a="flip">ซ่อนการ์ด (ซ่อนเองใน ' + (V.phase === 'deal' ? 15 : 8) + ' วินาที)</button></div>';
}
function meChip() {
  if (!V.myRole) return '';
  return isDead(V.me.id) ? '<div class="me"><span class="chip">ตายแล้ว</span></div>' : '';
}
function myCard() { return '<section class="panel">' + meChip() + (V.myLover ? '<p class="dim">💘 คู่รักของคุณคือ ' + esc(pname(V.myLover)) + (isDead(V.myLover) ? ' (ตายแล้ว)' : '') + '</p>' : '') + (V.myCopy ? '<p class="dim">คุณเลียนแบบ ' + esc(pname(V.myCopy)) + '</p>' : '') + (showCard ? cardSection() : '<button class="btn ghost" data-a="flip">🔒 ดูบทบาทของฉัน</button>') + '</section>'; }
function roomBox() {
  return '<section class="panel center"><p class="dim">รหัสห้อง</p><div class="code">' + esc(V.code) + '</div><code class="link">' + esc(roomLink()) + '</code><button class="btn ghost" data-a="copy">คัดลอกลิงก์ชวนเพื่อน</button></section>';
}
function peopleList(modControls) {
  return '<div class="stack">' + V.people.map(function (p) {
    var me = p.id === V.me.id;
    var h = '<div class="pc' + (p.online ? '' : ' off') + '">' + av(p.id) + '<span class="pn">' + esc(p.name) + (me ? ' (คุณ)' : '') + '</span>' + (p.mod ? '<span class="chip" style="--c:var(--gold)">Moderator</span>' : '') + (p.online ? '' : '<span class="chip">ออฟไลน์</span>');
    if (modControls && !me) h += '<button class="chip" data-a="transfer" data-id="' + p.id + '">ให้เป็นModerator</button><button class="chip" data-a="kick" data-id="' + p.id + '">เชิญออก</button>';
    return h + '</div>';
  }).join('') + '</div>';
}
function pickList(ids, o) {
  o = o || {};
  return '<div class="stack">' + ids.map(function (id) {
    var on = o.multi ? selList.indexOf(id) > -1 : sel === id, d = o.dis && o.dis(id), tg = o.tag && o.tag(id);
    return '<button class="pick' + (on ? ' on' : '') + '" data-a="' + (o.multi ? 'msel' : 'sel') + '" data-id="' + id + '"' + (d ? ' disabled' : '') + '>' + av(id) + '<span class="pn">' + esc(pname(id)) + '</span>' + (d ? '<span class="chip">' + d + '</span>' : '') + (tg ? '<span class="chip" style="--c:var(--gold)">' + tg + '</span>' : '') + (o.role && roleOf(id) ? chip(roleOf(id)) : '') + '</button>';
  }).join('') + '</div>';
}
function goBtn(label, a, ok, cls) { return '<button class="btn' + (cls ? ' ' + cls : ' pin') + '" data-a="' + a + '"' + (ok ? '' : ' disabled') + '>' + label + '</button>'; }
var ENDT = {
  village: { icon: '☀️', sub: 'หมู่บ้านปลอดภัยแล้ว' }, wolf: { icon: '🐺', sub: 'ค่ำคืนนี้เป็นของฝูงหมาป่า' }, vampire: { icon: '🩸', sub: 'แวมไพร์ครองหมู่บ้าน' },
  cult: { icon: '🔮', sub: 'ทุกคนเป็นสมาชิกลัทธิ' }, lovers: { icon: '💞', sub: 'ความรักชนะทุกสิ่ง' }, tanner: { icon: '👞', sub: 'ตายอย่างที่ตั้งใจไว้' }
};
function endWait() {
  var last = (V.news || []).slice(-1)[0], sec = Math.ceil((V.announceIn || 0) / 1000);
  if (!annTimer) annTimer = setTimeout(function () { annTimer = null; if (V && V.phase === 'ended' && V.announced === false) act('announce'); }, (V.announceIn || 0) + 300);
  return '<section class="panel center endwait"><div class="moonpulse">' + moonSvg(72) + '</div><h2>เกมจบแล้ว...</h2>' + (last ? '<p class="lead">' + esc(last.t) + '</p>' : '') +
    (V.me.isMod ? '<p class="dim">พร้อมเมื่อไหร่กดประกาศผล (ถ้าไม่กด ระบบประกาศเองใน ' + sec + ' วินาที)</p><button class="btn" data-a="announce">📣 ประกาศผล</button>' : '<p class="dim">รอ Moderator ประกาศผล…</p>') + '</section>';
}
function highlights() {
  var l = V.recap || [], pats = ['ตรอมใจ', 'กลายเป็น', 'ยิงพา', 'ถูก Mason', 'ถูกแวมไพร์กัด', 'ถูกประหาร', 'เสียชีวิต'], out = [];
  pats.forEach(function (p) {
    if (out.length >= 3) return;
    var hit = l.filter(function (x) { return x.t.indexOf(p) > -1 && out.indexOf(x) < 0; })[0];
    if (hit) out.push(hit);
  });
  if (!out.length) return '';
  return '<section class="panel"><h2>จุดพลิกเกม</h2><ul class="evl hl">' + out.map(function (x) { return '<li><span>⚡</span><b>รอบ ' + x.r + ': ' + esc(x.t) + '</b></li>'; }).join('') + '</ul></section>';
}
function endPanel() {
  if (V.announced === false) return endWait();
  var w = V.winner, ws = V.winners || [], T = ENDT[w] || ENDT.village;
  var anim = !endAnim; endAnim = true;
  var base = Math.max(0, fxUntil - Date.now()) / 1000;
  var h = '<section class="panel center winbanner ' + w + (anim ? ' pop' : '') + '" style="' + (anim ? 'animation-delay:' + base.toFixed(2) + 's' : '') + '"><div class="wbi">' + T.icon + '</div><h1>' + (WINTH[w] || 'จบเกม') + '</h1><p class="lead">' + T.sub + '</p><p class="dim">รอบทั้งหมด ' + V.round + ' คืน · โหวตไม่ผ่าน ' + V.stats.failedVotes + ' ครั้ง (จากโหวต ' + V.stats.votes + ' ครั้ง)</p></section>';
  if (V.myRole) { var won = ws.indexOf(V.me.id) > -1; h += '<section class="panel center mine ' + (won ? 'win' : 'lose') + '"><b>' + (won ? '🎉 ทีมคุณชนะ!' : 'ทีมคุณแพ้ครั้งนี้') + '</b></section>'; }
  h += '<section class="panel"><h2>เปิดไพ่ทั้งโต๊ะ</h2><div class="flips">' + order().map(function (id, i) {
    var win = ws.indexOf(id) > -1, st = anim ? ' style="animation-delay:' + (base + 0.6 + i * 0.4).toFixed(2) + 's"' : '';
    return '<div class="fc ' + (win ? 'win' : 'lose') + (isDead(id) ? ' dead' : '') + (anim ? ' flip' : '') + '"' + st + '><div class="fh">' + av(id) + '<span class="pn">' + esc(pname(id)) + '</span>' + (win ? '<span class="crown">👑</span>' : '') + '</div>' + (V.revealed[id] ? chip(V.revealed[id]) : '') + '</div>';
  }).join('') + '</div></section>';
  return h + highlights() + recapPanel();
}
function endScene(w) {
  var i, o = '';
  if (w === 'village') { o += '<div class="ef-sun"></div>'; for (i = 0; i < 22; i++) o += '<i class="cf" style="--x:' + (4 + i * 4.3) + '%;--d:' + ((i % 7) * 0.25).toFixed(2) + 's;--c:' + ['#ffd24a', '#ff7a59', '#6fd08c', '#6ab0ff', '#ff8fd0'][i % 5] + '"></i>'; }
  else if (w === 'wolf') o += '<div class="ef-rmoon"></div><svg class="ef-claw" viewBox="0 0 200 200"><path d="M40 20 L120 190"/><path d="M80 10 L160 180"/><path d="M120 5 L195 170"/></svg>';
  else if (w === 'vampire') for (i = 0; i < 7; i++) o += '<svg class="bat" viewBox="0 0 60 30" style="--y:' + (8 + i * 11) + '%;--d:' + (i * 0.35).toFixed(2) + 's"><path d="M30 8 Q22 0 8 4 Q14 10 10 20 Q20 14 26 26 L30 18 L34 26 Q40 14 50 20 Q46 10 52 4 Q38 0 30 8Z"/></svg>';
  else if (w === 'cult') o += '<svg class="ef-eye" viewBox="0 0 200 120"><path d="M10 60 Q100 -20 190 60 Q100 140 10 60Z"/><circle cx="100" cy="60" r="26"/><circle cx="100" cy="60" r="10"/></svg>';
  else if (w === 'lovers') for (i = 0; i < 16; i++) o += '<i class="ht" style="--x:' + (6 + i * 5.8) + '%;--d:' + ((i % 6) * 0.3).toFixed(2) + 's">' + (i % 3 ? '💗' : '💖') + '</i>';
  else if (w === 'tanner') o += '<div class="ef-sign"><i></i><b>ช่างฟอกหนัง</b></div>';
  return o;
}
function playEndFx(w) {
  if (!fxOn) return;
  try { if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return; } catch (e) { /* ignore */ }
  var old = $('endfx'); if (old) old.remove();
  var d = document.createElement('div');
  d.id = 'endfx'; d.className = 'endfx';
  d.innerHTML = '<div class="ef-wait">ผลการตัดสินกำลังจะมาแล้ว…</div><div class="ef-count"><span>3</span><span>2</span><span>1</span></div><div class="ef-scene w-' + w + '">' + endScene(w) + '</div><div class="ef-flash"></div><div class="ef-title"><small>ผู้ชนะคือ</small><h1>' + esc(WINTH[w] || 'จบเกม') + '</h1></div>';
  d.onclick = function () { d.remove(); };
  document.body.appendChild(d);
  fxUntil = Date.now() + 6300;
  try { navigator.vibrate && navigator.vibrate([90, 70, 90, 70, 90, 120, 420]); } catch (e) { /* unsupported */ }
  setTimeout(function () { if (d.parentNode) d.remove(); }, 6300);
}

/* ---------- player views ---------- */
function lobbyPlayer() {
  var mod = V.people.filter(function (p) { return p.mod; })[0];
  var rs = ORDER.filter(function (r) { return r !== 'villager' && cnt(r) > 0; });
  return roomBox() + '<section class="panel"><h2>คนในห้อง ' + V.people.length + ' คน</h2><p class="dim">Moderatorตอนนี้คือ ' + esc(mod ? mod.name : '-') + ' ถ้าอยากเปลี่ยนคน ให้ตกลงกันแล้วให้Moderatorโอนหน้าที่ให้ในห้องนี้</p>' + peopleList(false) + '</section>' +
    '<section class="panel"><h2>บทบาทที่จะมีในเกม</h2><p class="dim">' + (rs.length ? rs.map(function (r) { return rn(r) + (cnt(r) > 1 ? ' ×' + cnt(r) : ''); }).join(' · ') : 'Moderatorยังไม่ได้เลือก') + '</p><button class="btn ghost" data-a="guide">' + (sheet === 'guide' ? 'ซ่อนคู่มือบทบาท' : 'ดูคู่มือบทบาท') + '</button></section>' + guidePanel();
}
function ballotView() {
  var q = V.vote, cur = q.myBallot, idiot = myRoleKey() === 'idiot';
  if ((V.expelled || []).indexOf(V.me.id) > -1) return '<section class="panel center"><h2>คุณถูกขับออกจากหมู่บ้านวันนี้</h2><p class="dim">โหวตไม่ได้ในวันนี้ ดูเพื่อนๆ ตัดสินกัน</p></section>';
  var list = (q.cands || alive()).filter(function (id) { return id !== V.me.id && !isDead(id) && (V.expelled || []).indexOf(id) < 0; });
  return '<section class="panel"><h2>โหวต' + (q.attempt === 2 ? 'ใหม่ (เลือกจากคนที่เสมอ)' : 'ประหาร') + '</h2><p class="dim">โหวตเป็นความลับ แตะชื่อคนที่คุณสงสัย เปลี่ยนใจได้จนกว่าModeratorจะปิดโหวต' + (myRoleKey() === 'mayor' ? ' คะแนนของคุณนับ 2 เสียง' : '') + (idiot ? ' คุณคือคนโง่ ต้องเลือกโหวตให้ใครสักคน' : '') + '</p><div class="stack">' +
    list.map(function (id) { return '<button class="pick' + (cur === id ? ' on' : '') + '" data-a="vote" data-id="' + id + '">' + av(id) + '<span class="pn">' + esc(pname(id)) + '</span>' + badges(id) + (cur === id ? '<span class="chip">เลือกแล้ว</span>' : '') + '</button>'; }).join('') +
    (idiot ? '' : '<button class="pick' + (cur === 'skip' ? ' on' : '') + '" data-a="vote" data-id="skip">งดออกเสียง</button>') + '</div><p class="dim">โหวตแล้ว ' + q.cast + '/' + q.voters + ' คน</p></section>';
}
function defenseView() {
  var q = V.vote, me = V.me.id, names = q.defenders.map(pname).join(' และ ');
  var iDef = q.defenders.indexOf(me) > -1;
  return '<section class="panel center"><h2>' + (iDef ? 'ถึงตาคุณแก้ต่าง' : 'ช่วงแก้ต่าง') + '</h2><p class="lead">' + esc(names) + '</p>' + timerHtml() + '<p class="dim">' + (q.defFor === 'tie' ? 'คะแนนเสมอ ทั้งสองคนแก้ต่างก่อนโหวตใหม่อีกรอบ' : 'ผู้ถูกกล่าวหาพูดแก้ต่างให้ตัวเอง จากนั้นจะมีการยืนยันแบบลับ') + '</p></section>';
}
function confirmView() {
  var q = V.vote, me = V.me.id, c = q.conf;
  var counts = '<p class="lead">ประหาร ' + c.kill + ' · ไว้ชีวิต ' + c.spare + '</p><p class="dim">กดแล้ว ' + c.pressed + '/' + c.eligible + ' คน</p>';
  if (q.accused === me) return '<section class="panel center"><h2>คุณกำลังถูกตัดสิน</h2><p class="dim">เพื่อนๆ กำลังยืนยันผลโหวตแบบลับ รอลุ้นผล</p>' + counts + '</section>';
  if (isDead(me) || (V.expelled || []).indexOf(me) > -1) return '<section class="panel center"><h2>ช่วงยืนยัน</h2>' + counts + '</section>';
  var cur = q.myConfirm, idiot = myRoleKey() === 'idiot';
  return '<section class="panel"><h2>ยืนยันผล: ' + esc(pname(q.accused)) + '</h2>' +
    '<p class="dim">ทุกคนที่ยังมีชีวิต (ยกเว้นผู้ถูกกล่าวหา) กดปุ่มด้านล่างเหมือนกันหมด เพื่อไม่ให้ใครรู้ว่าใครโหวตใคร แต่ผลจริงนับเฉพาะคนที่โหวตคนนี้ในรอบก่อน ถ้าเสียง “ประหาร” ของพวกเขาเกินครึ่ง จะถูกประหาร ถ้าเสมอจะรอด คนที่โหวตจริงแล้วไม่กดจะถือว่ายืนยันตามเดิม' + (myRoleKey() === 'mayor' ? ' เสียงนายกนับ 2' : '') + (idiot ? ' คุณคือคนโง่ กดได้แค่ประหาร' : '') + '</p>' +
    '<div class="row"><button class="btn bad' + (cur === 'kill' ? ' on' : '') + '" data-a="confirmvote" data-id="kill">ประหาร' + (cur === 'kill' ? ' ✓' : '') + '</button>' + (idiot ? '' : '<button class="btn ghost' + (cur === 'spare' ? ' on' : '') + '" data-a="confirmvote" data-id="spare">ไว้ชีวิต' + (cur === 'spare' ? ' ✓' : '') + '</button>') + '</div>' + counts + '</section>';
}
function sleepPanel(dead) {
  return '<section class="panel center"><div class="moonpulse">' + moonSvg(96) + '</div><h2>' + (dead ? 'คุณตายแล้ว' : 'หลับตาลง') + '</h2><p class="dim">' + (dead ? 'ดูเงียบๆ ห้ามส่งสัญญาณใดๆ' : 'คืนนี้บทบาทของคุณไม่มีหน้าที่ รอรุ่งสาง อย่าแสดงท่าทีให้ใครจับได้') + '</p></section>' + noticePanel() + myCard();
}
function nightCover() {
  return '<section class="panel center cover"><div class="moonpulse">' + moonSvg(80) + '</div><h2>ถึงตาคุณแล้ว</h2><p class="dim">แตะเพื่อเปิดหน้าจอ ระวังคนข้างๆ แอบมอง</p><button class="btn" data-a="nightopen">แตะเพื่อเปิด</button></section>';
}
function armNight() { clearTimeout(nightTimer); nightTimer = setTimeout(function () { nightOpen = false; render(); }, 20000); }
function playerNight() {
  var mn = V.myNight, me = V.me.id, h = '<section class="panel">', others = alive().filter(function (i) { return i !== me; });
  if (mn.kind === 'wolf') {
    var by = {};
    Object.keys(mn.picks || {}).forEach(function (pid) { (mn.picks[pid] || []).forEach(function (t) { (by[t] = by[t] || []).push(pid === me ? 'คุณเลือก' : pname(pid) + ' เลือก'); }); });
    h += '<h2>ตื่นเถอะ ฝูงหมาป่า</h2>';
    if (mn.blocked) h += '<p class="lead">คืนนี้ถูกคำสาปโรคระบาด</p><p class="dim">ผู้ติดเชื้อที่ตายไปทำให้ฝูงโจมตีไม่ได้คืนนี้ นอนรอรุ่งสาง</p>';
    else if (mn.locked) h += '<p class="lead">ล็อกเป้าหมายแล้ว รอรุ่งสาง</p>';
    else {
      h += '<p class="dim">เลือกเหยื่อ ' + mn.need + ' คน เพื่อนในฝูงเห็นสิ่งที่คุณเลือก แก้ได้จนกว่าทุกคนยืนยัน ถ้าเลือกไม่ตรงกัน ระบบสุ่มจากคนที่ได้เสียงมากสุด</p>' +
        pickList(mn.pool, { multi: true, tag: function (i) { return by[i] ? by[i].join(', ') : ''; } }) +
        (mn.done ? '<p class="dim">รอเพื่อนในฝูงยืนยัน…</p>' : '') + goBtn(mn.done ? 'เปลี่ยนเป้าหมาย' : 'ยืนยัน (' + selList.length + '/' + mn.need + ')', 'wolfgo', selList.length === mn.need);
    }
  } else if (mn.kind === 'seer' || mn.kind === 'mystic') {
    h += '<h2>ตื่นเถอะ ' + rn(mn.kind) + '</h2>';
    if (mn.done && mn.result) {
      h += '<p class="lead">' + esc(pname(mn.result.target)) + '</p>';
      if (mn.kind === 'seer') h += '<div class="result ' + (mn.result.wolf ? 'w' : 'v') + '">' + (mn.result.wolf ? 'เป็นหมาป่า' : 'ไม่ใช่หมาป่า') + '</div>';
      else h += '<div class="result ' + (ROLES[mn.result.role].team === 'wolf' ? 'w' : 'v') + '">' + rn(mn.result.role) + '</div>';
      h += '<p class="dim">จำผลนี้ให้ดี เพราะจะหายไปตอนเช้า ระบบไม่เก็บให้ แล้วรอรุ่งสาง</p>';
    } else h += '<p class="dim">เลือกคนที่อยากตรวจ ตรวจได้คืนละคน</p>' + pickList(others) + goBtn('ตรวจคนนี้', 'nightgo', !!sel);
  } else if (mn.kind === 'bodyguard') {
    h += '<h2>ตื่นเถอะ ' + rn('bodyguard') + '</h2>';
    if (mn.done) h += '<p class="lead">คืนนี้คุณ' + (mn.mine ? 'ปกป้อง ' + esc(pname(mn.mine)) : 'ไม่ได้ปกป้องใคร') + '</p><p class="dim">รอรุ่งสาง</p>';
    else h += '<p class="dim">เลือกคนที่จะปกป้อง ปกป้องตัวเองได้ แต่ห้ามเลือกคนเดิมติดกันสองคืน</p>' + pickList(alive(), { dis: function (i) { return mn.last === i ? 'ซ้ำไม่ได้' : ''; } }) + '<div class="row">' + goBtn('ปกป้องคนนี้', 'nightgo', !!sel) + goBtn('ไม่ปกป้องใคร', 'nightskip', true, 'ghost') + '</div>';
  } else if (mn.kind === 'spellcaster') {
    h += '<h2>ตื่นเถอะ ' + rn('spellcaster') + '</h2>';
    if (mn.done) h += '<p class="lead">คืนนี้คุณ' + (mn.mine ? 'ใบ้ ' + esc(pname(mn.mine)) : 'ไม่ได้ใบ้ใคร') + '</p><p class="dim">รอรุ่งสาง</p>';
    else h += '<p class="dim">เลือกคนที่จะถูกใบ้ในวันพรุ่งนี้ เขาจะพูดไม่ได้ทั้งวัน</p>' + pickList(others) + '<div class="row">' + goBtn('ใบ้คนนี้', 'nightgo', !!sel) + goBtn('ไม่ใบ้ใคร', 'nightskip', true, 'ghost') + '</div>';
  } else if (mn.kind === 'mason') {
    var mm = (V.myRole && V.myRole.mates) || [];
    h += '<h2>ตื่นเถอะ ' + rn('mason') + '</h2>';
    if (mn.first) {
      h += '<p class="lead">สมาชิกสมาคมของคุณ: ' + (mm.length ? mm.map(function (m) { return esc(pname(m)); }).join(', ') : '-') + '</p>';
      h += mn.done ? '<p class="dim">รอรุ่งสาง</p>' : '<p class="dim">จำหน้าและชื่อให้แม่น หลังจากนี้ Mason จะไม่ตื่นอีก ยกเว้นต้องตัดสินโทษ</p>' + goBtn('จำได้แล้ว', 'masonack', true);
    } else if (mn.done) h += '<p class="lead">' + (mn.punish ? 'คุณเลือกลงโทษ ' : 'คุณไม่ลงโทษ ') + esc(pname(mn.flag)) + '</p><p class="dim">รอรุ่งสาง</p>';
    else h += '<p class="lead">Moderator ตัดสินว่า ' + esc(pname(mn.flag)) + ' ละเมิดกฎ Mason</p><p class="dim">ลงโทษไหม? ถ้าลงโทษ เขาจะตายตอนรุ่งสางและแพ้เกมทันที (Mason คนใดคนหนึ่งตัดสินได้)</p><div class="row"><button class="btn bad" data-a="masonpun">ลงโทษ</button><button class="btn ghost" data-a="masonskip">ไม่ลงโทษ</button></div>';
  } else if (mn.kind === 'oldhag') {
    h += '<h2>ตื่นเถอะ ' + rn('oldhag') + '</h2>';
    if (mn.done) h += '<p class="lead">คืนนี้คุณ' + (mn.mine ? 'ขับ ' + esc(pname(mn.mine)) : 'ไม่ได้ขับใคร') + '</p><p class="dim">รอรุ่งสาง</p>';
    else h += '<p class="dim">เลือกคนที่จะถูกขับออกจากหมู่บ้านในวันพรุ่งนี้ เขาจะโหวตไม่ได้และไม่ถูกโหวต</p>' + pickList(others) + '<div class="row">' + goBtn('ขับคนนี้', 'nightgo', !!sel) + goBtn('ไม่ขับใคร', 'nightskip', true, 'ghost') + '</div>';
  } else if (mn.kind === 'vampire') {
    var vm = (V.myRole && V.myRole.mates) || [];
    h += '<h2>ตื่นเถอะ ' + rn('vampire') + '</h2>';
    if (vm.length) h += '<p class="dim">พวกเดียวกัน: ' + vm.map(function (m) { return esc(pname(m)); }).join(', ') + '</p>';
    if (mn.done) h += '<p class="lead">คืนนี้คุณ' + (mn.mine ? 'กัด ' + esc(pname(mn.mine)) : 'ไม่ได้กัดใคร') + '</p><p class="dim">คนที่ถูกกัดจะตายเมื่อการโหวตของวันพรุ่งนี้จบ รอรุ่งสาง</p>';
    else h += '<p class="dim">เลือกคนที่จะกัด</p>' + pickList(others.filter(function (i) { return vm.indexOf(i) < 0; })) + '<div class="row">' + goBtn('กัดคนนี้', 'nightgo', !!sel) + goBtn('ไม่กัดใคร', 'nightskip', true, 'ghost') + '</div>';
  } else if (mn.kind === 'cultleader') {
    h += '<h2>ตื่นเถอะ ' + rn('cultleader') + '</h2>';
    if (mn.done) h += '<p class="lead">คืนนี้คุณ' + (mn.mine ? 'ชักชวน ' + esc(pname(mn.mine)) : 'ไม่ได้ชักชวนใคร') + '</p><p class="dim">ผลจะบอกในบันทึกส่วนตัวตอนเช้า รอรุ่งสาง</p>';
    else h += '<p class="dim">เลือกคนที่จะชักชวนเข้าลัทธิ (หมาป่าและแวมไพร์จะไม่ยอม)</p>' + pickList(others) + '<div class="row">' + goBtn('ชักชวนคนนี้', 'nightgo', !!sel) + goBtn('ไม่ชักชวนใคร', 'nightskip', true, 'ghost') + '</div>';
  } else if (mn.kind === 'doppelganger') {
    h += '<h2>ตื่นเถอะ ' + rn('doppelganger') + '</h2>';
    if (mn.done) h += '<p class="lead">คุณเลียนแบบ ' + esc(pname(mn.mine)) + '</p><p class="dim">เมื่อเขาตาย คุณจะได้บทบาทของเขา รอรุ่งสาง</p>';
    else h += '<p class="dim">เลือกคนที่จะเลียนแบบ (เลือกได้คืนนี้คืนเดียว)</p>' + pickList(others) + goBtn('เลียนแบบคนนี้', 'nightgo', !!sel);
  } else if (mn.kind === 'cupid') {
    h += '<h2>ตื่นเถอะ ' + rn('cupid') + '</h2>';
    if (mn.done) h += '<p class="lead">คู่รัก: ' + (mn.mine || []).map(function (x) { return esc(pname(x)); }).join(' ❤ ') + '</p><p class="dim">รอรุ่งสาง</p>';
    else h += '<p class="dim">เลือกคู่รัก 2 คน (เลือกตัวเองได้) ทั้งคู่จะรู้จักกันตอนเช้า</p>' + pickList(alive(), { multi: true }) + goBtn('จับคู่ (' + selList.length + '/2)', 'cupidgo', selList.length === 2);
  } else if (mn.kind === 'witch') {
    h += '<h2>ตื่นเถอะ ' + rn('witch') + '</h2>';
    if (mn.done) h += '<p class="lead">เรียบร้อย</p><p class="dim">' + (mn.usedSave ? 'คุณใช้ยาชุบชีวิตช่วย ' + esc(pname(mn.usedSave)) + ' ' : '') + (mn.usedPoison ? 'คุณวางยาพิษ ' + esc(pname(mn.usedPoison)) : '') + (!mn.usedSave && !mn.usedPoison ? 'คืนนี้คุณไม่ได้ใช้ยา' : '') + '</p>';
    else if (!mn.locked) h += '<p class="dim">รอหมาป่าเลือกเหยื่อก่อน…</p>';
    else {
      h += mn.victims.length ? '<p class="lead">คืนนี้หมาป่าโจมตี ' + mn.victims.map(function (v) { return esc(pname(v)); }).join(' และ ') + '</p>' : '<p class="lead">คืนนี้หมาป่าไม่ได้โจมตีใคร</p>';
      if (mn.potions.heal && mn.victims.length) h += '<p class="dim">ยาชุบชีวิต: เลือกคนที่จะช่วย</p><div class="stack">' + mn.victims.map(function (v) { return '<button class="pick' + (saveSel === v ? ' on' : '') + '" data-a="save" data-id="' + v + '">' + av(v) + '<span class="pn">' + esc(pname(v)) + '</span>' + (saveSel === v ? '<span class="chip">ช่วย</span>' : '') + '</button>'; }).join('') + '</div>';
      else if (!mn.potions.heal) h += '<p class="dim">ยาชุบชีวิตหมดแล้ว</p>';
      if (mn.potions.poison) h += '<p class="dim">ยาพิษ: เลือกคนที่จะวางยา หรือไม่เลือกถ้าไม่ใช้</p>' + pickList(others);
      else h += '<p class="dim">ยาพิษหมดแล้ว</p>';
      h += '<button class="btn" data-a="witchgo">' + (!saveSel && !sel ? 'ไม่ใช้ยา' : 'ยืนยัน') + '</button>';
    }
  }
  return h + '</section>' + noticePanel() + myCard();
}
var SIGNTXT = { wolf: '🐺 ฝั่งหมาป่า', village: '🏡 ฝั่งชาวบ้าน', other: '❓ ฝั่งอื่น', yes: '✔ ใช่', no: '✖ ไม่ใช่', maybe: '〰 ไม่แน่ใจ' };
function signText(x) { return x.kind === 'point' ? '👉 ' + pname(x.target) : SIGNTXT[x.val]; }
function lettersPanel() {
  var l = V.signs || [];
  if (!l.length && !V.ghost) return '';
  var h = '<section class="panel"><h2>สัญญาณจากผี</h2>';
  h += l.length ? '<ol class="news">' + l.slice().reverse().map(function (x) { return '<li><small>รอบ ' + x.r + '</small>' + esc(signText(x)) + '</li>'; }).join('') + '</ol>' : '<p class="dim">ผียังไม่ได้ส่งสัญญาณ</p>';
  if (V.ghost) {
    h += '<p class="dim">คุณคือผี เห็นบทบาททุกคนบนโต๊ะ ส่งได้วันละ 1 ครั้ง เหลือโควตา ' + V.ghost.left + ' ครั้ง</p><button class="btn ghost" data-a="ghostshow">' + (ghostShow ? '🔒 ซ่อนบทบาททุกคน' : '👁 ดูบทบาททุกคน (ซ่อนเองใน 10 วินาที)') + '</button>';
    if (V.ghost.canSend) {
      h += '<p class="dim">ชี้ผู้เล่น: เลือกชื่อแล้วกดชี้</p>' + pickList(alive(), { role: true }) + '<button class="btn" data-a="gsign" data-id="point"' + (sel ? '' : ' disabled') + '>ชี้คนนี้</button>' +
        '<p class="dim">หรือชูสัญลักษณ์ทีม / ตอบคำถามจากโต๊ะ</p><div class="row">' + ['wolf', 'village', 'other'].map(function (t) { return '<button class="btn ghost" data-a="gsign" data-id="team:' + t + '">' + SIGNTXT[t] + '</button>'; }).join('') + '</div><div class="row">' + ['yes', 'no', 'maybe'].map(function (t) { return '<button class="btn ghost" data-a="gsign" data-id="answer:' + t + '">' + SIGNTXT[t] + '</button>'; }).join('') + '</div>';
    } else h += '<p class="dim">' + (V.ghost.left > 0 ? 'วันนี้คุณส่งไปแล้ว หรือยังไม่ถึงช่วงกลางวัน' : 'โควตาหมดแล้ว') + '</p>';
  }
  return h + '</section>';
}
function alertPanel() { return '<section class="panel alert"><h2>แจ้งเตือนสำคัญ</h2><p class="lead">' + esc(V.myAlert) + '</p><button class="btn" data-a="ack">รับทราบ</button></section>'; }
function outPanel() { return '<section class="panel center out"><h2>🚪 คุณถูกขับออกจากหมู่บ้าน</h2><p class="lead">เดินออกจากห้องไปก่อน ห้ามฟังหรือพูดอะไรกับวงสนทนา</p><p class="dim">รอ Moderator เรียกกลับ หน้าจอนี้จะเปลี่ยนเองและเครื่องจะสั่นเตือน</p></section>'; }
function recapPanel() {
  var l = V.recap || [];
  if (!l.length) return '';
  var by = {}, rs;
  l.forEach(function (x) { (by[x.r] = by[x.r] || []).push(x); });
  rs = Object.keys(by).map(Number).sort(function (a, b) { return a - b; });
  return '<details class="panel recapall"><summary>📜 Recap: เกิดอะไรขึ้นบ้าง (กดเพื่อเปิด)</summary><p class="dim">🌙 กลางคืน · ☀️ กลางวัน · ⚡ เหตุการณ์สำคัญ</p>' + rs.map(function (n) {
    return '<details class="rcp"' + (n === rs[rs.length - 1] || n === 1 ? ' open' : '') + '><summary>รอบ ' + n + '</summary><ol class="news">' + by[n].map(function (x) { return '<li><small>' + ({ n: '🌙', d: '☀️', x: '⚡' }[x.k] || '') + '</small>' + esc(x.t) + '</li>'; }).join('') + '</ol></details>';
  }).join('') + '</details>';
}
function masonPanel() {
  if (!SEC || !alive().some(function (i) { return roleOf(i) === 'mason'; })) return '';
  var f = SEC.flag && SEC.flag.target;
  return '<section class="panel"><h2>Mason: ผู้ละเมิดกฎ</h2><p class="dim">ถ้ามีคนเปิดเผยหรือพูดเป็นนัยถึง Mason คุณตัดสินและตั้งโทษได้ ให้ Mason ตัดสินใจในคืนถัดไป ผู้ถูกลงโทษตายและแพ้เกมทันที</p>' + (f ? '<p class="lead">ตั้งโทษไว้: ' + esc(pname(f)) + '</p>' : '') +
    pickList(alive().filter(function (i) { return roleOf(i) !== 'mason'; }), { role: true }) + '<div class="row">' + goBtn('ตั้งโทษคนนี้', 'mflag', !!sel) + (f ? goBtn('ยกเลิกโทษ', 'mclear', true, 'ghost') : '') + '</div></section>';
}
function recallPanel() {
  if (!(V.expelled || []).length || V.recalled) return '';
  return '<section class="panel"><h2>Old Hag: ' + esc(pname(V.expelled[0])) + ' ถูกขับออกจากห้อง</h2><p class="dim">เขายังโหวตไม่ได้ในวันนี้ กดเมื่อพร้อมให้เดินกลับเข้ามา จอเขาจะสั่นเตือน</p><button class="btn" data-a="recall">เรียกกลับเข้าหมู่บ้าน</button></section>';
}
function hunterTurn() {
  if (!V.hunter || !V.hunter.pending) return '';
  if (V.hunter.me) return '<section class="panel"><h2>คุณคือนายพราน และคุณตายแล้ว</h2><p class="dim">เลือกคนที่จะยิงพาไป 1 คน</p>' + pickList(alive().filter(function (i) { return i !== V.me.id; })) + '<div class="row"><button class="btn bad" data-a="shoot"' + (sel ? '' : ' disabled') + '>ยิง ' + (sel ? esc(pname(sel)) : '') + '</button><button class="btn ghost" data-a="noshoot">ไม่ยิง</button></div></section>';
  return '<section class="panel center"><h2>รอนายพรานยิง…</h2><p class="dim">นายพรานที่ตายแล้วกำลังเลือกคนที่จะพาไปด้วย</p></section>';
}
function evEvents() { return (V.news || []).filter(function (n) { return n.r === V.round && n.k; }); }
var EVICON = { death: '💀', calm: '☀️', expelled: '🚪', muted: '🤐', info: '🛡️' };
function eventCard() {
  var ev = evEvents();
  if (!ev.length) return '';
  var death = ev.some(function (x) { return x.k === 'death'; }), done = evSeen === V.round, anim = evAnimated !== V.round;
  evAnimated = V.round;
  var base = Math.max(0, fxUntil - Date.now()) / 1000;
  var h = '<section class="panel event ' + (death ? 'death' : 'calm') + (done ? ' small' : '') + (anim && !done ? ' pop' : '') + '" style="' + (anim && !done ? 'animation-delay:' + base.toFixed(2) + 's' : '') + '"><div class="evh">' + (death ? '💀 เมื่อคืนมีคนตาย' : '☀️ คืนที่สงบ') + '</div><ul class="evl">' +
    ev.map(function (x, i) { return '<li class="k-' + x.k + (anim && !done ? ' in' : '') + '" style="' + (anim && !done ? 'animation-delay:' + (base + 0.5 + i * 0.6).toFixed(2) + 's' : '') + '"><span>' + (EVICON[x.k] || '') + '</span><b>' + esc(x.t) + '</b></li>'; }).join('') + '</ul>';
  if (V.me.isMod) h += '<button class="btn ghost" data-a="evread">🔊 อ่านออกเสียง</button>';
  if (!done) h += '<button class="btn" data-a="evclose">เริ่มคุยกัน</button>';
  return h + '</section>';
}
function dayHead(skipEv) {
  return (skipEv ? '' : eventCard()) + '<section class="panel"><h2>กลางวัน รอบ ' + V.round + '</h2>' + (V.muted.length ? '<p>' + V.muted.map(function (m) { return '<span class="chip" style="--c:#e07ad9">ถูกใบ้: ' + esc(pname(m)) + '</span>'; }).join(' ') + '</p>' : '') + timerHtml() + '<p class="dim">คุยกัน ซักถาม หาตัวหมาป่า Moderatorจะเปิดโหวตเมื่อถึงเวลา</p></section>';
}
function playerView() {
  if (V.myAlert) return alertPanel();
  var out = V.phase !== 'lobby' && V.phase !== 'ended' && (V.expelled || []).indexOf(V.me.id) > -1 && !isDead(V.me.id) && V.phase !== 'night' && V.phase !== 'deal';
  if (out && !V.recalled) return outPanel();
  return (out ? '<section class="panel center"><h2>กลับเข้าหมู่บ้านได้แล้ว</h2><p class="dim">วันนี้คุณยังโหวตและถูกโหวตไม่ได้</p></section>' : '') + playerView0();
}
function playerView0() {
  var p = V.phase, inGame = order().indexOf(V.me.id) > -1 && p !== 'lobby', h = '';
  if (p === 'lobby') return lobbyPlayer();
  if (!inGame) return panel('เกมเริ่มไปแล้ว', 'รอบนี้ปิดรับผู้เล่น ดูสถานการณ์ได้จากด้านล่าง') + board(false) + newsPanel();
  var dead = isDead(V.me.id);
  if (p === 'deal') {
    var rd = V.people.filter(function (x) { return x.id === V.me.id; })[0].ready;
    h = '<section class="panel"><h2>การ์ดของคุณ</h2><p class="dim">ดูแล้วจำให้แม่น ห้ามให้ใครเห็น</p>' + cardSection() + '<button class="btn" data-a="ready"' + (rd ? ' disabled' : '') + '>' + (rd ? 'รอเพื่อนคนอื่น…' : 'จำได้แล้ว พร้อมเริ่ม') + '</button></section>' + (V.news.length ? newsPanel() : '');
    return h + guidePanel();
  }
  if (p === 'night') h = dead ? sleepPanel(true) : !nightOpen ? nightCover() : (V.myNight ? playerNight() : sleepPanel(false)) + '<section class="panel"><button class="btn ghost" data-a="nightclose">🔒 ซ่อนหน้าจอ</button></section>';
  else if (p === 'day') h = hunterTurn() + dayHead() + lettersPanel() + tallyPanel() + noticePanel() + '<section class="panel"><h2>คนบนโต๊ะ</h2>' + board(ghostShow) + '</section>' + myCard();
  else if (p === 'vote') h = (dead ? '<section class="panel"><h2>ช่วงโหวต</h2><p class="dim">คุณตายแล้ว ดูเพื่อนๆ ตัดสินกัน</p></section>' : ballotView()) + tallyPanel() + myCard();
  else if (p === 'defense') h = defenseView() + tallyPanel() + myCard();
  else if (p === 'confirm') h = confirmView() + tallyPanel() + myCard();
  else if (p === 'dusk') {
    var l2 = V.news.slice(-1)[0];
    h = hunterTurn() + '<section class="panel center"><div class="moonpulse">' + moonSvg(72) + '</div><h2>ย่ำค่ำ</h2>' + (l2 ? '<p class="lead">' + esc(l2.t) + '</p>' : '') + '<p class="dim">รอModeratorเริ่มคืนถัดไป</p></section><section class="panel"><h2>คนบนโต๊ะ</h2>' + board(false) + '</section>' + noticePanel();
  } else if (p === 'ended') return V.announced === false ? endPanel() : endPanel() + noticePanel() + newsPanel() + '<section class="panel center"><p class="dim">รอ Moderator เริ่มรอบใหม่</p></section>';
  return h + newsPanel() + guidePanel();
}

/* ---------- moderator views ---------- */
function opt(label, on, key, val) { return '<button class="chip opt' + (on ? ' on' : '') + '" data-a="opt" data-id="' + key + ':' + val + '">' + label + '</button>'; }
function modLobby() {
  var n = nPlayers();
  var h = roomBox();
  h += '<section class="panel"><h2>คนในห้อง ' + V.people.length + ' คน</h2><p class="dim">คุณคือModeratorและไม่ได้เล่น ถ้าอยากให้คนอื่นเป็นแทน กด “ให้เป็นModerator” ที่ชื่อเขา แล้วคุณจะกลายเป็นผู้เล่น</p>' + peopleList(true) + '</section>';
  h += '<section class="panel"><h2>บทบาทในเกม</h2><p class="dim">ผู้เล่น ' + n + ' คน (ไม่นับModerator) ชาวบ้านธรรมดาคือที่เหลือทั้งหมด เลือกผู้หยั่งรู้หรือผู้หยั่งรู้ลึกลับตามที่ตกลงกัน</p>' + (cnt('drunk') ? '<p class="lead">มี Drunk: ใช้ไพ่ ' + (n + 1) + ' ใบ แจก ' + n + ' ใบ คว่ำไว้ 1 ใบ เป็นบทบาทที่ Drunk จะได้ในคืนที่ 3 (ระบบสุ่มให้ มีหมาป่าที่แจกจริงอย่างน้อย 1 ตัวเสมอ)</p>' : '');
  h += balancePanel();
  GROUPS.forEach(function (g, gi) {
    if (TABS[gi][0] !== lobbyTab) return;
    h += '<h3 class="grp">' + g[0] + '</h3>';
    g[1].forEach(function (r) {
      var R = ROLES[r], c = r === 'villager' ? villN() : cnt(r), mx = MAXC[r] || 1;
      h += '<div class="ctr"><div class="thumb">' + R.art() + '</div><div class="nm"><b>' + rn(r) + '</b>' + pw(r) + '<small>' + R.abil[0] + '</small></div>' +
        (r === 'villager' ? '<div class="step"><span>' + Math.max(0, c) + '</span></div>' : '<div class="step"><button data-a="cfg" data-id="' + r + ':-1" aria-label="ลด' + rn(r) + '"' + (c <= 0 ? ' disabled' : '') + '>−</button><span>' + c + '</span><button data-a="cfg" data-id="' + r + ':1" aria-label="เพิ่ม' + rn(r) + '"' + (c >= mx ? ' disabled' : '') + '>+</button></div>') + '</div>';
    });
  });
  h += '<div class="row"><button class="btn ghost" data-a="auto">จัดให้อัตโนมัติ</button></div></section>';
  h += '<section class="panel"><h2>ตัวเลือกการโหวต</h2><p class="dim">เมื่อคะแนนเสมอ</p><div class="row">' + opt('โหวตใหม่ 1 ครั้งจากคนที่เสมอ', V.cfg.tie === 'revote', 'tie', 'revote') + opt('ไม่มีใครตาย', V.cfg.tie === 'none', 'tie', 'none') + '</div>' +
    '<p class="dim">เวลาแก้ต่าง ' + V.cfg.defSec + ' วินาที</p><div class="row">' + opt('30', V.cfg.defSec === 30, 'defSec', 30) + opt('60', V.cfg.defSec === 60, 'defSec', 60) + opt('90', V.cfg.defSec === 90, 'defSec', 90) + opt('120', V.cfg.defSec === 120, 'defSec', 120) + '</div>' +
    '<p class="dim">เกณฑ์โหวตผ่าน</p><div class="row">' + opt('เกินครึ่งของผู้รอดชีวิต', !V.cfg.relaxed, 'relaxed', 0) + opt('ผ่อนปรน: เกินหนึ่งในสาม', V.cfg.relaxed, 'relaxed', 1) + '</div>' +
    '<p class="dim">เปิดไพ่คนตาย</p><div class="row">' + opt('เปิด', V.cfg.reveal, 'reveal', 1) + opt('ปิด', !V.cfg.reveal, 'reveal', 0) + '</div></section>';
  h += '<section class="panel">' + (V.cfgErr ? '<p class="err">' + esc(V.cfgErr) + '</p>' : '') + '<button class="btn" data-a="start"' + (V.cfgErr ? ' disabled' : '') + '>แจกการ์ด (' + n + ' คน)</button></section>';
  return h + guidePanel();
}
function modDeal() {
  var ids = order(), rd = V.people.filter(function (p) { return ids.indexOf(p.id) > -1 && p.ready; }).length;
  return '<section class="panel"><h2>แจกการ์ดแล้ว</h2><p class="dim">ให้ทุกคนดูการ์ดของตัวเองและกดพร้อม (' + rd + '/' + ids.length + ')</p>' + board(true) + '<button class="btn" data-a="night">เริ่มคืนที่ 1</button></section>';
}
function hunterPanel() {
  var hid = SEC && SEC.pendingHunters && SEC.pendingHunters[0];
  if (!hid) return '';
  return '<section class="panel"><h2>นายพรานตาย</h2><p class="dim">' + esc(pname(hid)) + ' ตายแล้ว กำลังเลือกคนที่จะยิงบนจอของเขา ถ้าเขาไม่ตอบ คุณยิงแทนได้จากตรงนี้</p>' + pickList(alive().filter(function (i) { return i !== hid; }), { role: true }) + '<div class="row"><button class="btn bad" data-a="shoot"' + (sel ? '' : ' disabled') + '>ยิง ' + (sel ? esc(pname(sel)) : '') + '</button><button class="btn ghost" data-a="noshoot">ไม่ยิง</button></div></section>';
}
function modNight() {
  var info = V.nightInfo || { required: [], allDone: false }, n = SEC.night;
  var done = info.required.filter(function (x) { return x.done; }).length;
  var h = '<section class="panel"><h2>คืนที่ ' + V.round + '</h2><p class="dim">ผู้เล่นทำหน้าที่ของตัวเองบนจอตัวเอง รอให้ครบแล้วกดประกาศรุ่งสาง (ทำแล้ว ' + done + '/' + info.required.length + ')</p>';
  if (info.blocked) h += '<p class="lead">คืนนี้ฝูงหมาป่าโจมตีไม่ได้ (ผู้ติดเชื้อ)</p>';
  if (info.kills > 1 && !info.blocked) h += '<p class="lead">คืนนี้หมาป่าฆ่าได้ ' + info.kills + ' คน (ลูกหมาป่าตาย)</p>';
  h += '<div class="stack">';
  info.required.forEach(function (x) {
    var a = n.acts && n.acts[x.id], tg = a && (a.targets ? a.targets.map(pname).join(', ') : a.target ? pname(a.target) : '');
    h += '<div class="pc">' + av(x.id) + '<span class="pn">' + esc(pname(x.id)) + '</span>' + chip(x.role) + '<span class="chip">' + (x.done ? 'ทำแล้ว' : 'ยังไม่ทำ') + '</span>' + (tg ? '<span class="chip">→ ' + esc(tg) + '</span>' : '') + '</div>';
  });
  h += '</div>';
  if (info.victims && info.victims.length) h += '<p>เหยื่อของหมาป่า: <b>' + info.victims.map(function (v) { return esc(pname(v)); }).join(', ') + '</b></p>';
  var hurt = Object.keys(SEC.hurt || {}); if (hurt.length) h += '<p class="dim">คนถึกที่บาดเจ็บ (จะตายรุ่งสางนี้): ' + hurt.map(pname).map(esc).join(', ') + '</p>';
  if (info.allDone) h += '<p class="script">“ทุกคนลืมตา ฟ้าสาง…”</p><button class="btn" data-a="dawn">ประกาศรุ่งสาง</button>';
  else {
    h += '<button class="btn" disabled>ประกาศรุ่งสาง (รอให้ครบ)</button>';
    h += confirmForce ? '<button class="btn bad" data-a="forcedawn">ยืนยัน รุ่งสางทั้งที่ยังไม่ครบ</button>' : '<button class="btn ghost" data-a="askforce">ข้ามคนที่ยังไม่ทำ</button>';
  }
  return h + '</section>';
}
function timerBtns() {
  return '<div class="row"><button class="btn ghost" data-a="timer" data-id="60">1 นาที</button><button class="btn ghost" data-a="timer" data-id="180">3 นาที</button><button class="btn ghost" data-a="timer" data-id="300">5 นาที</button>' + (V.timerEnd > 0 ? '<button class="btn ghost" data-a="timer" data-id="0">หยุด</button>' : '') + '</div>';
}
function modDay() {
  var pend = SEC && SEC.pendingHunters.length;
  var h = eventCard() + dayHead(true).replace('<p class="dim">คุย', '<p class="dim">คุย').replace('</section>', timerBtns() + '</section>');
  h += hunterPanel() + recallPanel() + masonPanel() + lettersPanel() + tallyPanel();
  if (SEC && Object.keys(SEC.bitten || {}).length) h += '<p class="dim">แวมไพร์กัดไว้ (จะตายเมื่อโหวตจบ/จบวัน): ' + Object.keys(SEC.bitten).map(function (x) { return esc(pname(x)); }).join(', ') + '</p>';
  if (!pend) h += '<section class="panel"><h2>ตัดสินใจ</h2><button class="btn" data-a="openvote">เปิดโหวตบนมือถือ</button><button class="btn ghost" data-a="noexec">จบวัน ไม่ประหารใคร</button></section>';
  return h;
}
function ballotsDetail(q) {
  var rows = alive().map(function (id) { var b = q.ballots[id]; return '<div class="pc">' + av(id) + '<span class="pn">' + esc(pname(id)) + '</span><span class="chip">' + (b ? (b === 'skip' ? 'งดออกเสียง' : '→ ' + esc(pname(b))) : 'ยังไม่โหวต') + '</span></div>'; }).join('');
  return '<details class="sub" id="ballD"' + (ballotOpen ? ' open' : '') + '><summary>ดูว่าใครโหวตใคร (เห็นแค่Moderator)</summary><div class="stack">' + rows + '</div></details>';
}
function modVote() {
  var q = V.vote, idiotWait = alive().some(function (id) { return roleOf(id) === 'idiot' && !q.ballots[id]; });
  return '<section class="panel"><h2>โหวต' + (q.attempt === 2 ? 'ใหม่' : '') + 'อยู่</h2><p class="dim">โหวตแล้ว ' + q.cast + '/' + q.voters + ' คน' + (q.cands ? ' · เลือกได้เฉพาะ ' + q.cands.map(pname).join(', ') : '') + '</p>' + ballotsDetail(q) +
    (idiotWait ? '<p class="dim">รอคนโง่โหวตก่อนจึงจะปิดโหวตได้</p>' : '') + goBtn('ปิดโหวตและนับคะแนน', 'closevote', !idiotWait) + '<button class="btn ghost" data-a="abortvote">ยกเลิกโหวตรอบนี้</button></section>';
}
function modDefense() {
  var q = V.vote;
  return '<section class="panel center"><h2>แก้ต่าง</h2><p class="lead">' + q.defenders.map(function (d) { return esc(pname(d)); }).join(' และ ') + '</p>' + timerHtml() + '<div class="row"><button class="btn ghost" data-a="timer" data-id="30">30 วิ</button><button class="btn ghost" data-a="timer" data-id="60">60 วิ</button><button class="btn ghost" data-a="timer" data-id="120">120 วิ</button></div><button class="btn" data-a="defensedone">' + (q.defFor === 'tie' ? 'จบการแก้ต่าง เริ่มโหวตใหม่' : 'จบการแก้ต่าง เริ่มยืนยัน') + '</button><button class="btn ghost" data-a="abortvote">ยกเลิกโหวตรอบนี้</button></section>' + tallyPanel();
}
function modConfirm() {
  var q = V.vote, c = q.conf, cm = q.confirmMap || {};
  var rows = alive().filter(function (id) { return id !== q.accused; }).map(function (id) {
    return '<div class="pc">' + av(id) + '<span class="pn">' + esc(pname(id)) + '</span>' + (q.real.indexOf(id) > -1 ? '<span class="chip" style="--c:var(--gold)">โหวตจริง</span>' : '<span class="chip">ตัวหลอก</span>') + '<span class="chip">' + (cm[id] === 'kill' ? 'ประหาร' : cm[id] === 'spare' ? 'ไว้ชีวิต' : 'ยังไม่กด') + '</span></div>';
  }).join('');
  var idiotWait = alive().some(function (id) { return roleOf(id) === 'idiot' && id !== q.accused && !cm[id]; });
  return '<section class="panel"><h2>ยืนยันผล: ' + esc(pname(q.accused)) + '</h2><p class="lead">ประหาร ' + c.kill + ' · ไว้ชีวิต ' + c.spare + '</p><p class="dim">กดแล้ว ' + c.pressed + '/' + c.eligible + ' คน ครบแล้วระบบสรุปให้เอง</p><details class="sub" id="ballD"' + (ballotOpen ? ' open' : '') + '><summary>ดูรายละเอียด (เห็นแค่Moderator)</summary><div class="stack">' + rows + '</div></details>' +
    (idiotWait ? '<p class="dim">รอคนโง่กดก่อนจึงปิดได้</p>' : '') + goBtn('ปิดการยืนยันเลย (คนที่ไม่กดนับตามเดิม)', 'closeconfirm', !idiotWait) + '<button class="btn ghost" data-a="abortvote">ยกเลิกโหวตรอบนี้</button></section>';
}
function modDusk() {
  var latest = V.news.slice(-1)[0], pend = SEC && SEC.pendingHunters.length;
  return '<section class="panel"><h2>ย่ำค่ำ</h2>' + (latest ? '<p class="lead">' + esc(latest.t) + '</p>' : '') + (pend ? '' : '<button class="btn" data-a="night">เริ่มคืนที่ ' + ((V.round || 0) + 1) + '</button>') + '</section>' + hunterPanel() + recallPanel() + masonPanel();
}
function modEnded() { return endPanel() + (V.announced === false ? '' : '<section class="panel"><button class="btn" data-a="reset">🔁 เล่นอีกรอบ (คนเดิมในห้องนี้)</button></section>'); }
function rosterPanel() {
  if (V.phase === 'lobby' || V.phase === 'ended') return '';
  return '<details class="panel" id="rosterD"' + (rosterOpen ? ' open' : '') + '><summary>ผังบทบาททั้งโต๊ะ (เห็นแค่Moderator)</summary>' + board(true) + '</details>';
}
function modFooter() {
  var h = '<div class="row"><button class="btn ghost" data-a="guide">' + (sheet === 'guide' ? 'ซ่อนคู่มือบทบาท' : 'ดูคู่มือบทบาท') + '</button>';
  h += V.phase === 'ended' ? '' : (confirmReset ? '<button class="btn bad" data-a="reset">ยืนยันกลับห้องรอ</button>' : '<button class="btn ghost" data-a="askreset">กลับห้องรอ</button>');
  return h + '</div>' + guidePanel();
}
function modView() {
  var p = V.phase;
  if (p === 'lobby') return modLobby();
  var h = p === 'deal' ? modDeal() : p === 'night' ? modNight() : p === 'day' ? modDay() : p === 'vote' ? modVote() : p === 'defense' ? modDefense() : p === 'confirm' ? modConfirm() : p === 'dusk' ? modDusk() : modEnded();
  return h + newsPanel() + rosterPanel() + modFooter();
}

function playFx(kind) {
  if (!fxOn) return;
  try { if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return; } catch (e) { /* ignore */ }
  var old = $('fx'); if (old) old.remove();
  var d = document.createElement('div');
  d.id = 'fx'; d.className = 'fx ' + kind;
  d.innerHTML = '<div class="fx-day"></div><div class="fx-night"></div><div class="fx-stars"></div><div class="fx-sun"></div><div class="fx-moon">' + moonSvg(110) + '</div><div class="fx-txt">' + (kind === 'day' ? '☀️ รุ่งอรุณ' : '🌙 ค่ำคืนมาถึง') + '</div>';
  d.onclick = function () { d.remove(); };
  document.body.appendChild(d);
  fxUntil = Date.now() + 2900;
  setTimeout(function () { if (d.parentNode) d.remove(); }, 2950);
}
function leaveBox() {
  var warn = V.phase === 'lobby' ? (V.me.isMod ? 'คุณคือ Moderator ต้องโอนหน้าที่ให้คนอื่นก่อนจึงจะออกได้' : 'คุณจะออกจากห้องนี้') : 'เกมกำลังเล่นอยู่ ถ้าออกแล้วจะกลับเข้ามาเล่นต่อไม่ได้ และคนอื่นจะเห็นคุณออฟไลน์';
  if (!confirmLeave) return '<section class="panel"><div class="row"><button class="btn ghost" data-a="askleave">ออกจากห้อง</button><button class="btn ghost" data-a="fxtoggle">แอนิเมชัน: ' + (fxOn ? 'เปิด' : 'ปิด') + '</button></div></section>';
  return '<section class="panel"><p class="dim">' + warn + '</p><div class="row"><button class="btn bad" data-a="doleave">ยืนยัน ออกจากห้อง</button><button class="btn ghost" data-a="cancelleave">ยกเลิก</button></div></section>';
}

/* ---------- landing ---------- */
function urlCode() {
  var h = (location.hash || '').replace('#', '').toUpperCase();
  return /^[A-Z]{4}$/.test(h) ? h : '';
}
function landing() {
  var pre = urlCode() || codeDraft;
  return '<section class="panel"><h1>Werewolf</h1><p class="dim">เกมจับหมาป่าสำหรับวงเพื่อน ใช้มือถือคนละเครื่อง แต่ยังนั่งเจอหน้า คุยกัน จับพิรุธกันเหมือนเล่นบอร์ดเกม ไม่ต้องสมัครสมาชิก</p></section>' +
    (landMsg ? '<section class="panel"><p class="err" role="alert">' + esc(landMsg) + '</p></section>' : '') +
    '<section class="panel"><div class="stack"><label for="nameInput">ชื่อของคุณ</label><input type="text" id="nameInput" maxlength="14" autocomplete="off" value="' + esc(nameDraft) + '"></div>' +
    '<div class="stack"><label for="codeInput">รหัสห้อง (ถ้าเพื่อนเปิดห้องไว้แล้ว)</label><input type="text" class="codein" id="codeInput" maxlength="4" autocomplete="off" autocapitalize="characters" value="' + esc(pre) + '"></div>' +
    '<button class="btn" data-a="joinroom">เข้าร่วมห้อง</button><button class="btn ghost" data-a="createroom">เปิดห้องใหม่ (คุณจะเป็นModerator)</button><p class="dim">เปิดห้องแล้วโอนหน้าที่Moderatorให้คนอื่นได้ในห้องรอ</p></section>';
}

function draw() {
  var body;
  if (!creds) {
    document.body.dataset.phase = 'lobby';
    body = landing();
  } else if (!V) {
    document.body.dataset.phase = 'lobby';
    body = '<section class="panel center"><div class="moonpulse">' + moonSvg(64) + '</div><p class="dim">กำลังเชื่อมต่อห้อง ' + esc(code) + '…</p></section>';
  } else {
    PL = {}; V.people.forEach(function (p) { PL[p.id] = p; });
    RL = V.roles || {}; if (V.ghost && ghostShow) { RL = {}; Object.keys(V.ghost.roles).forEach(function (k) { RL[k] = { role: V.ghost.roles[k] }; }); } SEC = V.sec || null;
    document.body.dataset.phase = V.phase;
    var q = V.vote, key = [V.phase, V.round, q && q.stage, q && q.attempt, V.hunter && V.hunter.pending, V.myNight && V.myNight.done].join('-');
    if (key !== lastKey) { lastKey = key; sel = null; selList = []; saveSel = null; }
    var pk = V.phase + ':' + V.round;
    if (lastPhaseKey && lastPhaseKey !== pk) { showCard = false; nightOpen = false; ghostShow = false; try { navigator.vibrate && navigator.vibrate(120); } catch (e) { /* unsupported */ } }
    lastPhaseKey = pk;
    if (prevPhase && prevPhase !== V.phase) { if (V.phase === 'night') playFx('night'); else if (V.phase === 'day' && prevPhase === 'night') playFx('day'); }
    prevPhase = V.phase;
    if (V.phase === 'ended') { if (prevAnn === false && V.announced) { endAnim = false; playEndFx(V.winner); } prevAnn = V.announced; if (V.announced) { clearTimeout(annTimer); annTimer = null; } } else { prevAnn = null; endAnim = false; }
    body = V.me.isMod ? modView() : playerView();
    if (conn === 'lost') body = '<div class="panel"><p class="dim">การเชื่อมต่อหลุด กำลังต่อใหม่…</p></div>' + body;
  }
  if (V && creds) body += leaveBox();
  $('app').innerHTML = '<div class="wrap" data-busy="' + (busy ? 1 : 0) + '">' + topbar() + body + '</div>' + (toastMsg ? '<div class="toast" role="status">' + esc(toastMsg) + '</div>' : '');
}

/* ---------- actions ---------- */
var H = {
  createroom: function () { createRoom(); },
  joinroom: function () { joinRoom(); },
  flip: function () { showCard = !showCard; clearTimeout(cardTimer); if (showCard) cardTimer = setTimeout(function () { showCard = false; render(); }, V.phase === 'deal' ? 15000 : 8000); render(); },
  tab: function (id) { lobbyTab = id; render(); },
  evclose: function () { evSeen = V.round; render(); },
  evread: function () { try { var t = evEvents().map(function (x) { return x.t; }).join('. '), u = new SpeechSynthesisUtterance(t); u.lang = 'th-TH'; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) { toast('เครื่องนี้อ่านออกเสียงไม่ได้'); } },
  fxtoggle: function () { fxOn = !fxOn; try { localStorage.setItem('ww:fx', fxOn ? '1' : '0'); } catch (e) { /* storage blocked */ } render(); },
  nightopen: function () { nightOpen = true; armNight(); render(); },
  nightclose: function () { nightOpen = false; clearTimeout(nightTimer); render(); },
  ghostshow: function () { ghostShow = !ghostShow; clearTimeout(ghostTimer); if (ghostShow) ghostTimer = setTimeout(function () { ghostShow = false; render(); }, 10000); render(); },
  announce: function () { act('announce'); },
  guide: function () { sheet = sheet === 'guide' ? null : 'guide'; render(); if (sheet) setTimeout(function () { var g = $('guide'); if (g) g.scrollIntoView({ behavior: 'smooth' }); }, 80); },
  copy: function () { var l = roomLink(); try { navigator.clipboard.writeText(l).then(function () { toast('คัดลอกลิงก์แล้ว'); }, function () { toast('คัดลอกไม่ได้ กดค้างที่ลิงก์เพื่อคัดลอกเอง'); }); } catch (e) { toast('คัดลอกไม่ได้ กดค้างที่ลิงก์เพื่อคัดลอกเอง'); } },
  askleave: function () { confirmLeave = true; render(); },
  cancelleave: function () { confirmLeave = false; render(); },
  doleave: function () {
    confirmLeave = false;
    if (V.phase === 'lobby') { if (V.me.isMod) { toast('Moderator ต้องโอนหน้าที่ให้คนอื่นก่อนออก'); return; } act('leave'); }
    else leaveRoom('คุณออกจากห้องแล้ว');
  },
  ready: function () { act('ready'); },
  vote: function (id) { act('vote', { target: id }); },
  confirmvote: function (id) { act('confirmvote', { choice: id }); },
  kick: function (id) { act('kick', { id: id }); },
  transfer: function (id) { act('transfer', { id: id }); },
  cfg: function (id) { var p = id.split(':'); act('cfg', { role: p[0], value: cnt(p[0]) + (+p[1]) }); },
  auto: function () { act('auto'); },
  opt: function (id) { var p = id.split(':'), v = p[1]; if (p[0] === 'defSec') v = +v; else if (p[0] === 'relaxed' || p[0] === 'reveal') v = v === '1'; act('opt', { key: p[0], value: v }); },
  start: function () { act('start'); },
  night: function () { act('night'); },
  sel: function (id) { sel = sel === id ? null : id; render(); },
  msel: function (id) {
    var need = V.myNight ? (V.myNight.kind === 'cupid' ? 2 : V.myNight.need) : 1, i = selList.indexOf(id);
    if (i > -1) selList.splice(i, 1); else { if (selList.length >= need) selList.shift(); selList.push(id); }
    render();
  },
  save: function (id) { saveSel = saveSel === id ? null : id; render(); },
  nightgo: function () { if (sel) act('nightact', { target: sel }); },
  masonack: function () { act('nightact', {}); },
  masonpun: function () { act('nightact', { punish: true }); },
  masonskip: function () { act('nightact', { punish: false }); },
  mflag: function () { act('masonflag', { id: sel }); },
  mclear: function () { act('masonflag', { id: null }); },
  recall: function () { act('recall'); },
  ack: function () { act('ack'); },
  gsign: function (id) { var p = (id || '').split(':'); if (p[0] === 'point') { if (sel) act('ghostsign', { kind: 'point', target: sel }); } else act('ghostsign', { kind: p[0], val: p[1] }); },
  cupidgo: function () { act('nightact', { targets: selList.slice() }); },
  wolfgo: function () { act('nightact', { targets: selList.slice() }); },
  nightskip: function () { act('nightact', { target: null }); },
  witchgo: function () { act('nightact', { save: saveSel, target: sel }); },
  dawn: function () { act('dawn', { force: false }); },
  askforce: function () { confirmForce = true; render(); },
  forcedawn: function () { confirmForce = false; act('dawn', { force: true }); },
  timer: function (id) { act('timer', { sec: +id }); },
  openvote: function () { act('openvote'); },
  noexec: function () { act('noexec'); },
  closevote: function () { act('closevote'); },
  defensedone: function () { act('defensedone'); },
  closeconfirm: function () { act('closeconfirm'); },
  abortvote: function () { act('abortvote'); },
  shoot: function () { act('shoot', { id: sel }); },
  noshoot: function () { act('shoot', { id: null }); },
  askreset: function () { confirmReset = true; render(); },
  reset: function () { confirmReset = false; act('reset'); }
};
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-a]');
  if (!b || b.disabled) return;
  if (b.dataset.a !== 'askleave' && b.dataset.a !== 'doleave' && confirmLeave) { confirmLeave = false; }
  if (b.dataset.a !== 'askreset' && b.dataset.a !== 'reset' && confirmReset) confirmReset = false;
  if (b.dataset.a !== 'askforce' && b.dataset.a !== 'forcedawn' && confirmForce) confirmForce = false;
  if (nightOpen) armNight();
  var f = H[b.dataset.a]; if (f) f(b.dataset.id, b);
});
document.addEventListener('input', function (e) {
  if (e.target.id === 'nameInput') nameDraft = e.target.value;
  if (e.target.id === 'codeInput') codeDraft = e.target.value;
});
document.addEventListener('keydown', function (e) {
  if (e.key !== 'Enter') return;
  if (e.target.id === 'nameInput' || e.target.id === 'codeInput') { e.preventDefault(); if (codeDraft.trim() || urlCode()) joinRoom(); else createRoom(); }
});
document.addEventListener('focusout', function (e) { if (e.target.id === 'nameInput' || e.target.id === 'codeInput') render(); });
document.addEventListener('toggle', function (e) { if (e.target.id === 'rosterD') rosterOpen = e.target.open; if (e.target.id === 'ballD') ballotOpen = e.target.open; }, true);
setInterval(function () {
  var t = $('timer'); if (!t) return;
  var end = +t.dataset.end, s = Math.max(0, Math.round((end - (Date.now() + offset)) / 1000));
  t.textContent = s > 0 ? Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') : 'หมดเวลา';
}, 500);

document.addEventListener('visibilitychange', function () {
  if (!document.hidden && creds && (!es || es.readyState !== 1)) connect();
});

/* ---------- boot ---------- */
(function boot() {
  var c = urlCode();
  if (c) {
    var saved = lsGet('ww:' + c), cr = null;
    try { cr = saved ? JSON.parse(saved) : null; } catch (e) { cr = null; }
    if (cr && cr.token) { code = c; creds = cr; connect(); }
  }
  draw();
})();
})();
