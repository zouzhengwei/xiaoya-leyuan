# 动物真实音效（可选增强）

## 用法

把音效文件放进本目录，**文件名 = 动物 id**，刷新页面即生效（无需改代码）：

```
assets/audio/animals/dog.mp3      小狗
assets/audio/animals/cat.mp3      小猫
assets/audio/animals/chick.mp3    小鸡
assets/audio/animals/cow.mp3      小牛
assets/audio/animals/frog.mp3     青蛙
assets/audio/animals/duck.mp3     小鸭
assets/audio/animals/bear.mp3     小熊
assets/audio/animals/rabbit.mp3   小兔
```

支持的扩展名：`.mp3` `.ogg` `.m4a` `.wav`（代码会依次尝试，取第一个能播放的）。

## 优先级

1. **本目录的本地文件** ← 最高优先，可离线
2. 后台为单个动物指定的音频 URL
3. **合成音**（内置，无需任何文件，零授权风险）

没有放文件时，会自动回落到合成音，功能不受影响。

## 授权要求（重要）

本目录**只应放入零授权义务的素材**：

| 许可证 | 能否用 | 说明 |
|---|---|---|
| **CC0 / 公有领域** | ✅ 推荐 | 无需署名，可商用 |
| **Open Government Licence（如 BBC）** | ✅ 可用 | 商用免费，建议保留来源记录 |
| CC-BY | ⚠️ 可用但**必须署名** | 需在本文件下方登记作者 |
| CC-BY-NC / NC-SA | ❌ 不要用 | 禁止商用 |

## 素材登记

放入文件后，请在下表补一行，便于日后追溯：

| 文件 | 动物 | 来源 | 作者 | 许可证 |
|---|---|---|---|---|
| （示例）dog.mp3 | 小狗 | freesound.org/s/xxxxx | someone | CC0 1.0 |
