# 舞萌 DX 服务器状态卡

![舞萌 DX 状态卡示例](preview-3x.png)

给 Quote/0 的 296 × 152 黑白屏做的状态卡。上方显示总体状态和延迟，下方按两行列出 NET、会员、标题、公众号、二维码和计费。图中读数是示例，不代表实时状态。

## 编辑与复现

1. 使用 Node.js 22 或更高版本，不需要安装依赖。
2. 用 `node example.mjs` 生成两张原尺寸的 1 位黑白 PNG：`quote0.png`（正常封面）和 `quote0-abnormal.png`（异常样例）。
3. 修改 [example.mjs](example.mjs) 可换示例数据；修改 [renderer.mjs](renderer.mjs) 可调布局、图标、字距和点阵。要做放大预览，请用最近邻缩放，避免把像素边缘变糊。

[下载原尺寸 PNG](quote0.png)

## 正常与异常对照

[查看完整定稿对照（3×）](final-comparison.png) ｜ [下载异常原尺寸 PNG](quote0-abnormal.png)

对照图采用固定模拟数据。异常标签黑底向下多留 1 像素，避免白字底笔贴边；正常布局不变。

## 来源与授权

- 状态字段参考 Chongxi 的 [isMaiDown](https://mai.chongxi.us/docs/api-reference/status)，示例不请求其接口。
- 小字取自 [融合像素字体](https://github.com/TakWolf/fusion-pixel-font)，大数字点阵参考 [Terminus Font](https://terminus-font.sourceforge.net/) 后调整。字形素材各自遵循 [融合像素 OFL](OFL-Fusion-Pixel.txt) 和 [Terminus OFL](OFL-Terminus.txt)。
- 这里只提供离线设计源稿，不包含定时任务、推送代码、设备配置或账户授权。
