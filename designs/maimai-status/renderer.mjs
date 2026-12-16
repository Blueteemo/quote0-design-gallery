// Native Quote/0 maimai renderer. Glyphs are embedded from glyph-atlas.json.
// Small text: Fusion Pixel 12px; large digits: approved Terminus-derived masks.
// 296×152 grayscale PNG, one bit per pixel. No external dependencies or fetches.
const MAI_GLYPHS = {"size":[296,152],"encoding":"MSB-first 1bpp packed rows; 1 denotes glyph ink","staticMasks":{"NET":[21,9,"hfv4xQBApQBApQBAlfBAlQBAjQBAjQBAhfhA"],"ms":[13,6,"7HCSiJJgkhCSiJJw"],"一切正常":[47,11,"AAT+/+JIAAQiBA/+AAQiBAgCAAciBAv6AAwiJAII/+QiJ8P4AAQiJABAAAUiJAf8AAZCJAREAARCJARMAACM/+BA"],"中断":[23,11,"BAkGBA14/+ughCkghC/+hCkk/+ukBA1kBAkkBAgkBA/E"],"二维码":[35,11,"AARQ98B/xEggQAAI/iJAAAqIQkAADf5yQAAEiNPgAAiIUCAADv5QIAAAiFeg/+KIcCAADP4BwA=="],"会员":[23,11,"BAP4CgIIMYP4wGAAP4f8AAQEAARE/+REEACgIIMYf0wG"],"公众号":[35,11,"EQBAP4ARAKAggCCDGCCAIIwGP4BAQRAAAIghEP/gCAEQEAAQgqgfgBCCqACAI0REAIB8SIIHAA=="],"延迟高":[35,11,"4Oj8BAAvBIT/4EEAhCCAgQD8P4Dp7IAAACkEkP/gqQSIgCCpBQSfIE/lApEgYAoAnyCf6f6AYA=="],"总体延迟":[47,11,"IIIg4Oj8EQIgLwSEf8X+QQCEQEQggQD8QExw6eyAf8SoKQSQAASoqQSIVEUkqQUEUib6T+UCkKQgYAoAD4Qgn+n+"],"恢复中":[35,11,"JAQABAAv5/4EAKQKBP/gtIP8hCCkogSEIKWj/IQgJsCA/+AkgfwEACSHCAQAKUDwBAAmLw4EAA=="],"数据来源于 isMaiDown by Chongxi":[185,12,"lQT+BAn+f8AAAAAAAAAAAAAAAAAAAAAAWQSCf8UQBAAQCCATwAAAAQAAHIAAAAEA/e6CBAF8BAAACCACIAAAAQAAIoAAAAAAMkT+JIlEBAAADGACEAAAAQAAQIAAAAAAWUSIFQV8BAAxzGcyE5JWAeRAQLHLHosAlUb+/+FE/+ASKqCSFFJZARRAQMosolEAIUyIDgF8BAARiqeSFFVRARRAQIoooiEA/US+FQUQBAAQSSiSFFVRARKAQIoooiEAJISiJIVUBAASKSiSJEiRARKAIoooolEAOUSixGlSBAA5ySe7w4iRAeEAHInInouAxi0+BAqyHAAAAAAAAAAAAAEAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAYAAAAAHAAA"],"无数据":[35,11,"f8lQT+AEBZBIIAQP3uggBAMkT+D/5ZRIgAoJVG/gCgIUyIASD9RL4BIiSEogIiOUSiDD7GLT4A=="],"无读数":[35,11,"f8gQlQAEBPxZAAQAEP3gBAH+MkD/7EJZQAoFKJVACgSIIUASBf79QBIkECSAIiZkOUDD5YLGIA=="],"暂无数据":[47,11,"IGf8lQT++4BAWQSCQgBA/e6Co+BAMkT++k/+WUSIJECglUb+f8CgIUyIQEEg/US+f8EiJISiQEIiOUSif8w+xi0+"],"服务中断":[47,11,"e+EABAkGSiH4BA14SiII/+ugeu0QhCkgSgDghC/+S+8ehCkkeyCA/+ukSqf8BA1kSkCEBAkkSqEEBAgkmy4YBA/E"],"服务器状态":[59,11,"e+EAe8IUBABKIfhKQhL/4EoiCEpKEAoAeu0Qe8b+EQBKAOAFAhAogEvvHv/iKMRgeyCAIIIoAABKp/z75ihUQEpAhEpKRFIgSqEESkJEkKCbLhh7woIPgA=="],"标题":[23,11,"J8++IAiI8A++L+iiIQ+qYQAqdU+IpSIUJSuiKS4AIwn+"],"正在恢复":[47,11,"/+CAJAQABA/+L+f+BACApAoEBAEQtIP8JAEQpKIEJ8IQpaP8JAb+JsCAJAoQJIH8JAIQJIcIJAIQKUDw/+L+Ji8O"],"维护中":[35,11,"RQIQBABEgggEAI/vfv/gqIJChCDf4kKEIEiDfoQgiI5A/+Dv4kAEAAiCQAQAKIJABADP7oAEAA=="],"舞萌 DX":[44,11,"QAEQAAAAf+/+A8QQqoEQAiIg/+AAAhIgKo9+AhFA/+lCAhCAQI9+AhFAf+lCAhIgqol+AiIgE+9CA8QQ4ICGAAAA"],"计费":[23,11,"QQEgIQ/8AQEkAQ/+z+kiQQ/+QQQEQQREUQREYQGwQQ4O"],"部分异常":[47,11,"EeEQf8JIfSEQQE/+ASIIf8gCRUIIQAv6KUQEQCII/yv6P+P4ASCIEIBAfSCI/+f8RcEIEIRERQIIIIRMfQwwwIBA"]},"clockGlyphs":{" ":[6,24,"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"],"0":[6,24,"AAAAAABwiIiYqMiIiHAAAAAAAAAAAAAA"],"1":[6,24,"AAAAAAAgYCAgICAgIHAAAAAAAAAAAAAA"],"2":[6,24,"AAAAAABwiAgIECBAgPgAAAAAAAAAAAAA"],"3":[6,24,"AAAAAABwiAgIMAgIiHAAAAAAAAAAAAAA"],"4":[6,24,"AAAAAAAQMDBQUJD4EBAAAAAAAAAAAAAA"],"5":[6,24,"AAAAAAD4gICA8AgIiHAAAAAAAAAAAAAA"],"6":[6,24,"AAAAAABwiICA8IiIiHAAAAAAAAAAAAAA"],"7":[6,24,"AAAAAAD4CAgQECAgICAAAAAAAAAAAAAA"],"8":[6,24,"AAAAAABwiIiIcIiIiHAAAAAAAAAAAAAA"],"9":[6,24,"AAAAAABwiIiIeAgIiHAAAAAAAAAAAAAA"],":":[4,24,"AAAAAAAAAEAAAAAAQAAAAAAAAAAAAAAA"],"取":[12,24,"AAAAAAAAAAD8AEvgeiBKIEogeiBJQElAXIDpQAogAAAAAAAAAAAAAAAAAAAAAAAA"],"读":[12,24,"AAAAAAAAAACBAE/AAQAf4MQgUoBIgF/gQQBmQFggAAAAAAAAAAAAAAAAAAAAAAAA"]},"numberPoints":{"0":[10,[[2,-11],[3,-11],[4,-11],[5,-11],[6,-11],[7,-11],[1,-10],[2,-10],[7,-10],[8,-10],[1,-9],[2,-9],[7,-9],[8,-9],[1,-8],[2,-8],[6,-8],[7,-8],[8,-8],[1,-7],[2,-7],[5,-7],[6,-7],[7,-7],[8,-7],[1,-6],[2,-6],[4,-6],[5,-6],[7,-6],[8,-6],[1,-5],[2,-5],[3,-5],[4,-5],[7,-5],[8,-5],[1,-4],[2,-4],[3,-4],[7,-4],[8,-4],[1,-3],[2,-3],[7,-3],[8,-3],[1,-2],[2,-2],[7,-2],[8,-2],[1,-1],[2,-1],[7,-1],[8,-1],[2,0],[3,0],[4,0],[5,0],[6,0],[7,0],[3,-1],[4,-1],[5,-1],[6,-1],[3,-10],[4,-10],[5,-10],[6,-10]]],"1":[10,[[4,-11],[5,-11],[3,-10],[4,-10],[5,-10],[2,-9],[3,-9],[4,-9],[5,-9],[4,-8],[5,-8],[4,-7],[5,-7],[4,-6],[5,-6],[4,-5],[5,-5],[4,-4],[5,-4],[4,-3],[5,-3],[4,-2],[5,-2],[4,-1],[5,-1],[2,0],[3,0],[4,0],[5,0],[6,0],[7,0],[2,-1],[3,-1],[6,-1],[7,-1]]],"2":[10,[[2,-11],[3,-11],[4,-11],[5,-11],[6,-11],[7,-11],[1,-10],[2,-10],[7,-10],[8,-10],[1,-9],[2,-9],[7,-9],[8,-9],[1,-8],[2,-8],[7,-8],[8,-8],[7,-7],[8,-7],[6,-6],[7,-6],[5,-5],[6,-5],[4,-4],[5,-4],[3,-3],[4,-3],[2,-2],[3,-2],[1,-1],[2,-1],[1,0],[2,0],[3,0],[4,0],[5,0],[6,0],[7,0],[8,0],[3,-1],[4,-1],[5,-1],[6,-1],[7,-1],[8,-1],[3,-10],[4,-10],[5,-10],[6,-10]]],"3":[10,[[2,-11],[3,-11],[4,-11],[5,-11],[6,-11],[7,-11],[1,-10],[2,-10],[7,-10],[8,-10],[1,-9],[2,-9],[7,-9],[8,-9],[7,-8],[8,-8],[7,-7],[8,-7],[3,-6],[4,-6],[5,-6],[6,-6],[7,-6],[7,-5],[8,-5],[7,-4],[8,-4],[7,-3],[8,-3],[1,-2],[2,-2],[7,-2],[8,-2],[1,-1],[2,-1],[7,-1],[8,-1],[2,0],[3,0],[4,0],[5,0],[6,0],[7,0],[3,-1],[4,-1],[5,-1],[6,-1],[3,-10],[4,-10],[5,-10],[6,-10],[3,-5],[4,-5],[5,-5],[6,-5]]],"4":[10,[[7,-11],[8,-11],[6,-10],[7,-10],[8,-10],[5,-9],[6,-9],[7,-9],[8,-9],[4,-8],[5,-8],[7,-8],[8,-8],[3,-7],[4,-7],[7,-7],[8,-7],[2,-6],[3,-6],[7,-6],[8,-6],[1,-5],[2,-5],[7,-5],[8,-5],[1,-4],[2,-4],[7,-4],[8,-4],[1,-3],[2,-3],[3,-3],[4,-3],[5,-3],[6,-3],[7,-3],[8,-3],[7,-2],[8,-2],[7,-1],[8,-1],[7,0],[8,0],[3,-4],[4,-4],[5,-4],[6,-4]]],"5":[10,[[1,-11],[2,-11],[3,-11],[4,-11],[5,-11],[6,-11],[7,-11],[8,-11],[1,-10],[2,-10],[1,-9],[2,-9],[1,-8],[2,-8],[1,-7],[2,-7],[1,-6],[2,-6],[3,-6],[4,-6],[5,-6],[6,-6],[7,-6],[7,-5],[8,-5],[7,-4],[8,-4],[7,-3],[8,-3],[1,-2],[2,-2],[7,-2],[8,-2],[1,-1],[2,-1],[7,-1],[8,-1],[2,0],[3,0],[4,0],[5,0],[6,0],[7,0],[3,-1],[4,-1],[5,-1],[6,-1],[3,-10],[4,-10],[5,-10],[6,-10],[7,-10],[8,-10],[1,-5],[2,-5],[3,-5],[4,-5],[5,-5],[6,-5]]],"6":[10,[[3,-11],[4,-11],[5,-11],[6,-11],[7,-11],[2,-10],[3,-10],[1,-9],[2,-9],[1,-8],[2,-8],[1,-7],[2,-7],[1,-6],[2,-6],[3,-6],[4,-6],[5,-6],[6,-6],[7,-6],[1,-5],[2,-5],[7,-5],[8,-5],[1,-4],[2,-4],[7,-4],[8,-4],[1,-3],[2,-3],[7,-3],[8,-3],[1,-2],[2,-2],[7,-2],[8,-2],[1,-1],[2,-1],[7,-1],[8,-1],[2,0],[3,0],[4,0],[5,0],[6,0],[7,0],[3,-1],[4,-1],[5,-1],[6,-1],[4,-10],[5,-10],[6,-10],[7,-10],[3,-5],[4,-5],[5,-5],[6,-5]]],"7":[10,[[1,-11],[2,-11],[3,-11],[4,-11],[5,-11],[6,-11],[7,-11],[8,-11],[1,-10],[2,-10],[7,-10],[8,-10],[1,-9],[2,-9],[7,-9],[8,-9],[7,-8],[8,-8],[6,-7],[7,-7],[6,-6],[7,-6],[5,-5],[6,-5],[5,-4],[6,-4],[4,-3],[5,-3],[4,-2],[5,-2],[4,-1],[5,-1],[4,0],[5,0],[3,-10],[4,-10],[5,-10],[6,-10]]],"8":[10,[[2,-11],[3,-11],[4,-11],[5,-11],[6,-11],[7,-11],[1,-10],[2,-10],[7,-10],[8,-10],[1,-9],[2,-9],[7,-9],[8,-9],[1,-8],[2,-8],[7,-8],[8,-8],[1,-7],[2,-7],[7,-7],[8,-7],[2,-6],[3,-6],[4,-6],[5,-6],[6,-6],[7,-6],[1,-5],[2,-5],[7,-5],[8,-5],[1,-4],[2,-4],[7,-4],[8,-4],[1,-3],[2,-3],[7,-3],[8,-3],[1,-2],[2,-2],[7,-2],[8,-2],[1,-1],[2,-1],[7,-1],[8,-1],[2,0],[3,0],[4,0],[5,0],[6,0],[7,0],[3,-1],[4,-1],[5,-1],[6,-1],[3,-10],[4,-10],[5,-10],[6,-10],[3,-5],[4,-5],[5,-5],[6,-5]]],"9":[10,[[2,-11],[3,-11],[4,-11],[5,-11],[6,-11],[7,-11],[1,-10],[2,-10],[7,-10],[8,-10],[1,-9],[2,-9],[7,-9],[8,-9],[1,-8],[2,-8],[7,-8],[8,-8],[1,-7],[2,-7],[7,-7],[8,-7],[1,-6],[2,-6],[7,-6],[8,-6],[2,-5],[3,-5],[4,-5],[5,-5],[6,-5],[7,-5],[8,-5],[7,-4],[8,-4],[7,-3],[8,-3],[7,-2],[8,-2],[6,-1],[7,-1],[2,0],[3,0],[4,0],[5,0],[6,0],[2,-1],[3,-1],[4,-1],[5,-1],[3,-10],[4,-10],[5,-10],[6,-10],[3,-6],[4,-6],[5,-6],[6,-6]]]},"clockGoldenSHA256":"d9cd51e2ffbb3685d1efdfa4f78c9852b09e07867a258be44b97c52915cf5fd8","fixtureGoldenSHA256":"296b0a3e646730025dc6aee459ecb127cdfa8602ffa563efab8168a90b0fa3b1"};
const MAI_W = 296, MAI_H = 152, MAI_STRIDE = 37;
const MAI_KEYS = ["net", "aime", "title", "member", "qr", "bl"];
const MAI_LABELS = ["NET", "会员", "标题", "公众号", "二维码", "计费"];
const MAI_VERDICT = {
  normal: "一切正常", recovering: "正在恢复", degraded: "部分异常",
  outage: "服务中断", maintenance: "维护中", nodata: "暂无数据",
};
const MAI_STATE = {
  down: "中断", degraded: "延迟高", recovering: "恢复中", maintenance: "维护中", nodata: "无数据",
};

