# Quote/0 设计合集

给 Quote/0 黑白墨水屏做的小作品。每件保留 296 × 152 原图、3 倍无插值预览，以及可编辑的定稿源稿。都可以离线复现，不需要账户或设备。有满意的新设计就加一件，不用跟着发版。

## Codex + MiniMax 额度卡

![Codex + MiniMax 额度卡，3 倍像素预览](designs/dual-quota/preview-3x.png)

先读大号百分比，再看各自的进度条和重置倒计时。5 小时用小时和分钟，周额度用天和小时。图中 72%、46%、88%、65% 均为示例，不是实际账户数据。

[下载 296 × 152 原图](designs/dual-quota/quote0.png) · 设计参考：[Vibe Usage Quote/0](https://github.com/zzzhizhia/vibe-usage-quote0) · [参考项目许可](THIRD-PARTY-NOTICES.txt)

**编辑与复现。** 修改 [示例数据](designs/dual-quota/example.json) 里的时间、百分比和重置秒数；固定图标和文字在 [底图](designs/dual-quota/backplate.png) 上，可用像素编辑器调整。[绘图脚本](designs/dual-quota/render.py) 负责数字、进度条和位置，不联网。

在仓库根目录运行：

```sh
python3 -m pip install -r designs/dual-quota/requirements.txt
python3 designs/dual-quota/render.py designs/dual-quota/example.json quota.png
```

另加 `--scale 3` 就能生成放大预览。用示例数据导出的画面与上方定稿逐像素一致。

小字使用[融合像素字体](https://github.com/TakWolf/fusion-pixel-font)的点阵字形，大号百分比改自 [Terminus Font](https://terminus-font.sourceforge.net/)。这里仅保留用到的点阵，不附字体安装包。[融合像素授权](designs/dual-quota/LICENSE-Fusion-Pixel-OFL.txt) · [Terminus 授权](designs/dual-quota/LICENSE-Terminus-OFL.txt)

## 世界线变动率计

![像素辉光管显示世界线变动率 1.048596，3 倍像素预览](designs/divergence-meter/preview-3x.png)

受《命运石之门》启发的静态装饰卡。把辉光管、弯丝数字和机械面板画成黑白点阵，保留带底横的 1 和独立的小数点。

[下载 296 × 152 原图](designs/divergence-meter/quote0.png) · [分层 SVG](designs/divergence-meter/source.svg)

**编辑与复现。** 在 Inkscape 的「图层和对象」里，可分别调整每个数字、小数点、玻璃管、底座和外框。SVG 由 B 版定稿按像素重建，不需要安装字体。导出整页，保持 296 × 152：

```sh
inkscape designs/divergence-meter/source.svg --export-area-page --export-filename=divergence.png
```

导出的黑白像素与 B 版定稿一致。

---

本合集只收录设计与离线出图所需文件，不含实时数据、自动推屏、账户配置或凭据。品牌标识与原作相关权利归各自权利人；这不是官方作品。
