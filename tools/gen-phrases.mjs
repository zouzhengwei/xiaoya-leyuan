#!/usr/bin/env node
// P3：把固定引导语用 macOS 自带中文语音预生成为本地 MP3（离线可用，替代运行时 speechSynthesis）
// 用法：node tools/gen-phrases.mjs   （仅在 macOS 上运行；产物提交进 assets/audio/phrases/）
import fs from 'fs';
import os from 'os';
import path from 'path';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
process.chdir(root);

const VOICE = process.env.XYDY_VOICE || 'Tingting';
const RATE = process.env.XYDY_RATE || '172';

// id → 文本；必须与 index.html 里 AudioManager.CLIPS 的 key（norm 归一化后的文本）一一对应
const PHRASES = [
  ['animal_intro', '听声音，找动物。先听一听是什么在叫，再点出正在叫的小动物。准备好了，点开始！'],
  ['animal_again', '再听一次，是什么在叫呀？'],
  ['number_ducks', '点一点小鸭子，数一数有几只'],
  ['beads_intro', '看上面的颜色，把珠子一颗一颗穿上去'],
  ['pen_intro', '从手指这里开始，沿着灰线慢慢描，越直越好'],
  ['seek_intro', '先点上面的卡片，翻开看看要找谁'],
  ['drag_hint', '按住这里，拖到右边'],
  ['click_hint', '点这里试试']
];

const outDir = 'assets/audio/phrases';
fs.mkdirSync(outDir, { recursive: true });
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'xydy-say-'));

for (const [id, text] of PHRASES) {
  const aiff = path.join(tmp, id + '.aiff');
  const mp3 = path.join(outDir, id + '.mp3');
  execFileSync('say', ['-v', VOICE, '-r', RATE, '-o', aiff, text], { stdio: 'inherit' });
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', aiff, '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', '24000', '-ac', '1', '-codec:a', 'libmp3lame', '-b:a', '48k', mp3], { stdio: 'inherit' });
  const dur = execFileSync('afinfo', [mp3]).toString().match(/estimated duration: ([\d.]+)/);
  console.log(id.padEnd(14), (fs.statSync(mp3).size / 1024).toFixed(1) + ' KB', dur ? dur[1] + 's' : '');
}
fs.rmSync(tmp, { recursive: true, force: true });
console.log('phrases generated →', outDir);
