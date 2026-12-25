# 本地 vendored 三方库清单（P0）

> 所有三方库以**本地文件**方式引入（`libs/`），不依赖 CDN/外链，离线可用、幼儿场景更稳。
> 引入日期：2026-12-20。升级时同步更新本清单与文件名。

| 库 | 文件 | 版本 | License | 来源 | 用途 |
|---|---|---|---|---|---|
| anime.js | `libs/anime.min.js` | 3.2.2 | MIT | https://cdn.jsdelivr.net/npm/animejs@3.2.2/lib/anime.min.js | 交互动画（入场/庆祝/反馈/抖动） |
| interact.js | `libs/interact.min.js` | 1.10.27 | MIT | https://cdn.jsdelivr.net/npm/interactjs@1.10.27/dist/interact.min.js | 拖拽/多指触控/吸附对齐 |

## 约定
- 新增库：下载 min 版到 `libs/`，在此登记版本+License+来源。
- 页面引入顺序：先 `libs/*.js`，再业务 `<script>`。
- 资源目录：`assets/audio/`（音频）、`assets/emoji/`（SVG 图形）、`assets/fonts/`（字体，如霞鹜文楷）。
- 商用前对每个库复核仓库 `LICENSE` 文件（尤其标注 NOASSERTION 的）。

## P3 追加（2026-12-20）
| 库 | 文件 | 版本 | License | 来源 | 用途 |
|---|---|---|---|---|---|
| Hanzi Writer | `libs/hanzi-writer.min.js` | 3.5.x | MIT | https://cdn.jsdelivr.net/npm/hanzi-writer@3.5.0/dist/hanzi-writer.min.js | 汉字笔顺动画 / 描红判分（离线） |
| 汉字笔顺数据 | `libs/hanzi-data.js` | hanzi-writer-data@2.0.1 | MIT + Arphic Public License(字形数据) | https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0.1/ | 本地汉字笔画数据（window.HANZI_DATA），无需联网 |
