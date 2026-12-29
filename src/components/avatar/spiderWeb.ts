/**
 * Marvel-Comic-Style Spider-Man Web Vector Generator (zero external dependencies)
 * - Braided double-strand silk cord with authentic McFarlane/Spider-Verse cross-lace loops
 * - Asymmetric scalloped orb-web impact splat with 10 radial anchor threads & sagging catenary rings
 * - Renders crisply with dark comic-ink rim + bright translucent white silk on Light AND Dark modes
 */

export interface ComicWebCablePaths {
  main: string;
  twist: string;
  laces: string;
  endX: number;
  endY: number;
}

export interface ComicWebSplatPaths {
  spokes: string;
  rings: string;
  droplets: Array<{ x: number; y: number; r: number }>;
  knotX: number;
  knotY: number;
}

// Asymmetric spoke template for natural comic orb-web shape (not a stiff hexagon!)
const SPOKE_TEMPLATE = [
  { deg: 6, len: 1.08 },
  { deg: 38, len: 0.92 },
  { deg: 74, len: 1.15 },
  { deg: 112, len: 0.88 },
  { deg: 146, len: 1.06 },
  { deg: 184, len: 0.95 },
  { deg: 218, len: 1.14 },
  { deg: 256, len: 0.86 },
  { deg: 294, len: 1.1 },
  { deg: 332, len: 0.94 },
];

export const buildComicWebCable = (
  fromX: number,
  fromY: number,
  toX: number,
  toY: number,
  sag: number,
  time: number,
  vibrateAmp = 1.6,
  progress = 1
): ComicWebCablePaths => {
  const p = Math.max(0, Math.min(1, progress));
  const endX = fromX + (toX - fromX) * p;
  const endY = fromY + (toY - fromY) * p;
  const dx = endX - fromX;
  const dy = endY - fromY;
  const len = Math.hypot(dx, dy);

  if (len < 4) {
    return { main: '', twist: '', laces: '', endX, endY };
  }

  const nx = -dy / len;
  const ny = dx / len;

  const vib = Math.sin(time * 28) * vibrateAmp;
  const midX = (fromX + endX) * 0.5 + nx * (sag + vib);
  const midY = (fromY + endY) * 0.5 + ny * (sag + vib);

  const main = `M ${fromX.toFixed(1)} ${fromY.toFixed(1)} Q ${midX.toFixed(1)} ${midY.toFixed(
    1
  )} ${endX.toFixed(1)} ${endY.toFixed(1)}`;

  // Secondary helical braided strand wrapping tightly around the main core
  const samples = Math.max(8, Math.min(28, Math.floor(len / 12)));
  let twist = '';
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const inv = 1 - t;
    const bx = inv * inv * fromX + 2 * inv * t * midX + t * t * endX;
    const by = inv * inv * fromY + 2 * inv * t * midY + t * t * endY;
    const taper = Math.sin(t * Math.PI);
    const wave = Math.sin(t * len * 0.17 + time * 8) * (4.1 * (0.35 + taper * 0.65));
    const px = bx + nx * wave;
    const py = by + ny * wave;
    twist += i === 0 ? `M ${px.toFixed(1)} ${py.toFixed(1)} ` : `L ${px.toFixed(1)} ${py.toFixed(1)} `;
  }

  // Authentic Spider-Verse / McFarlane tiny silk lace cross-loops between the strands!
  let laces = '';
  const laceCount = Math.max(2, Math.min(12, Math.floor(len / 28)));
  for (let i = 1; i < laceCount; i++) {
    const t = i / laceCount;
    const inv = 1 - t;
    const bx = inv * inv * fromX + 2 * inv * t * midX + t * t * endX;
    const by = inv * inv * fromY + 2 * inv * t * midY + t * t * endY;
    const halfW = 3.2 + (i % 2 === 0 ? 1.8 : 0.6);
    const lx0 = bx - nx * halfW;
    const ly0 = by - ny * halfW;
    const lx1 = bx + nx * halfW;
    const ly1 = by + ny * halfW;
    const cx = bx + (dx / len) * (i % 2 === 0 ? 5 : -5);
    const cy = by + (dy / len) * (i % 2 === 0 ? 5 : -5);
    laces += `M ${lx0.toFixed(1)} ${ly0.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(
      1
    )} ${lx1.toFixed(1)} ${ly1.toFixed(1)} `;
  }

  return { main, twist, laces, endX, endY };
};

export const buildComicWebSplat = (
  cx: number,
  cy: number,
  scale = 1,
  squashY = 0.72
): ComicWebSplatPaths => {
  const baseRadius = 26 * scale;
  let spokes = '';
  const droplets: Array<{ x: number; y: number; r: number }> = [];

  const spokeTips = SPOKE_TEMPLATE.map((sp, i) => {
    const rad = (sp.deg * Math.PI) / 180;
    const r = baseRadius * sp.len;
    const tx = cx + Math.cos(rad) * r;
    const ty = cy + Math.sin(rad) * r * squashY;
    spokes += `M ${cx.toFixed(1)} ${cy.toFixed(1)} L ${tx.toFixed(1)} ${ty.toFixed(1)} `;
    if (i % 2 === 0) {
      droplets.push({ x: tx, y: ty, r: (1.7 + (i % 3) * 0.4) * scale });
    }
    return { rad, r };
  });

  // 4 scalloped catenary concentric orb-web rings (real inward sag!)
  let rings = '';
  const fractions = [0.26, 0.48, 0.71, 0.91];
  for (const frac of fractions) {
    for (let i = 0; i < spokeTips.length; i++) {
      const a = spokeTips[i];
      const b = spokeTips[(i + 1) % spokeTips.length];
      const px = cx + Math.cos(a.rad) * (a.r * frac);
      const py = cy + Math.sin(a.rad) * (a.r * frac) * squashY;
      const ex = cx + Math.cos(b.rad) * (b.r * frac);
      const ey = cy + Math.sin(b.rad) * (b.r * frac) * squashY;

      let midAng = (a.rad + b.rad) / 2;
      if (i === spokeTips.length - 1) {
        midAng = (a.rad + b.rad + Math.PI * 2) / 2;
      }
      const sagR = ((a.r + b.r) / 2) * frac * 0.74;
      const qx = cx + Math.cos(midAng) * sagR;
      const qy = cy + Math.sin(midAng) * sagR * squashY;

      if (i === 0) rings += `M ${px.toFixed(1)} ${py.toFixed(1)} `;
      rings += `Q ${qx.toFixed(1)} ${qy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)} `;
    }
  }

  return { spokes, rings, droplets, knotX: cx, knotY: cy };
};
