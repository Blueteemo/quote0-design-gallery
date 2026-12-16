# Codex + MiniMax 额度卡

[返回设计合集](../../README.md)

![Codex + MiniMax 额度卡的 3 倍预览](preview-3x.png)

用大号百分比显示剩余额度，下方进度条等长，倒计时靠右。5 小时额度显示小时和分钟，周额度显示天和小时。图中的 72%、46%、88%、65% 是演示数据。

[原尺寸 PNG（296 × 152）](quote0.png)

## 复现效果

在仓库根目录运行：

```sh
python3 -m pip install -r designs/dual-quota/requirements.txt
python3 designs/dual-quota/render.py designs/dual-quota/example.json quota.png
```

`quota.png` 的黑白像素与原图一致。末尾加 `--scale 3` 可导出三倍预览。运行脚本无需登录或连接设备。

## 修改设计

- 改 [example.json](example.json) 里的时刻、额度百分比和距离重置的秒数。
- 在像素编辑器打开 [backplate.png](backplate.png)，修改固定图标、标签和分隔线。保留 296 × 152 画布。
- 在 [render.py](render.py) 里调整动态数字和进度条的位置。

## 来源与授权

- 界面参考 [Vibe Usage Quote/0](https://github.com/zzzhizhia/vibe-usage-quote0)，见 [MIT 许可](../../THIRD-PARTY-NOTICES.txt)。
- 小字采用[融合像素字体](https://github.com/TakWolf/fusion-pixel-font)的点阵字形，大号百分比改自 [Terminus Font](https://terminus-font.sourceforge.net/)。只保留用到的点阵，不附字体安装包。见[融合像素授权](LICENSE-Fusion-Pixel-OFL.txt)和 [Terminus 授权](LICENSE-Terminus-OFL.txt)。
- 品牌标识权利归各自权利人。这不是官方作品。