function maiMask(w, h) {
  const stride = Math.ceil(w / 8);
  return { w, h, stride, data: new Uint8Array(stride * h) };
}
function maiRead(mask, x, y) {
  return (mask.data[y * mask.stride + (x >> 3)] >> (7 - (x & 7))) & 1;
}
function maiSet(mask, x, y, bit) {
  const i = y * mask.stride + (x >> 3), b = 128 >> (x & 7);
  mask.data[i] = bit ? mask.data[i] | b : mask.data[i] & ~b;
}
function maiBlitMask(dest, src, offsetX, offsetY) {
  for (let y = 0; y < src.h; y++) {
    for (let x = 0; x < src.w; x++) {
      if (maiRead(src, x, y)) maiSet(dest, x + offsetX, y + offsetY, 1);
    }
  }
}
function maiCropInk(mask) {
  let l = mask.w, r = -1, t = mask.h, b = -1;
  for (let y = 0; y < mask.h; y++) {
    for (let x = 0; x < mask.w; x++) {
      if (!maiRead(mask, x, y)) continue;
      if (x < l) l = x;
      if (x > r) r = x;
      if (y < t) t = y;
      if (y > b) b = y;
    }
  }
  if (r < l) return mask;
  const crop = maiMask(r - l + 1, b - t + 1);
  for (let y = t; y <= b; y++) {
    for (let x = l; x <= r; x++) {
      if (maiRead(mask, x, y)) maiSet(crop, x - l, y - t, 1);
    }
  }
  return crop;
}
function maiUnpack([w, h, base64]) {
  const raw = atob(base64);
  return { w, h, stride: Math.ceil(w / 8), data: Uint8Array.from(raw, ch => ch.charCodeAt(0)) };
}
const MAI_STATIC_MASKS = new Map(Object.entries(MAI_GLYPHS.staticMasks).map(([s, m]) => [s, maiUnpack(m)]));
const MAI_CLOCK_TILES = new Map(Object.entries(MAI_GLYPHS.clockGlyphs).map(([s, m]) => [s, maiUnpack(m)]));
function maiShape(s) {
  if (MAI_STATIC_MASKS.has(s)) return MAI_STATIC_MASKS.get(s);
  if (!/^读取 (?:[01][0-9]|2[0-3]):[0-5][0-9]$/.test(s)) throw new Error("renderer: unsupported text");
  const tiles = Array.from(s, ch => MAI_CLOCK_TILES.get(ch));
  const dest = maiMask(tiles.reduce((size, m) => size + m.w, 0), 24);
  let x = 0;
  for (const tile of tiles) {
    maiBlitMask(dest, tile, x, 0);
    x += tile.w;
  }
  return maiCropInk(dest);
}
function maiNumber(n) {
  const digits = Array.from(String(n), c => MAI_GLYPHS.numberPoints[c]);
  const out = maiMask(digits.reduce((size, [adv]) => size + adv, 0), 12);
  let delta = 0;
  for (const [advance, points] of digits) {
    for (const [x, y] of points) maiSet(out, x + delta, y + 11, 1);
    delta += advance;
  }
  return maiCropInk(out);
}
function maiPix(frame, x, y, glyph, {scale = 1, right = false, center = false, color = 0} = {}) {
  const a = typeof glyph === "string" ? maiShape(glyph) : glyph;
  if (right) x -= a.w * scale;
  if (center) y -= Math.floor(a.h * scale / 2);
  if (x < 0 || y < 0 || x + a.w * scale > frame.w || y + a.h * scale > frame.h) {
    throw new Error("renderer: out-of-frame glyph");
  }
  for (let gy = 0; gy < a.h; gy++) {
    for (let gx = 0; gx < a.w; gx++) {
      if (!maiRead(a, gx, gy)) continue;
      for (let dy = 0; dy < scale; dy++) {
        for (let dx = 0; dx < scale; dx++) maiSet(frame, x + gx * scale + dx, y + gy * scale + dy, color);
      }
    }
  }
}
function maiRect(frame, x1, y1, x2, y2, bit = 0) {
  for (let y = y1; y <= y2; y++) {
    for (let x = x1; x <= x2; x++) maiSet(frame, x, y, bit);
  }
}
function maiLine(frame, x0, y0, x1, y1) {
  const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0);
  const sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
  let err = dx + dy;
  for (;;) {
    maiSet(frame, x0, y0, 0);
    if (x0 === x1 && y0 === y1) return;
    const t = err * 2;
    if (t >= dy) { err += dy; x0 += sx; }
    if (t <= dx) { err += dx; y0 += sy; }
  }
}
function maiBadge(frame, x, y, size, ok) {
  const r = size - 1, c = 4;
  const edges = [[x+c,y],[x+r-c,y],[x+r,y+c],[x+r,y+r-c],
                 [x+r-c,y+r],[x+c,y+r],[x,y+r-c],[x,y+c]];
  for (let i = 0; i < edges.length; i++) maiLine(frame, ...edges[i], ...edges[(i + 1) % edges.length]);
  if (ok) {
    const mask = [[11,12],[10,11,12],[9,10,11],[8,9,10],[0,1,7,8,9],[0,1,2,6,7,8],
                  [1,2,3,5,6,7],[2,3,4,5,6],[3,4,5],[4]];
    const ox = x + Math.floor((size - 13) / 2) + 1, oy = y + Math.floor((size - 10) / 2);
    for (let ry = 0; ry < mask.length; ry++) {
      for (const rx of mask[ry]) maiSet(frame, ox + rx, oy + ry, 0);
    }
  } else {
    const scale = t => Math.round(t * r / 19);
    const cx = x + Math.floor((size - 2) / 2);
    maiRect(frame, cx, y + scale(4), cx + 1, y + scale(11));
    maiRect(frame, cx, y + scale(14), cx + 1, y + scale(15));
  }
}
function maiObject(o) {
  return o !== null && typeof o === "object" && !Array.isArray(o);
}
function maiLatency(n) {
  return typeof n === "number" && n >= 0 && n <= 9999 ? Math.trunc(n) : null;
}
function maiTimestamp(value) {
  let seconds;
  if (typeof value === "number") {
    seconds = value;
  } else if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}[Tt ]\d{2}:\d{2}.*(?:[Zz]|[+-]\d{2}:?\d{2})$/.test(value)) {
    seconds = Date.parse(value) / 1000;
  } else if (typeof value === "string" && /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(value.trim())) {
    seconds = Number(value);
  }
  return seconds > 1e12 ? seconds / 1000 : seconds;
}
function maiPixels(payload, currentDate) {
  const nowMS = currentDate instanceof Date ? currentDate.getTime() : NaN;
  if (!Number.isFinite(nowMS)) throw new Error("renderer: invalid read time");
  if (!maiObject(payload) || typeof payload.verdict !== "string"
      || !Object.hasOwn(MAI_VERDICT, payload.verdict) || payload.verdict === "nodata") {
    throw new Error("renderer: no fresh public server status");
  }
  if (!Array.isArray(payload.services)) throw new Error("renderer: expected all six service states");
  const services = new Map();
  for (const probe of payload.services) {
    if (!maiObject(probe) || !MAI_KEYS.includes(probe.key) || services.has(probe.key)
        || typeof probe.state !== "string"
        || !(probe.state === "ok" || Object.hasOwn(MAI_STATE, probe.state))) {
      throw new Error("renderer: unrecognized service data");
    }
    services.set(probe.key, probe);
  }
  if (services.size !== MAI_KEYS.length) throw new Error("renderer: expected all six service states");
  if (payload.verdict === "normal" && Array.from(services.values()).some(v => v.state !== "ok")) {
    throw new Error("renderer: contradictory service status");
  }
  const age = nowMS / 1000 - maiTimestamp(payload.timestamp);
  if (!(age >= -120 && age <= 900)) throw new Error("renderer: stale or invalid source timestamp");

  const frame = maiMask(MAI_W, MAI_H);
  frame.data.fill(255);
  maiPix(frame, 10, 13, "舞萌 DX", {center: true});
  maiPix(frame, 286, 13, "服务器状态", {right: true, center: true});
  for (let x = 11; x < 286; x += 6) maiRect(frame, x, 24, x + 1, 25);
  const ttl = maiShape(MAI_VERDICT[payload.verdict]);
  maiBadge(frame, 10, 47 - ttl.h, ttl.h * 2, payload.verdict === "normal");
  maiPix(frame, 38, 47, ttl, {scale: 2, center: true});

  const overall = maiLatency(payload.latency?.current_ms);
  if (overall !== null) {
    const num = maiNumber(overall), unit = maiShape("ms");
    maiPix(frame, 265, 42, num, {scale: 2, right: true, center: true});
    maiPix(frame, 269, 42 + num.h - unit.h, unit);
  } else {
    maiPix(frame, 286, 43, "无读数", {right: true, center: true});
  }
  maiPix(frame, 286, 62, "总体延迟", {right: true, center: true});
  maiLine(frame, 10, 70, 285, 70);

  for (let i = 0; i < MAI_KEYS.length; i++) {
    const x = [10, 107, 204][i % 3], y = 77 + Math.floor(i / 3) * 28;
    maiPix(frame, x, y, MAI_LABELS[i]);
    const probe = services.get(MAI_KEYS[i]), ms = maiLatency(probe.latency);
    if (probe.state !== "ok") {
      const badge = maiShape(MAI_STATE[probe.state]);
      maiRect(frame, x, y + 13, x + badge.w + 7, y + 25);
      maiPix(frame, x + 4, y + 19, badge, {center: true, color: 1});
    } else if (ms !== null) {
      const num = maiNumber(ms), unit = maiShape("ms");
      maiPix(frame, x, y + 13, num);
      maiPix(frame, x + num.w + 4, y + 13 + num.h - unit.h, unit);
    } else {
      maiPix(frame, x, y + 14, "无读数");
    }
  }
  maiLine(frame, 10, 135, 285, 135);
  const localClock = new Date(nowMS + 8 * 3_600_000).toISOString().slice(11, 16);
  maiPix(frame, 10, 144, "数据来源于 isMaiDown by Chongxi", {center: true});
  maiPix(frame, 286, 144, "读取 " + localClock, {right: true, center: true});
  return frame.data;
}
const MAI_CRC32_TABLE = Uint32Array.from({length: 256}, (_, i) => {
  for (let j = 0; j < 8; j++) i = (i >>> 1) ^ ((i & 1) ? 0xedb88320 : 0);
  return i >>> 0;
});
function maiChunk(type, data) {
  const out = new Uint8Array(12 + data.length), view = new DataView(out.buffer);
  view.setUint32(0, data.length);
  for (let i = 0; i < 4; i++) out[4 + i] = type.charCodeAt(i);
  out.set(data, 8);
  let crc = 0xffffffff;
  for (let i = 4; i < 8 + data.length; i++) {
    crc = (crc >>> 8) ^ MAI_CRC32_TABLE[(crc ^ out[i]) & 255];
  }
  view.setUint32(8 + data.length, (crc ^ 0xffffffff) >>> 0);
  return out;
}
async function maiPNG(frame) {
  const scan = new Uint8Array((MAI_STRIDE + 1) * MAI_H);
  for (let y = 0; y < MAI_H; y++) {
    // Unfiltered rows; PNG stores one filter byte before each packed 1bpp row.
    scan.set(frame.subarray(y * MAI_STRIDE, (y + 1) * MAI_STRIDE), y * (MAI_STRIDE + 1) + 1);
  }
  const stream = new Blob([scan]).stream().pipeThrough(new CompressionStream("deflate"));
  const compressed = new Uint8Array(await new Response(stream).arrayBuffer());
  const ihdr = new Uint8Array(13), view = new DataView(ihdr.buffer);
  view.setUint32(0, MAI_W);
  view.setUint32(4, MAI_H);
  ihdr[8] = 1; // grayscale (color type 0), one bit; no interlace.
  const blocks = [Uint8Array.of(137, 80, 78, 71, 13, 10, 26, 10),
                  maiChunk("IHDR", ihdr), maiChunk("IDAT", compressed), maiChunk("IEND", new Uint8Array())];
  const png = new Uint8Array(blocks.reduce((size, b) => size + b.length, 0));
  let offset = 0;
  for (const block of blocks) { png.set(block, offset); offset += block.length; }
  return png;
}
export async function renderMaimai(json, currentDate) {
  return maiPNG(maiPixels(json, currentDate));
}
