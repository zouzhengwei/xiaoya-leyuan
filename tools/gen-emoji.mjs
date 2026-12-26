#!/usr/bin/env node
// 小芽乐园 · emoji SVG 资产生成器
// 统一风格：viewBox 0 0 36 36、暖棕描边、圆润扁平。生成到 assets/emoji/。
// 用法：node tools/gen-emoji.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dir = path.resolve(__dirname, '..', 'assets', 'emoji');
fs.mkdirSync(dir, { recursive: true });

const INK = '#5B4A42';
const out = {};
const svg = (name, body) =>
  (out[name] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36">${body}</svg>`);

/* ============ 动物（圆脸简笔） ============ */
svg('a_rabbit', `<g stroke="${INK}" stroke-width="1.6" stroke-linejoin="round">
<ellipse cx="12" cy="9" rx="4" ry="9" fill="#F7F2EC" transform="rotate(-14 12 9)"/>
<ellipse cx="24" cy="9" rx="4" ry="9" fill="#F7F2EC" transform="rotate(14 24 9)"/>
<ellipse cx="12" cy="9" rx="1.7" ry="5.5" fill="#F7B8C4" stroke="none" transform="rotate(-14 12 9)"/>
<ellipse cx="24" cy="9" rx="1.7" ry="5.5" fill="#F7B8C4" stroke="none" transform="rotate(14 24 9)"/>
<ellipse cx="18" cy="23" rx="12" ry="11" fill="#F7F2EC"/>
<circle cx="14" cy="21" r="1.8" fill="#3A2E2A" stroke="none"/>
<circle cx="22" cy="21" r="1.8" fill="#3A2E2A" stroke="none"/>
<circle cx="14.6" cy="20.4" r="0.6" fill="#fff" stroke="none"/>
<circle cx="22.6" cy="20.4" r="0.6" fill="#fff" stroke="none"/>
<path d="M18 24.5 l-2 -1.5 h4 z" fill="#F7B8C4" stroke="none"/>
<path d="M18 25 q-2 2.4 -4 1 M18 25 q2 2.4 4 1" fill="none" stroke="${INK}" stroke-width="1.4" stroke-linecap="round"/>
<circle cx="10.5" cy="24.5" r="1.7" fill="#F9C3CD" stroke="none"/>
<circle cx="25.5" cy="24.5" r="1.7" fill="#F9C3CD" stroke="none"/>
</g>`);

svg('a_bear', `<g stroke="${INK}" stroke-width="1.6" stroke-linejoin="round">
<circle cx="9.5" cy="10" r="5" fill="#C9A27E"/>
<circle cx="26.5" cy="10" r="5" fill="#C9A27E"/>
<circle cx="9.5" cy="10" r="2.4" fill="#E8C9A8" stroke="none"/>
<circle cx="26.5" cy="10" r="2.4" fill="#E8C9A8" stroke="none"/>
<circle cx="18" cy="21" r="12.5" fill="#C9A27E"/>
<ellipse cx="18" cy="25" rx="6.8" ry="5" fill="#F0DCC4" stroke="none"/>
<circle cx="14" cy="18.5" r="1.8" fill="#3A2E2A" stroke="none"/>
<circle cx="22" cy="18.5" r="1.8" fill="#3A2E2A" stroke="none"/>
<circle cx="14.6" cy="17.9" r="0.55" fill="#fff" stroke="none"/>
<circle cx="22.6" cy="17.9" r="0.55" fill="#fff" stroke="none"/>
<ellipse cx="18" cy="23.3" rx="2.3" ry="1.7" fill="#3A2E2A" stroke="none"/>
<path d="M18 25 v1.6 M18 26.6 q-2 1.6 -3.4 .2 M18 26.6 q2 1.6 3.4 .2" fill="none" stroke="${INK}" stroke-width="1.4" stroke-linecap="round"/>
</g>`);

/* ============ 颜色圆点（串珠） ============ */
const dots = { red: '#FF6B6B', yellow: '#FFD93D', blue: '#4D96FF', green: '#6BCB77', purple: '#BA68C8' };
Object.entries(dots).forEach(([k, c]) => {
  svg('c_' + k, `<circle cx="18" cy="18" r="14" fill="${c}"/><ellipse cx="12.5" cy="12" rx="4.2" ry="2.8" fill="#fff" opacity="0.5" transform="rotate(-25 12.5 12)"/>`);
});

/* ============ 自然 / 贴纸 ============ */
svg('s_sparkle', `<g fill="#FFD54F"><path d="M18 3 L21 15 L33 18 L21 21 L18 33 L15 21 L3 18 L15 15 Z"/><path d="M29 24 l1.3 4 4 1.3 -4 1.3 -1.3 4 -1.3 -4 -4 -1.3 4 -1.3z" opacity="0.85"/></g><circle cx="6.5" cy="8" r="1.6" fill="#FFE082"/>`);

svg('s_party', `<g stroke="${INK}" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round">
<path d="M7 31 L14 11 L25 22 Z" fill="#FF8A65"/>
<path d="M14 11 L11 21 L20 24 Z" fill="#FFD54F" stroke="none" opacity="0.75"/>
<g fill="none" stroke-width="1.4"><path d="M20 8 q4 -3 7 -1"/></g>
<circle cx="27" cy="10" r="1.7" fill="#6EC1E4" stroke="none"/>
<circle cx="30" cy="17" r="1.6" fill="#77C66E" stroke="none"/>
<circle cx="27" cy="24" r="1.6" fill="#F26D85" stroke="none"/>
<circle cx="22" cy="6" r="1.4" fill="#B39DDB" stroke="none"/>
</g>`);

svg('s_confetti', `<g stroke="${INK}" stroke-width="1.2" stroke-linejoin="round">
<path d="M6 16 L14 10 L18 20 Z" fill="#FFD54F"/>
<path d="M14 10 L22 8 L24 18 Z" fill="#6EC1E4"/>
<path d="M22 8 L30 12 L27 21 Z" fill="#F4A6C0"/>
<path d="M10 22 L16 18 L19 27 Z" fill="#77C66E"/>
<path d="M19 24 L26 21 L29 30 Z" fill="#B39DDB"/>
</g><g fill="#FF6B6B"><circle cx="7" cy="9" r="1.3"/><circle cx="31" cy="27" r="1.3"/></g>`);

svg('s_trophy', `<g stroke="${INK}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">
<path d="M12 6 h12 v8 a6 6 0 0 1 -12 0 z" fill="#FFC44D"/>
<path d="M12 8.5 h-4 a4 4 0 0 0 4 4.8" fill="none"/>
<path d="M24 8.5 h4 a4 4 0 0 1 -4 4.8" fill="none"/>
<path d="M15 20 h6 v3.5 h-6 z" fill="#FFB300"/>
<rect x="11" y="27" width="14" height="3.4" rx="1.2" fill="#FFC44D"/>
<path d="M18 11.5 l1.3 2.9 3.1 .3 -2.4 2.1 .7 3 -2.7 -1.6 -2.7 1.6 .7 -3 -2.4 -2.1 3.1 -.3z" fill="#fff" stroke="none"/>
</g>`);

svg('s_bulb', `<g stroke="${INK}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">
<path d="M18 5 a9 9 0 0 0 -5 16.2 v3.3 h10 v-3.3 A9 9 0 0 0 18 5z" fill="#FFD54F"/>
<path d="M14.5 27 h7 M15.5 30 h5"/>
<path d="M15.5 24 q2.5 -3 5 0" stroke="#C8961E" fill="none" stroke-width="1.4"/>
<path d="M6 9 l-2 -2 M30 9 l2 -2 M3 18 h-1.5 M33 18 h1.5" stroke="#FFC107" stroke-width="1.6"/>
</g>`);

svg('s_sprout', `<g stroke="${INK}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
<path d="M18 32 V17" stroke="#4E9A57" stroke-width="2.4"/>
<path d="M18 19 C12 19 8 16 7 10 C14 10 18 13 18 19z" fill="#77C66E"/>
<path d="M18 23 C24 23 28 20 29 14 C22 14 18 17 18 23z" fill="#8FD68A"/>
<path d="M10 30 q8 3 16 0" fill="none" stroke="#B48B66" stroke-width="1.5"/>
</g>`);

svg('s_leaf', `<g stroke="${INK}" stroke-width="1.6" stroke-linejoin="round">
<path d="M29 7 C14 7 7 16 8 29 C21 30 30 23 29 7z" fill="#77C66E"/>
<path d="M9 28 C15 20 21 15 27 9" fill="none" stroke="#4E9A57" stroke-width="1.5"/>
<path d="M15 22 l-1 -5 M20 17 l-1 -5" stroke="#4E9A57" stroke-width="1.3" fill="none" stroke-linecap="round"/>
</g>`);

svg('s_herb', `<g stroke="${INK}" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">
<path d="M18 31 C18 22 18 14 18 8" stroke="#4E9A57" stroke-width="2.2" fill="none"/>
<path d="M18 24 C12 24 9 21 9 15 C15 15 18 18 18 24z" fill="#77C66E"/>
<path d="M18 20 C24 20 27 17 27 11 C21 11 18 14 18 20z" fill="#8FD68A"/>
<path d="M18 29 C13 29 11 27 10 22 C15 22 18 24 18 29z" fill="#6BCB77"/>
</g>`);

svg('s_clover', `<g stroke="${INK}" stroke-width="1.4" stroke-linejoin="round" fill="#77C66E">
<path d="M18 17 C18 11 14 7 9 7 C9 13 13 17 18 17z"/>
<path d="M18 17 C24 17 28 13 28 7 C22 7 18 11 18 17z"/>
<path d="M18 17 C18 23 14 27 9 27 C9 21 13 17 18 17z"/>
<path d="M18 17 C24 17 28 21 28 27 C22 27 18 23 18 17z"/>
</g><path d="M18 18 C18 24 20 28 22 31" stroke="#4E9A57" stroke-width="2" fill="none" stroke-linecap="round"/>`);

(function blossom() {
  let p = '';
  for (let i = 0; i < 8; i++) {
    const a = i * 45 * Math.PI / 180, x = 18 + 8 * Math.cos(a), y = 18 + 8 * Math.sin(a);
    p += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="3.3" ry="5" fill="#FFF4C2" stroke="#F0C33C" stroke-width="1" transform="rotate(${i * 45} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
  }
  svg('s_blossom', `<g>${p}<circle cx="18" cy="18" r="4.6" fill="#FFC107"/><circle cx="18" cy="18" r="2" fill="#FFE082"/></g>`);
})();

(function sunflower() {
  let p = '';
  for (let i = 0; i < 12; i++) {
    const a = i * 30 * Math.PI / 180, x = 18 + 9 * Math.cos(a), y = 18 + 9 * Math.sin(a);
    p += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="2.6" ry="5" fill="#FFC107" stroke="#F0A500" stroke-width="0.8" transform="rotate(${i * 30 + 90} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
  }
  svg('s_sunflower', `<g>${p}<circle cx="18" cy="18" r="6" fill="#8D6E3F"/><circle cx="15.8" cy="16" r="0.9" fill="#5B4A2E"/><circle cx="20.2" cy="16.6" r="0.9" fill="#5B4A2E"/><circle cx="18" cy="20" r="0.9" fill="#5B4A2E"/></g>`);
})();

(function hibiscus() {
  let p = '';
  for (let i = 0; i < 5; i++) {
    const a = -90 + i * 72, rad = a * Math.PI / 180, x = 18 + 7 * Math.cos(rad), y = 18 + 7 * Math.sin(rad);
    p += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="4.2" ry="6.2" fill="#F26D85" stroke="#D9536D" stroke-width="1" transform="rotate(${a} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
  }
  svg('s_hibiscus', `<g>${p}<circle cx="18" cy="18" r="3.4" fill="#FFD54F"/><path d="M18 18 l3 -6" stroke="#FF8A65" stroke-width="1.6" stroke-linecap="round"/></g>`);
})();

svg('s_tulip', `<g stroke="${INK}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">
<path d="M11 8 c0 10 3 14 7 14 s7 -4 7 -14 c-2.5 2 -4 1 -7 -2 -3 3 -4.5 4 -7 2z" fill="#F26D85"/>
<path d="M18 22 V31" stroke="#4E9A57" stroke-width="2.2"/>
<path d="M18 27 C14 27 12 25 11 21 C16 21 18 23 18 27z" fill="#77C66E"/>
</g>`);

svg('s_mushroom', `<g stroke="${INK}" stroke-width="1.6" stroke-linejoin="round">
<path d="M6 18 a12 10 0 0 1 24 0 z" fill="#EF5350"/>
<path d="M14 24 h8 v3.5 a4 4 0 0 1 -8 0z" fill="#F5E6D3"/>
<circle cx="13" cy="14" r="2" fill="#fff" stroke="none"/>
<circle cx="22" cy="16" r="1.6" fill="#fff" stroke="none"/>
<circle cx="24" cy="12" r="1.2" fill="#fff" stroke="none"/>
</g>`);

svg('s_butterfly', `<g stroke="${INK}" stroke-width="1.3" stroke-linejoin="round">
<path d="M17 18 C10 6 3 8 4 14 c-1 6 6 8 13 7z" fill="#6EC1E4"/>
<path d="M19 18 C26 6 33 8 32 14 c1 6 -6 8 -13 7z" fill="#6EC1E4"/>
<path d="M17 19 C11 20 6 26 9 30 c4 3 8 -2 8 -7z" fill="#8FD0EC"/>
<path d="M19 19 C25 20 30 26 27 30 c-4 3 -8 -2 -8 -7z" fill="#8FD0EC"/>
<path d="M18 10 v18" stroke="#5B4A42" stroke-width="2" stroke-linecap="round"/>
<path d="M18 10 l-3 -4 M18 10 l3 -4" fill="none" stroke-linecap="round" stroke-width="1.2"/>
<circle cx="13" cy="13" r="1.6" fill="#fff" opacity="0.7" stroke="none"/><circle cx="23" cy="13" r="1.6" fill="#fff" opacity="0.7" stroke="none"/>
</g>`);

svg('s_bee', `<g stroke="${INK}" stroke-width="1.4" stroke-linejoin="round">
<ellipse cx="9" cy="12" rx="6" ry="4.5" fill="#DFF3FB" opacity="0.9" transform="rotate(-25 9 12)"/>
<ellipse cx="27" cy="12" rx="6" ry="4.5" fill="#DFF3FB" opacity="0.9" transform="rotate(25 27 12)"/>
<ellipse cx="18" cy="20" rx="9" ry="7" fill="#FFC107"/>
<path d="M13 14.5 C11.5 20 11.5 25.5 13 26.5 M18 13.5 v13.5 M23 14.5 C24.5 20 24.5 25.5 23 26.5" stroke="#3A2E2A" stroke-width="2.4" fill="none"/>
<circle cx="25.5" cy="18.5" r="1.2" fill="#3A2E2A" stroke="none"/>
</g>`);

svg('s_ladybug', `<g stroke="${INK}" stroke-width="1.4">
<circle cx="18" cy="20" r="11" fill="#EF5350"/>
<path d="M18 9 v22" stroke="#3A2E2A" stroke-width="1.6"/>
<ellipse cx="18" cy="9.5" rx="6" ry="4.5" fill="#3A2E2A"/>
<circle cx="13" cy="17" r="1.7" fill="#3A2E2A" stroke="none"/>
<circle cx="23" cy="17" r="1.7" fill="#3A2E2A" stroke="none"/>
<circle cx="14" cy="25" r="1.7" fill="#3A2E2A" stroke="none"/>
<circle cx="22" cy="25" r="1.7" fill="#3A2E2A" stroke="none"/>
</g><path d="M16 6 l-2 -4 M20 6 l2 -4" stroke="#3A2E2A" stroke-width="1.3" stroke-linecap="round"/>`);

svg('s_fish', `<g stroke="${INK}" stroke-width="1.5" stroke-linejoin="round">
<path d="M8 18 C12 11 22 11 28 18 C22 25 12 25 8 18z" fill="#6EC1E4"/>
<path d="M28 18 l6 -5 v10z" fill="#4FA3C7"/>
<circle cx="13" cy="16.5" r="1.5" fill="#3A2E2A" stroke="none"/>
<path d="M19 13 q2 5 0 10" fill="none" stroke="#4FA3C7" stroke-width="1.3"/>
</g>`);

svg('s_shell', `<g stroke="${INK}" stroke-width="1.3" stroke-linejoin="round">
<path d="M18 30 C8 30 6 18 11 10 C14 6 22 6 25 10 C30 18 28 30 18 30z" fill="#F7B8C4"/>
<path d="M18 29 V11 M18 29 L12 13 M18 29 L24 13 M18 29 L9 18 M18 29 L27 18" stroke="#E58AA0" stroke-width="1.1" fill="none"/>
</g>`);

svg('s_drop', `<path d="M18 4 C18 4 8 16 8 23 a10 10 0 0 0 20 0 C28 16 18 4 18 4z" fill="#6EC1E4" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/><ellipse cx="14" cy="22" rx="2.4" ry="3.4" fill="#fff" opacity="0.6"/>`);

svg('s_candy', `<g stroke="${INK}" stroke-width="1.4" stroke-linejoin="round">
<path d="M10 18 L3 12 L4 24 Z" fill="#FFD54F"/>
<path d="M26 18 L33 12 L32 24 Z" fill="#FFD54F"/>
<circle cx="18" cy="18" r="8" fill="#F26D85"/>
<path d="M13.5 13 q5 5 0 10 M22.5 13 q-5 5 0 10" stroke="#fff" stroke-width="1.5" fill="none" opacity="0.8"/>
</g>`);

svg('s_ribbon', `<g stroke="${INK}" stroke-width="1.4" stroke-linejoin="round">
<path d="M18 18 C10 10 4 10 5 15 C5 20 12 20 18 18z" fill="#F4A6C0"/>
<path d="M18 18 C26 10 32 10 31 15 C31 20 24 20 18 18z" fill="#F4A6C0"/>
<path d="M18 18 C16 24 12 28 9 30 L14 30 C16 26 18 22 18 18z" fill="#F08CAE"/>
<path d="M18 18 C20 24 24 28 27 30 L22 30 C20 26 18 22 18 18z" fill="#F08CAE"/>
<circle cx="18" cy="18" r="3" fill="#F7B8C4"/>
</g>`);

svg('s_paw', `<g fill="#B48B66"><ellipse cx="18" cy="24" rx="7" ry="6"/><ellipse cx="9" cy="15" rx="3" ry="3.8"/><ellipse cx="15" cy="11" rx="3" ry="3.8"/><ellipse cx="21" cy="11" rx="3" ry="3.8"/><ellipse cx="27" cy="15" rx="3" ry="3.8"/></g><g fill="#EFD9C4"><ellipse cx="18" cy="24.5" rx="3.6" ry="3"/></g>`);

svg('s_bubbles', `<g fill="rgba(126,200,227,0.25)" stroke="#7EC8E3" stroke-width="1.4"><circle cx="13" cy="22" r="8"/><circle cx="25" cy="13" r="5.5"/><circle cx="27" cy="24" r="3.5"/></g><g fill="#fff" opacity="0.75"><circle cx="10" cy="19" r="1.6"/><circle cx="23" cy="11" r="1.1"/></g>`);

svg('s_sunrise', `<g stroke="${INK}" stroke-width="1.3">
<path d="M4 29 h28" stroke-linecap="round"/>
<path d="M8.5 29 a9.5 9.5 0 0 1 19 0z" fill="#FFC107"/>
<g stroke="#FFB300" stroke-width="1.6" stroke-linecap="round"><path d="M18 9 v-3"/><path d="M8 13 l-2 -2"/><path d="M28 13 l2 -2"/><path d="M5 21 h-2"/><path d="M33 21 h-2"/></g>
</g>`);

svg('s_sunset', `<g stroke="${INK}" stroke-width="1.3">
<rect x="4" y="14" width="28" height="15" fill="#FFE0B2" stroke="none"/>
<circle cx="18" cy="22" r="6.5" fill="#FF8A65" stroke="none"/>
<g fill="#8D6E63" stroke="none"><rect x="5" y="23" width="5" height="6" rx="1"/><rect x="12" y="26" width="4" height="3" rx="1"/><rect x="25" y="24" width="6" height="5" rx="1"/></g>
<path d="M4 29 h28" stroke-linecap="round"/>
</g>`);

svg('s_fallen', `<g stroke="${INK}" stroke-width="1.3" stroke-linejoin="round">
<path d="M25 8 C13 8 7 15 8 25 C19 26 27 19 25 8z" fill="#E8A65D"/>
<path d="M9 24 C15 18 20 14 24 10" fill="none" stroke="#C08040" stroke-width="1.2"/>
<path d="M10 26 C4 24 3 18 6 14 C10 17 11 21 10 26z" fill="#D98C4A"/>
</g>`);

svg('s_lemon', `<g stroke="${INK}" stroke-width="1.4" stroke-linejoin="round">
<ellipse cx="18" cy="19" rx="12" ry="8.5" fill="#FFD93D" transform="rotate(-18 18 19)"/>
<path d="M7 11 q-2 -2 -1 -5 q3 1 3 4.5" fill="#FFD93D"/>
<path d="M30 27 q2 2 1 5 q-3 -1 -3 -4.5" fill="#FFD93D"/>
<path d="M11 16 q6 -3 12 0" stroke="#E6B800" stroke-width="1.2" fill="none" stroke-linecap="round"/>
</g>`);

const HEART_D = 'M18 30 C6 22 2.5 14 3.5 10.5 C4.6 6.6 10 5 13 8.5 L18 13 L23 8.5 C26 5 31.4 6.6 32.5 10.5 C33.5 14 30 22 18 30 Z';
[['s_heartpink', '#F26D85', '#F7A8BC'], ['s_heartpurple', '#B39DDB', '#D3C5EE'], ['s_heartgreen', '#77C66E', '#A9E0A2']].forEach(([n, m, hi]) => {
  svg(n, `<g stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"><path d="${HEART_D}" fill="${m}"/><ellipse cx="11" cy="11.5" rx="3" ry="2" fill="${hi}" stroke="none" opacity="0.85" transform="rotate(-30 11 11.5)"/></g>`);
});

/* ============ 人物 / 动作（简笔） ============ */
svg('p_smile', `<circle cx="18" cy="18" r="14" fill="#FFD54F" stroke="${INK}" stroke-width="1.4"/><circle cx="13" cy="15" r="1.7" fill="#3A2E2A"/><circle cx="23" cy="15" r="1.7" fill="#3A2E2A"/><path d="M12 21 q6 5 12 0" stroke="#3A2E2A" stroke-width="2" fill="none" stroke-linecap="round"/>`);

svg('p_clap', `<g stroke="${INK}" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round">
<g transform="rotate(-18 18 22)"><rect x="8.5" y="14" width="9" height="16" rx="4.5" fill="#FFCC80"/><path d="M11.5 16 v-3 M14.5 16 v-3.5 M17.5 17 v-3"/></g>
<g transform="rotate(18 18 22)"><rect x="18.5" y="14" width="9" height="16" rx="4.5" fill="#FFB74D"/><path d="M21 17 v-3 M24 16 v-3.5"/></g>
<path d="M18 6 v-2 M10 7 l-2 -2 M26 7 l2 -2" stroke="#FF8A65"/>
</g>`);

svg('p_wave', `<g stroke="${INK}" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round">
<rect x="11" y="12" width="13" height="16" rx="6" fill="#FFCC80"/>
<path d="M14 14 v-4 M17.5 13 v-5 M21 14 v-4"/>
<path d="M11.5 18 q-4 -1 -5 -5" fill="none"/>
<path d="M28 10 q3 4 2 9" stroke="#FF8A65" fill="none"/>
<path d="M31 7 q5 7 3 15" stroke="#FFB74D" fill="none"/>
</g>`);

svg('p_hand', `<g stroke="${INK}" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round">
<path d="M13 30 C10 30 9 27 9 25 V15 a2 2 0 0 1 4 0 V11 a2 2 0 0 1 4 0 V14 a2 2 0 0 1 4 0 V10 a2 2 0 0 1 4 0 V21 C25 28 22 30 18 30z" fill="#FFCC80"/>
</g>`);

svg('ui_point', `<g stroke="${INK}" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round">
<path d="M14 31 h6 V18 a2 2 0 0 0 -2 -2 V9 a2.6 2.6 0 0 0 -5.2 0 V21 c-3 0 -5 2 -5 5 l2 5z" fill="#FFCC80"/>
<path d="M20 21 a2 2 0 0 1 4 0 v5" fill="#FFCC80"/>
</g>`);

svg('p_handshake', `<g stroke="${INK}" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round">
<rect x="3.5" y="14" width="15" height="9" rx="4" fill="#FFCC80" transform="rotate(-12 11 18)"/>
<rect x="17.5" y="14" width="15" height="9" rx="4" fill="#FFB74D" transform="rotate(12 25 18)"/>
<path d="M14 15 l3 4 M18 15 l2 4 M22 15 l1 4"/>
</g>`);

svg('p_foot', `<g fill="#FFCC80" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round">
<path d="M20 8 C24 8 25 12 24 16 C23 22 22 27 17 28 C12 29 10 25 11 21 C12 17 15 15 16 11 C16.5 8.8 17.5 8 20 8z"/>
<ellipse cx="12" cy="14" rx="2" ry="2.6"/><ellipse cx="12" cy="19" rx="1.8" ry="2.3"/><ellipse cx="13" cy="23.5" rx="1.6" ry="2"/><ellipse cx="15.5" cy="26.5" rx="1.4" ry="1.7"/>
</g>`);

svg('p_brain', `<g stroke="${INK}" stroke-width="1.3" stroke-linejoin="round">
<path d="M16 6 C11 5 8 9 9 12 C6 14 6 20 9 21 C8 25 11 29 16 28 C18 30 21 30 22 28 C27 29 30 25 28 21 C31 19 30 13 27 12 C28 8 24 5 20 6 C19 5 17 5 16 6z" fill="#F4A6C0"/>
<path d="M18 7 V29 M18 12 q-4 1 -3 5 M18 12 q4 1 3 5 M18 20 q-4 1 -3 5 M18 20 q4 1 3 5" fill="none" stroke="#D9536D" stroke-width="1.1"/>
</g>`);

svg('p_speak', `<g stroke="${INK}" stroke-width="1.4" stroke-linejoin="round">
<path d="M5 9 h14 a4 4 0 0 1 4 4 v4 a4 4 0 0 1 -4 4 h-6 l-5 5 v-5 h-3 a4 4 0 0 1 -4 -4 v-4 a4 4 0 0 1 4 -4z" fill="#6EC1E4"/>
<g stroke="#fff" stroke-width="1.7" stroke-linecap="round"><path d="M9 14 h8 M9 17.5 h5"/></g>
<g stroke="#4FA3C7" stroke-width="1.6" fill="none" stroke-linecap="round"><path d="M25 12 q3 3 0 6"/><path d="M28 9 q5 6 0 12"/></g>
</g>`);

svg('p_run', `<g stroke="${INK}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none">
<circle cx="22" cy="9" r="3.2" fill="#FFCC80"/>
<path d="M20 12 L16 20 M16 20 L12 24 M16 20 L21 25 M17 15 L11 16 M17 15 L22 18"/>
<path d="M16 20 L15 28" stroke="#4FA3C7" stroke-width="2.4"/>
</g>`);

/* ============ UI 图标（线条风） ============ */
svg('ui_speaker', `<g stroke="${INK}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
<path d="M5 14 h5 l6 -5 v18 l-6 -5 h-5z" fill="#6EC1E4"/>
<path d="M22 13 a7 7 0 0 1 0 10" fill="none" stroke="#4FA3C7"/>
<path d="M25.5 10 a12 12 0 0 1 0 16" fill="none" stroke="#4FA3C7"/>
</g>`);

svg('ui_mute', `<g stroke="${INK}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
<path d="M5 14 h5 l6 -5 v18 l-6 -5 h-5z" fill="#B0BEC5"/>
<path d="M23 14 l7 8 M30 14 l-7 8" stroke="#EF5350"/>
</g>`);

(function gear() {
  let teeth = '';
  for (let i = 0; i < 8; i++) teeth += `<rect x="16.3" y="3" width="3.4" height="6" rx="1.2" fill="#90A4AE" transform="rotate(${i * 45} 18 18)"/>`;
  svg('ui_gear', `<g stroke="${INK}" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round">${teeth}<circle cx="18" cy="18" r="9.5" fill="#B0BEC5"/><circle cx="18" cy="18" r="3.6" fill="#fff"/></g>`);
})();

svg('ui_refresh', `<g stroke="${INK}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M28 18 a10 10 0 1 1 -3 -7.1" stroke="#6EC1E4"/>
<path d="M28.5 5 v6.2 h-6.2" stroke="#6EC1E4"/>
</g>`);

svg('ui_question', `<circle cx="18" cy="18" r="14" fill="#FFC107" stroke="${INK}" stroke-width="1.4"/>
<path d="M13.4 13.2 a4.6 4.6 0 1 1 5.6 5.7 c-1 .6 -1.1 1.5 -1.1 2.4" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
<circle cx="18" cy="26" r="1.9" fill="${INK}"/>`);

svg('ui_check', `<circle cx="18" cy="18" r="14" fill="#6BCB77" stroke="${INK}" stroke-width="1.4"/><path d="M10 18 l5 5 l11 -11" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`);

svg('ui_pause', `<g fill="${INK}"><rect x="11" y="9" width="4.5" height="18" rx="1.6"/><rect x="20.5" y="9" width="4.5" height="18" rx="1.6"/></g>`);

svg('ui_timer', `<g stroke="${INK}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none">
<circle cx="18" cy="20" r="11" fill="#FFF3E0"/>
<path d="M18 4.5 v3 M14 4.5 h8"/>
<path d="M18 20 V14" stroke="#FF8A65" stroke-width="2.2"/>
<circle cx="18" cy="20" r="1.6" fill="${INK}"/>
<path d="M26 9 l2 -2"/>
</g>`);

svg('ui_shield', `<g stroke="${INK}" stroke-width="2" stroke-linejoin="round">
<path d="M18 4 L30 9 V19 C30 26 18 32 18 32 C18 32 6 26 6 19 V9 Z" fill="#6EC1E4"/>
<path d="M12 18 l4 4 l8 -8" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>
</g>`);

svg('ui_dice', `<g stroke="${INK}" stroke-width="1.6"><rect x="6" y="6" width="24" height="24" rx="6" fill="#fff"/><g fill="${INK}" stroke="none"><circle cx="13" cy="13" r="2"/><circle cx="23" cy="13" r="2"/><circle cx="18" cy="18" r="2"/><circle cx="13" cy="23" r="2"/><circle cx="23" cy="23" r="2"/></g></g>`);


/* ============ 补充表情（扁平圆脸风，与既有表情统一） ============ */
svg('e_sleepy', `<circle cx="18" cy="18" r="15" fill="#FFCC4D" stroke="#E0A800" stroke-width="1.2"/><g stroke="#664500" stroke-width="2" fill="none" stroke-linecap="round"><path d="M10 16 q3 3 6 0"/><path d="M20 16 q3 3 6 0"/></g><path d="M13 23 q5 3.4 10 0" stroke="#664500" stroke-width="2" fill="none" stroke-linecap="round"/><g fill="#5C7CE0"><text x="26" y="9" font-size="7" font-family="sans-serif" font-weight="700">z</text><text x="31" y="5.5" font-size="5" font-family="sans-serif" font-weight="700">z</text></g>`);
svg('e_shy', `<circle cx="18" cy="18" r="15" fill="#FFCC4D" stroke="#E0A800" stroke-width="1.2"/><circle cx="10" cy="21" r="3" fill="#FF8C9A" opacity=".75"/><circle cx="26" cy="21" r="3" fill="#FF8C9A" opacity=".75"/><g fill="#664500"><circle cx="13" cy="15" r="1.9"/><circle cx="23" cy="15" r="1.9"/></g><path d="M14.5 23 q3.5 2.4 7 0" stroke="#664500" stroke-width="1.8" fill="none" stroke-linecap="round"/>`);
svg('e_love', `<circle cx="18" cy="18" r="15" fill="#FFCC4D" stroke="#E0A800" stroke-width="1.2"/><g fill="#E53950"><path d="M13 12.6c-1.3-1.6-4-1-4 1.2 0 1.6 2.6 3.2 4 4.2 1.4-1 4-2.6 4-4.2 0-2.2-2.7-2.8-4-1.2z"/><path d="M23 12.6c-1.3-1.6-4-1-4 1.2 0 1.6 2.6 3.2 4 4.2 1.4-1 4-2.6 4-4.2 0-2.2-2.7-2.8-4-1.2z"/></g><path d="M13 23 q5 4 10 0" stroke="#664500" stroke-width="2" fill="none" stroke-linecap="round"/>`);
/* 跳一跳：小人跃起 */
svg('p_jump', `<g stroke="#4FA3C7" stroke-width="2.4" stroke-linecap="round" fill="none"><path d="M10 27 q8 -5 16 0"/></g><g stroke="${INK}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><circle cx="18" cy="10" r="3.1" fill="#FFCC80"/><path d="M18 13.2 L18 20 M18 20 L14.5 25 M18 20 L21.5 25 M13 15 L18 16.5 M23 15 L18 16.5"/></g>`);


/* ============ 颜色配对用物件（扁平简笔） ============ */
svg('f_apple', `<g stroke="${INK}" stroke-width="1.5" stroke-linejoin="round">
<path d="M18 11c-6-4-12 1-12 8 0 7 4 12 7.5 12 1.6 0 2.7-.8 4.5-.8s2.9.8 4.5.8C26 31 30 26 30 19c0-7-6-12-12-8z" fill="#E9414A"/>
<path d="M18 11c0-3 1-5 3-6" fill="none" stroke="#6B4B2A" stroke-width="1.8"/>
<path d="M21 7c3-2 6-1 7 1-3 2-6 2-7-1z" fill="#5FA84E" stroke="none"/>
<ellipse cx="13" cy="17" rx="2.6" ry="3.4" fill="#fff" opacity=".45" stroke="none"/>
</g>`);
svg('f_banana', `<g stroke="${INK}" stroke-width="1.5" stroke-linejoin="round">
<path d="M8 9c2 12 9 19 20 18 3-.3 4-2 3-4-2-3-5-3-8-4-6-2-9-6-11-12-1-2-4-1-4 2z" fill="#FFD34D"/>
<path d="M8 9c1 13 9 21 21 19" fill="none" stroke="#E0A800" stroke-width="1.2" opacity=".7"/>
<path d="M26 22c2 .3 4 1.4 5 3" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
</g>`);
svg('f_orange', `<g stroke="${INK}" stroke-width="1.5" stroke-linejoin="round">
<circle cx="18" cy="20" r="11" fill="#FF9F43"/>
<path d="M18 9c0-3 1.5-5 4-5.5" fill="none" stroke="#6B4B2A" stroke-width="1.8" stroke-linecap="round"/>
<path d="M20 5c2.5-2 5.5-1.5 6.5.6-2.6 1.8-5.4 1.6-6.5-.6z" fill="#5FA84E" stroke="none"/>
<ellipse cx="13.5" cy="15.5" rx="2.8" ry="3.6" fill="#fff" opacity=".4" stroke="none"/>
</g>`);
svg('f_grape', `<g stroke="${INK}" stroke-width="1.4" stroke-linejoin="round">
<path d="M18 8c0-3 2-5 4-5" fill="none" stroke="#6B4B2A" stroke-width="1.8" stroke-linecap="round"/>
<g fill="#8E5BC8">
<circle cx="13" cy="13" r="4"/><circle cx="21" cy="13" r="4"/><circle cx="17" cy="18" r="4"/>
<circle cx="11" cy="20" r="4"/><circle cx="23" cy="20" r="4"/><circle cx="15" cy="25" r="4"/><circle cx="20" cy="26" r="4"/>
</g>
<circle cx="12" cy="12" r="1.2" fill="#fff" opacity=".55" stroke="none"/>
</g>`);
svg('ui_night', `<g stroke="${INK}" stroke-width="1.5" stroke-linejoin="round">
<rect x="3" y="3" width="30" height="30" rx="8" fill="#3E4C59"/>
<path d="M23 8a9 9 0 1 0 5 15 10.5 10.5 0 0 1-5-15z" fill="#FFE082"/>
<g fill="#fff" opacity=".85"><circle cx="9" cy="10" r="1"/><circle cx="13" cy="16" r=".8"/><circle cx="8" cy="22" r=".9"/></g>
</g>`);

/* ============ 珠子 / 旗帜（配合游戏内容库） ============ */
/* 珠子：纯色圆 + 高光，与 c_* 颜色块同结构（无描边） */
[['bead_r','#FF6B6B'],['bead_y','#FFD93D'],['bead_g','#6BCB77'],['bead_b','#4D96FF'],['bead_p','#BA68C8']]
  .forEach(([name,fill])=>{
    svg(name,`<circle cx="18" cy="18" r="14" fill="${fill}"/>`+
      `<ellipse cx="12.5" cy="12" rx="4.2" ry="2.8" fill="#fff" opacity="0.5" transform="rotate(-25 12.5 12)"/>`);
  });

/* 终点小旗（控笔/描一描的结束标记） */
svg('ui_flag', `<g stroke="${INK}" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">
<path d="M10 4v28" fill="none"/>
<path d="M10 6h17l-4 6 4 6H10z" fill="#FF8A65"/>
<path d="M10 6h17l-4 6h-13z" fill="#FFAB91" stroke="none"/>
</g>`);

/* ============ 乐器（敲一敲玩法） ============ */
svg('ins_drum', `<g stroke="${INK}" stroke-width="1.6" stroke-linejoin="round">
<path d="M5 12v10c0 4.5 5.8 8 13 8s13-3.5 13-8V12" fill="#D9534F"/>
<ellipse cx="18" cy="12" rx="13" ry="7.4" fill="#FBF3E8"/>
<ellipse cx="18" cy="12" rx="13" ry="7.4" fill="none"/>
<path d="M6.5 14.5l3.4 2.6 3.4-2.6 3.4 2.6 3.4-2.6 3.4 2.6 3.4-2.6" fill="none" stroke-width="1.2"/>
<path d="M9 22l1.6 2.2M27 22l-1.6 2.2" fill="none" stroke-width="1.2" stroke-linecap="round"/>
</g>`);

svg('ins_bell', `<g stroke="${INK}" stroke-width="1.6" stroke-linejoin="round">
<path d="M18 6.5a2.2 2.2 0 0 1 2.2 2.2v1.1c3.6 1 6.3 4.1 6.3 7.9v5l2 3H7.5l2-3v-5c0-3.8 2.7-6.9 6.3-7.9V8.7A2.2 2.2 0 0 1 18 6.5z" fill="#FFC94D"/>
<path d="M11.5 19.7h13" fill="none" stroke-width="1.2"/>
<circle cx="18" cy="27.6" r="2.5" fill="#E0A800"/>
<circle cx="18" cy="5" r="1.8" fill="#E0A800"/>
</g>`);

svg('ins_xylophone', `<g stroke="${INK}" stroke-width="1.5" stroke-linejoin="round">
<rect x="5" y="8" width="26" height="4.2" rx="2.1" fill="#FF8A65"/>
<rect x="5" y="15" width="26" height="4.2" rx="2.1" fill="#FFD54F"/>
<rect x="5" y="22" width="26" height="4.2" rx="2.1" fill="#6BCB77"/>
<rect x="5" y="29" width="26" height="4.2" rx="2.1" fill="#4D96FF"/>
<g fill="none" stroke-width="1.1"><path d="M9 10.1v24M27 10.1v24"/></g>
</g>`);

svg('ins_maraca', `<g stroke="${INK}" stroke-width="1.6" stroke-linejoin="round">
<rect x="15.8" y="18" width="4.4" height="13.5" rx="2.2" fill="#C9A27E"/>
<ellipse cx="18" cy="12" rx="8.6" ry="8.8" fill="#FFB74D"/>
<path d="M11 9.2c4 1.6 10 1.6 14 0M10.4 13c4.6 1.8 10.6 1.8 15.2 0" fill="none" stroke-width="1.1"/>
<path d="M18 3.4v2.2" fill="none" stroke-width="1.4" stroke-linecap="round"/>
</g>`);

svg('ins_triangle', `<g stroke="${INK}" stroke-width="1.6" stroke-linejoin="round">
<path d="M18 6.5L30 28H6z" fill="none" stroke-width="3.4"/>
<path d="M18 6.5L30 28H6z" fill="#FFF3C4" opacity=".9" stroke="none"/>
<circle cx="18" cy="6.5" r="1.6" fill="#E0A800"/>
<path d="M24 9l5-4" fill="none" stroke-width="2.2" stroke-linecap="round"/>
</g>`);

svg('ins_woodblock', `<g stroke="${INK}" stroke-width="1.6" stroke-linejoin="round">
<rect x="5" y="13" width="26" height="15" rx="5.5" fill="#C9A27E"/>
<path d="M12 20.5h12" fill="none" stroke-width="2.4" stroke-linecap="round"/>
<path d="M25 7l6-3" fill="none" stroke-width="2.6" stroke-linecap="round"/>
<circle cx="24.5" cy="7.6" r="2.2" fill="#8D6E63" stroke-width="1.3"/>
</g>`);

/* ============ 除夕物件（点一点玩法） ============ */
svg('cj_lantern', `<g stroke="${INK}" stroke-width="1.6" stroke-linejoin="round">
<path d="M18 2.5v3" fill="none" stroke-width="1.4" stroke-linecap="round"/>
<rect x="10" y="5" width="16" height="3.4" rx="1.7" fill="#E0A800"/>
<ellipse cx="18" cy="17.5" rx="10.5" ry="9.4" fill="#E53935"/>
<path d="M12.5 10.6c3.6 1.8 7.4 1.8 11 0" fill="none" stroke-width="1.1" opacity=".55"/>
<rect x="10" y="26.2" width="16" height="3.2" rx="1.6" fill="#E0A800"/>
<path d="M18 29.4v4.2M15.6 33.6h4.8" fill="none" stroke="#E0A800" stroke-width="1.6" stroke-linecap="round"/>
<path d="M14 14.5c0-2 1.8-3.4 4-3.4" fill="none" stroke="#FFCDD2" stroke-width="1.6" stroke-linecap="round" opacity=".9"/>
</g>`);

svg('cj_firecracker', `<g stroke="${INK}" stroke-width="1.5" stroke-linejoin="round">
<rect x="15.4" y="10" width="6" height="22" rx="2.4" fill="#E53935"/>
<path d="M18 10V6" fill="none" stroke-width="1.4" stroke-linecap="round"/>
<path d="M18 6l2.6-2.4M18 6l-2.6-2.4M18 6V3" fill="none" stroke="#FFB300" stroke-width="1.5" stroke-linecap="round"/>
<rect x="8.6" y="14.5" width="5.4" height="9" rx="2" fill="#EF5350" transform="rotate(-16 11.3 19)"/>
<rect x="22" y="14.5" width="5.4" height="9" rx="2" fill="#EF5350" transform="rotate(16 24.7 19)"/>
<path d="M15.4 16.4h6M15.4 21h6M15.4 25.6h6" fill="none" stroke="#FFCDD2" stroke-width="1.1" opacity=".8"/>
</g>`);

svg('cj_redpacket', `<g stroke="${INK}" stroke-width="1.6" stroke-linejoin="round">
<rect x="7.5" y="4.5" width="21" height="27" rx="3.2" fill="#E53935"/>
<path d="M7.5 11.5c4.2 2 16.8 2 21 0" fill="none" stroke-width="1.3" opacity=".85"/>
<circle cx="18" cy="19" r="4.4" fill="#FFD54F"/>
<path d="M16.2 19h3.6M18 17.2v3.6" fill="none" stroke="#C62828" stroke-width="1.5" stroke-linecap="round"/>
<path d="M11 8.4c0-1.4 1.2-2.4 2.8-2.4" fill="none" stroke="#FFCDD2" stroke-width="1.4" stroke-linecap="round" opacity=".9"/>
</g>`);

svg('cj_dumpling', `<g stroke="${INK}" stroke-width="1.6" stroke-linejoin="round">
<path d="M5.5 19c0-6 3-11.5 12.5-11.5S30.5 13 30.5 19c0 5.4-4.6 9-12.5 9S5.5 24.4 5.5 19z" fill="#FBF3E8"/>
<path d="M9.5 15.2c.9-2.4 2.6-3.8 4.6-3.8 1.2 0 1.2 1.2 0 1.8-1.6.8-2.6 1.8-3 3.4-.4 1.4-1.9 1-1.6-1.4z" fill="#EFE0D3" stroke="none"/>
<path d="M8 19.6c2.4 2.2 6.2 3.4 10 3.4s7.6-1.2 10-3.4" fill="none" stroke-width="1.3" opacity=".7"/>
<path d="M13 12.2c-1.2.8-2 2-2.2 3.4M23 12.2c1.2.8 2 2 2.2 3.4" fill="none" stroke-width="1.1" opacity=".55"/>
</g>`);

svg('cj_fish', `<g stroke="${INK}" stroke-width="1.6" stroke-linejoin="round">
<path d="M22.5 18c0-5-4.4-9-9.8-9-3.4 0-6.4 1.8-8.2 4.6L1.8 10.8c-.8-.4-1.4.2-1.2 1 1 4.4 1 8.2 0 12.6-.2.8.4 1.4 1.2 1l2.7-2.8C6.3 25.4 9.3 27 12.7 27c5.4 0 9.8-4 9.8-9z" fill="#FF8A65"/>
<circle cx="9.6" cy="15.4" r="1.8" fill="#3A2E2A" stroke="none"/>
<circle cx="10.2" cy="14.8" r=".6" fill="#fff" stroke="none"/>
<path d="M15 13.4c1.8 2 1.8 5.2 0 7.2" fill="none" stroke-width="1.2" opacity=".7"/>
<path d="M23.4 18c.6-1.4 1.6-2.4 2.8-2.8M23.4 18c.6 1.4 1.6 2.4 2.8 2.8" fill="none" stroke-width="1.2" opacity=".5"/>
</g>`);

svg('cj_firework', `<g stroke="${INK}" stroke-width="1.5" stroke-linejoin="round">
<g stroke="#FFB300" stroke-width="1.7" stroke-linecap="round" fill="none">
<path d="M18 18V5M18 18v13M18 18H5M18 18h13"/>
<path d="M18 18L8.8 8.8M18 18l9.2 9.2M18 18L27.2 8.8M18 18l-9.2 9.2"/>
</g>
<g stroke="none"><circle cx="18" cy="4.4" r="2.1" fill="#FF7043"/><circle cx="18" cy="31.6" r="2.1" fill="#4DD0E1"/>
<circle cx="4.4" cy="18" r="2.1" fill="#6BCB77"/><circle cx="31.6" cy="18" r="2.1" fill="#FFD54F"/>
<circle cx="7.6" cy="7.6" r="1.9" fill="#BA68C8"/><circle cx="28.4" cy="28.4" r="1.9" fill="#FF80AB"/>
<circle cx="28.4" cy="7.6" r="1.9" fill="#4D96FF"/><circle cx="7.6" cy="28.4" r="1.9" fill="#FFD54F"/>
<circle cx="18" cy="18" r="3.2" fill="#FFF3C4"/></g>
</g>`);

svg('cj_tanghulu', `<g stroke="${INK}" stroke-width="1.5" stroke-linejoin="round">
<path d="M18 9.5v25" fill="none" stroke="#8D6E63" stroke-width="2.4" stroke-linecap="round"/>
<circle cx="18" cy="10.5" r="4.6" fill="#E53935"/>
<circle cx="18" cy="19" r="5" fill="#E53935"/>
<circle cx="18" cy="28" r="5.4" fill="#E53935"/>
<g fill="#FFCDD2" stroke="none"><circle cx="16.2" cy="8.8" r="1.3"/><circle cx="16" cy="17.2" r="1.5"/><circle cx="15.8" cy="26" r="1.6"/></g>
</g>`);

svg('cj_orange', `<g stroke="${INK}" stroke-width="1.6" stroke-linejoin="round">
<circle cx="18" cy="20" r="13" fill="#FF9F43"/>
<path d="M18 7.4c0-2.6 1.8-4.4 4.4-4.8.5 0 .9.4.8.9-.3 2.6-2 4.3-4.5 4.6z" fill="#6BCB77"/>
<path d="M18 7.6v3.8" fill="none" stroke="#8D6E63" stroke-width="1.8" stroke-linecap="round"/>
<path d="M11 13.4c2-2.2 5-3.2 7.8-2.8" fill="none" stroke="#FFF3E0" stroke-width="1.6" stroke-linecap="round" opacity=".85"/>
<g stroke="#E8892B" stroke-width="1.1" opacity=".65" fill="none"><path d="M8.6 24c2.6 3 6 4.6 9.4 4.6"/></g>
</g>`);

/* ============ 写盘 ============ */
let n = 0;
for (const [name, body] of Object.entries(out)) {
  fs.writeFileSync(path.join(dir, name + '.svg'), body);
  n++;
}
console.log(`✅ 生成 ${n} 个 SVG 到 assets/emoji/`);
console.log(Object.keys(out).join(', '));