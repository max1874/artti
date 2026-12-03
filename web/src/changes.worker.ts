// Where a screen's capture changed from the one before it. Rows of pixels are compared the way a diff compares lines, so
// what only moved up or down (pushed by a line above it, or scrolled) is not marked; columns the same from top to bottom
// in both captures (a sidebar) are left out, so they neither hide nor widen a change. Colours are compared without their
// lowest bits: a translucent sidebar shows the desktop behind it, which shifts a little between captures.

export type Box = { x: number; y: number; w: number; h: number };
/**
 * Boxes as fractions of the newer capture; "size" when the two differ in size and cannot be compared, "most" when the
 * boxes would cover most of it and so point at nothing.
 */
export type Changes = Box[] | "size" | "most";

type Picture = { w: number; h: number; px: Uint32Array };

async function picture(url: string): Promise<Picture> {
  const bitmap = await createImageBitmap(await (await fetch(url)).blob());
  const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
  const g = canvas.getContext("2d")!;
  g.drawImage(bitmap, 0, 0);
  const px = new Uint32Array(g.getImageData(0, 0, bitmap.width, bitmap.height).data.buffer);
  for (let i = 0; i < px.length; i++) px[i] &= 0xf0f0f0f0;
  return { w: bitmap.width, h: bitmap.height, px };
}

function compare(a: Picture, b: Picture): Changes {
  if (a.w !== b.w || a.h !== b.h) return "size";
  const { w, h } = b;
  const differs = new Uint8Array(w);
  for (let i = 0; i < w * h; i++) if (a.px[i] !== b.px[i]) differs[i % w] = 1;
  const columns = [...differs.keys()].filter(x => differs[x]);
  if (!columns.length) return [];

  const rows = (p: Picture) => Array.from({ length: h }, (_, y) => {
    let hash = 0x811c9dc5;
    for (const x of columns) hash = Math.imul(hash ^ p.px[y * w + x], 16777619);
    return hash;
  });
  const ra = rows(a), rb = rows(b);
  // What is the same at the top and bottom (title bar, composer) needs no table.
  let top = 0, bottom = 0;
  while (top < h && ra[top] === rb[top]) top++;
  while (bottom < h - top && ra[h - 1 - bottom] === rb[h - 1 - bottom]) bottom++;
  const n = h - top - bottom;
  // Longest common run of rows; the newer capture's rows outside it are the change.
  const table = new Uint16Array((n + 1) * (n + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) {
    table[i * (n + 1) + j] = ra[top + i] === rb[top + j] ? table[(i + 1) * (n + 1) + j + 1] + 1
      : Math.max(table[(i + 1) * (n + 1) + j], table[i * (n + 1) + j + 1]);
  }
  const changed = new Uint8Array(h);
  for (let i = 0, j = 0; j < n;) {
    if (i < n && ra[top + i] === rb[top + j]) { i++; j++; }
    else if (i < n && table[(i + 1) * (n + 1) + j] >= table[i * (n + 1) + j + 1]) i++;
    else changed[top + j++] = 1;
  }

  const boxes: Box[] = [];
  const gap = 12, pad = 4;
  for (let y = 0; y < h; y++) {
    if (!changed[y]) continue;
    let end = y;
    for (let k = y; k < h && k - end <= gap; k++) if (changed[k]) end = k;
    // Across, the box spans what is not the band's background: the commonest colour of its first row.
    const count = new Map<number, number>();
    for (const x of columns) count.set(b.px[y * w + x], (count.get(b.px[y * w + x]) ?? 0) + 1);
    const ground = [...count].reduce((best, next) => next[1] > best[1] ? next : best)[0];
    let left = w, right = -1;
    for (let k = y; k <= end; k++) for (const x of columns) {
      if (b.px[k * w + x] !== ground) { left = Math.min(left, x); right = Math.max(right, x); }
    }
    // A band of background alone is space added or taken away: mark it across what changes.
    if (right < 0) { left = columns[0]; right = columns.at(-1)!; }
    const x0 = Math.max(0, left - pad), y0 = Math.max(0, y - pad), x1 = Math.min(w, right + 1 + pad), y1 = Math.min(h, end + 1 + pad);
    boxes.push({ x: x0 / w, y: y0 / h, w: (x1 - x0) / w, h: (y1 - y0) / h });
    y = end;
  }
  return boxes.reduce((area, box) => area + box.w * box.h, 0) > 0.5 ? "most" : boxes;
}

onmessage = async ({ data }: MessageEvent<{ id: number; before: string; after: string }>) => {
  try {
    const [a, b] = await Promise.all([picture(data.before), picture(data.after)]);
    postMessage({ id: data.id, changes: compare(a, b) });
  } catch {
    postMessage({ id: data.id });
  }
};
