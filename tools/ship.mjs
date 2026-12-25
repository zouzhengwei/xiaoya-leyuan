#!/usr/bin/env node
// 一键发布：回归 → 构建 → 提交 → 推送 → GitHub Actions 自动部署 Pages
// 用法：node tools/ship.mjs [本次改动说明]
import { execFileSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
process.chdir(root);
const run = (cmd, args, opts = {}) => execFileSync(cmd, args, { stdio: 'inherit', ...opts });

const note = process.argv.slice(2).join(' ').trim();
run(process.execPath, ['tools/build.mjs']);
const { version } = JSON.parse(fs.readFileSync('dist/version.json', 'utf8'));
run('git', ['add', '-A']);
let changed = true;
try { execFileSync('git', ['diff', '--cached', '--quiet'], { stdio: 'ignore' }); changed = false; } catch (e) {}
if (changed) {
  run('git', ['commit', '-m', `release ${version}${note ? ' · ' + note : ''}`]);
  run('git', ['push', 'origin', 'HEAD']);
  console.log('\n🚀 已推送，GitHub Actions 正在部署…');
} else {
  console.log('\n✅ 源码无变化，跳过提交（当前版本 ' + version + '）');
}
console.log('   仓库   : https://github.com/zouzhengwei/xiaoya-leyuan/actions');
console.log('   访问   : https://zouzhengwei.github.io/xiaoya-leyuan/');
console.log('   版本号 : ' + version + '\n');
