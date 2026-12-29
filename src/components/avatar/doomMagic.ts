export interface DoomSpark {
  x: number;
  y: number;
  tx: number;
  ty: number;
  r: number;
  alpha: number;
}

export interface DoomPortalGeometry {
  ringOuter: string;
  ringMid: string;
  ringCore: string;
  glyphRing: string;
  sparks: DoomSpark[];
}

export interface DoomMandalaGeometry {
  outer: string;
  star: string;
  inner: string;
  ticks: string;
}

/**
 * Generates an authentic Doctor Strange-style swirling Sling-Ring Portal
 * recolored in radiant Doctor Doom emerald-green arcane plasma with
 * tangential crackling spark streaks around the spinning rim!
 */
export function buildDoomPortal(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  time: number,
  openScale: number
): DoomPortalGeometry {
  const s = Math.max(0.01, Math.min(1.18, openScale));
  const a = rx * s;
  const b = ry * s;
  const segs = 28;

  let ringOuter = '';
  let ringMid = '';
  let ringCore = '';
  let glyphRing = '';
  const sparks: DoomSpark[] = [];

  for (let i = 0; i <= segs; i++) {
    const theta = (i / segs) * Math.PI * 2;
    const wave1 = Math.sin(theta * 5 + time * 9.5) * 2.2 * s;
    const wave2 = Math.cos(theta * 9 - time * 13) * 1.4 * s;
    const ox = cx + Math.cos(theta) * (a + wave1 + wave2);
    const oy = cy + Math.sin(theta) * (b + wave1 * 0.9 - wave2);
    ringOuter += `${i === 0 ? 'M' : 'L'}${ox.toFixed(1)},${oy.toFixed(1)} `;

    const mx = cx + Math.cos(theta) * (a * 0.9 + Math.sin(theta * 7 - time * 11) * 1.6 * s);
    const my = cy + Math.sin(theta) * (b * 0.9 + Math.cos(theta * 7 + time * 10) * 1.6 * s);
    ringMid += `${i === 0 ? 'M' : 'L'}${mx.toFixed(1)},${my.toFixed(1)} `;

    const cxPt = cx + Math.cos(theta) * (a * 0.78);
    const cyPt = cy + Math.sin(theta) * (b * 0.78);
    ringCore += `${i === 0 ? 'M' : 'L'}${cxPt.toFixed(1)},${cyPt.toFixed(1)} `;
  }
  ringOuter += 'Z';
  ringMid += 'Z';
  ringCore += 'Z';

  // Rotating geometric Latverian rune notches inside the portal rim
  const runeCount = 12;
  for (let i = 0; i < runeCount; i++) {
    const ang = (i / runeCount) * Math.PI * 2 + time * 2.4;
    const x1 = cx + Math.cos(ang) * (a * 0.76);
    const y1 = cy + Math.sin(ang) * (b * 0.76);
    const x2 = cx + Math.cos(ang) * (a * 0.94);
    const y2 = cy + Math.sin(ang) * (b * 0.94);
    glyphRing += `M${x1.toFixed(1)},${y1.toFixed(1)} L${x2.toFixed(1)},${y2.toFixed(1)} `;
  }

  // Tangential emerald Sling-Ring sparks flying outward off the spinning rim!
  const sparkCount = 22;
  for (let i = 0; i < sparkCount; i++) {
    const phase = (time * 3.8 + i * 0.43) % 1;
    const ang = (i / sparkCount) * Math.PI * 2 + time * 3.1;
    const sx = cx + Math.cos(ang) * (a * 0.96);
    const sy = cy + Math.sin(ang) * (b * 0.96);
    // Tangent direction (+90 deg) + slight outward drift
    const dirX = -Math.sin(ang) * 0.85 + Math.cos(ang) * 0.52;
    const dirY = Math.cos(ang) * 0.85 + Math.sin(ang) * 0.52;
    const dist = phase * 26 * s;
    const tailLen = (11 + (i % 3) * 5) * (1 - phase * 0.45) * s;
    sparks.push({
      x: sx + dirX * dist,
      y: sy + dirY * dist,
      tx: sx + dirX * (dist - tailLen),
      ty: sy + dirY * (dist - tailLen),
      r: (1.6 + (i % 2) * 0.7) * s,
      alpha: Math.max(0, 1 - phase * 1.05),
    });
  }

  return { ringOuter, ringMid, ringCore, glyphRing, sparks };
}

/**
 * Generates a rotating Doctor Doom eldritch mandala sigil (double interlocking
 * square + inscribed circle + radial ticks) drawn underneath his boots/palms
 * during green magic flight!
 */
export function buildDoomMandala(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  rotation: number
): DoomMandalaGeometry {
  const mkEllipse = (kx: number, ky: number, steps = 20) => {
    let d = '';
    for (let i = 0; i <= steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      const px = cx + Math.cos(a) * rx * kx;
      const py = cy + Math.sin(a) * ry * ky;
      d += `${i === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)} `;
    }
    return d + 'Z';
  };

  const mkSquare = (scale: number, rotOffset: number) => {
    let d = '';
    for (let i = 0; i < 4; i++) {
      const a = rotation + rotOffset + (i * Math.PI) / 2;
      const px = cx + Math.cos(a) * rx * scale;
      const py = cy + Math.sin(a) * ry * scale;
      d += `${i === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)} `;
    }
    return d + 'Z';
  };

  let ticks = '';
  for (let i = 0; i < 8; i++) {
    const a = -rotation * 0.8 + (i * Math.PI) / 4;
    const x1 = cx + Math.cos(a) * rx * 0.62;
    const y1 = cy + Math.sin(a) * ry * 0.62;
    const x2 = cx + Math.cos(a) * rx * 1.04;
    const y2 = cy + Math.sin(a) * ry * 1.04;
    ticks += `M${x1.toFixed(1)},${y1.toFixed(1)} L${x2.toFixed(1)},${y2.toFixed(1)} `;
  }

  return {
    outer: mkEllipse(1, 1),
    star: `${mkSquare(0.84, 0)} ${mkSquare(0.84, Math.PI / 4)}`,
    inner: mkEllipse(0.48, 0.48, 16),
    ticks,
  };
}
