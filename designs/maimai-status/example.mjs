import { writeFile } from 'node:fs/promises';
import { renderMaimai } from './renderer.mjs';

// 展示用数据和固定时钟，不读取网络，也不是某时的实际服务器状态。
const timestamp = '2026-12-16T04:20:00Z';
const sample = {
  timestamp, verdict: 'normal', latency: {current_ms: 42},
  services: [
    ['net', 32], ['aime', 42], ['title', 36],
    ['member', 51], ['qr', 45], ['bl', 38],
  ].map(([key, latency]) => ({key, latency, state: 'ok'})),
};
await writeFile(new URL('quote0.png', import.meta.url),
                await renderMaimai(sample, new Date(timestamp)));
