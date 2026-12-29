import React from 'react';

export type AnimePose =
  | 'idle'
  | 'walk'
  | 'sprint'
  | 'web_shoot'
  | 'pull'
  | 'push'
  | 'climb'
  | 'slide_pole'
  | 'swing'
  | 'surf'
  | 'sit'
  | 'sleep'
  | 'wave'
  | 'adjust_glasses'
  | 'point'
  | 'salute'
  | 'juggle'
  | 'surprised'
  | 'happy'
  | 'jump'
  | 'fall'
  | 'fly_magic';

interface AnimeAvatarSvgProps {
  pose: AnimePose;
  phase: number;
  suit?: 'default' | 'spiderman' | 'doom';
  isDark?: boolean;
  isBlinking?: boolean;
  glintProgress?: number;
  className?: string;
}

/**
 * Iconic Doctor Doom Flowing Cape (Emerald for standard Doom, Pure Ivory-White for God Emperor Doom!)
 */
const DoomCapeBack: React.FC<{
  phase: number;
  strokeInk: string;
  sw: number;
  flare?: number;
  emperor?: boolean;
}> = ({ phase, strokeInk, sw, flare = 0, emperor = false }) => {
  const wave = Math.sin(phase * 4.2) * (3 + flare * 2.5);
  const spread = 14 + flare * 11;
  const hemY = 121 + flare * 3;
  const fillUrl = emperor ? 'url(#doomWhiteCloak)' : 'url(#doomCloak)';
  const foldColor = emperor ? '#94A3B8' : '#052E16';
  return (
    <g>
      <path
        d={`
          M44 76
          C${37 - flare * 4} ${86 - flare * 2}, ${33 - spread * 0.4 + wave * 0.5} ${104 + flare * 3}, ${34 - spread * 0.65 + wave} ${hemY}
          Q63 ${hemY + 5 + flare * 4 - wave * 0.35} ${92 + spread * 0.65 + wave * 0.7} ${hemY}
          C${93 + spread * 0.4 + wave * 0.5} ${104 + flare * 3}, ${89 + flare * 4} ${86 - flare * 2}, 82 76
          Z
        `}
        fill={fillUrl}
        stroke={strokeInk}
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      {/* Deep inner cloak shadow folds */}
      <path
        d={`M48 84 Q${44 - flare * 4 + wave * 0.35} 102 ${42 - spread * 0.25 + wave * 0.5} ${hemY - 2}`}
        fill="none"
        stroke={foldColor}
        strokeWidth="2.1"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d={`M78 84 Q${82 + flare * 4 + wave * 0.35} 102 ${84 + spread * 0.25 + wave * 0.5} ${hemY - 2}`}
        fill="none"
        stroke={foldColor}
        strokeWidth="2.1"
        strokeLinecap="round"
        opacity="0.55"
      />
    </g>
  );
};

/**
 * Comic & Film-Accurate Doctor Doom Hood & Forged-Iron Mask:
 * - Full-width angular skull-fitting faceplate filling the cowl cleanly (zero floating gap!)
 * - High sculpted cheekbones tapering sharply to a squared heavy iron jawplate
 * - Furrowed brow ridge + angular metallic nasal plane (left sheen / right shadow for 3D depth)
 * - Deep-set aggressive narrow eye slits (glowing emerald, or radiant white-cyan in Emperor mode!)
 * - Hinged lower jaw seam, heavy industrial rivets/bolts & sculpted armored vent mouthplate
 */
const DoomHead: React.FC<{
  pose: AnimePose;
  strokeInk: string;
  sw: number;
  phase?: number;
  emperor?: boolean;
}> = ({ pose, strokeInk, sw, phase = 0, emperor = false }) => {
  const isSleep = pose === 'sleep';
  const intense = pose === 'fly_magic' || pose === 'pull' || pose === 'push' || pose === 'swing';
  const eyePulse = 0.86 + Math.sin(phase * 6) * 0.14;
  const hoodFill = emperor ? 'url(#doomWhiteCloak)' : 'url(#doomCloak)';
  const hoodRim = emperor ? '#FFFFFF' : '#22C55E';
  const hoodShade = emperor ? '#94A3B8' : '#052E16';
  const maskFill = emperor ? 'url(#doomPlatinum)' : 'url(#doomSteel)';
  const maskShadow = emperor ? '#94A3B8' : '#475569';
  const eyeColor = emperor ? '#BAE6FD' : '#4ADE80';
  const eyeCore = '#FFFFFF';
  return (
    <g>
      {/* Draped royal cowl hood tightly framing the forged faceplate */}
      <path
        d="
          M31.5 48
          C29.5 26, 42.5 11.5, 63 10.5
          C83.5 11.5, 96.5 26, 94.5 48
          C95.5 60, 90.5 72, 81.5 76.5
          L44.5 76.5
          C35.5 72, 30.5 60, 31.5 48 Z
        "
        fill={hoodFill}
        stroke={strokeInk}
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      {/* Cowl fold rim & side crease lines */}
      <path d="M44 18.5 Q63 12 82 18.5" fill="none" stroke={hoodRim} strokeWidth="2" strokeLinecap="round" opacity={emperor ? '0.85' : '0.45'} />
      <path d="M35.5 34 Q40 23 48.5 19" fill="none" stroke={hoodShade} strokeWidth="2.1" strokeLinecap="round" opacity="0.58" />
      <path d="M90.5 34 Q86 23 77.5 19" fill="none" stroke={hoodShade} strokeWidth="2.1" strokeLinecap="round" opacity="0.58" />

      {/* Tight recessed dark cowl shadow rim around metal mask */}
      <path
        d="M36 45 C36 24, 47.5 16.5, 63 16.5 C78.5 16.5, 90 24, 90 45 C90 59, 82 72, 74.5 75 L51.5 75 C44 72, 36 59, 36 45 Z"
        fill={emperor ? '#334155' : '#021A0E'}
        stroke={strokeInk}
        strokeWidth="1.6"
      />

      {/* Full-width sculpted forged-iron faceplate (wider cheekbones -> squared heavy jaw!) */}
      <path
        d="
          M38.5 40
          C38.5 24, 49 18.5, 63 18.5
          C77 18.5, 87.5 24, 87.5 40
          L87 51.5
          L83 62.5
          L75 73.2
          L63 75.5
          L51 73.2
          L43 62.5
          L39 51.5
          Z
        "
        fill={maskFill}
        stroke={strokeInk}
        strokeWidth="2.15"
        strokeLinejoin="round"
      />

      {/* Right-side forged plane shadow (creates crisp 3D sculpted helmet volume!) */}
      <path
        d="M63 19.2 L74 20.5 L86.5 39 L82.2 61.8 L74.2 72.5 L63 74.5 Z"
        fill={maskShadow}
        opacity="0.34"
      />
      {/* Left-side specular brushed-metal cheek & forehead highlights */}
      <path d="M44 27 Q52 21.5 61 21.8" fill="none" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" opacity="0.65" />
      <path d="M42.5 51 L51 55.5 L50 61" fill="none" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" opacity="0.52" />

      {/* Overhanging cowl brow shadow cast onto top steel edge */}
      <path d="M39.5 29 Q63 21.5 86.5 29 L86.5 36 Q63 28.5 39.5 36 Z" fill="#0F172A" opacity={emperor ? '0.28' : '0.45'} />

      {/* Heavy sculpted angular brow plate & Y-shaped nose bridge ridge */}
      <path
        d="M41.5 37.5 L58.5 41.2 L63 55.5 L67.5 41.2 L84.5 37.5"
        fill="none"
        stroke={strokeInk}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M60.5 41.5 L63 55 L65.5 41.5 Z"
        fill={emperor ? '#E2E8F0' : '#CBD5E1'}
        opacity="0.72"
      />
      {/* Sharp metallic cheekbone contour ridges */}
      <path d="M41 51 L54 57.5" stroke={maskShadow} strokeWidth="1.5" strokeLinecap="round" opacity="0.82" />
      <path d="M85 51 L72 57.5" stroke={maskShadow} strokeWidth="1.5" strokeLinecap="round" opacity="0.82" />

      {/* Hinged lower iron jawplate seam line */}
      <path
        d="M40.5 53 L47 58.2 L52.5 59.5 L73.5 59.5 L79 58.2 L85.5 53"
        fill="none"
        stroke={strokeInk}
        strokeWidth="1.55"
        strokeLinejoin="round"
        opacity="0.72"
      />

      {/* Heavy industrial Latverian rivets/bolts along temples & jaw hinges */}
      <g>
        <circle cx="42.5" cy="34.5" r="1.45" fill="#1E293B" />
        <circle cx="42.1" cy="34.1" r="0.55" fill="#F8FAFC" />
        <circle cx="83.5" cy="34.5" r="1.45" fill="#1E293B" />
        <circle cx="83.1" cy="34.1" r="0.55" fill="#F8FAFC" />
        <circle cx="45.2" cy="61.5" r="1.45" fill="#1E293B" />
        <circle cx="44.8" cy="61.1" r="0.55" fill="#F8FAFC" />
        <circle cx="80.8" cy="61.5" r="1.45" fill="#1E293B" />
        <circle cx="80.4" cy="61.1" r="0.55" fill="#F8FAFC" />
        <circle cx="52.5" cy="70.2" r="1.2" fill="#1E293B" />
        <circle cx="73.5" cy="70.2" r="1.2" fill="#1E293B" />
      </g>

      {/* Deep-set aggressive narrow horizontal eye slits tucked beneath heavy brow */}
      <path d="M43 41 L59.2 43.2 L57.4 48.2 L44.2 46.8 Z" fill="#020617" stroke={strokeInk} strokeWidth="1.35" strokeLinejoin="round" />
      <path d="M83 41 L66.8 43.2 L68.6 48.2 L81.8 46.8 Z" fill="#020617" stroke={strokeInk} strokeWidth="1.35" strokeLinejoin="round" />
      {isSleep ? (
        <>
          <line x1="45.5" y1="45.2" x2="57" y2="46.2" stroke={eyeColor} strokeWidth="1.5" strokeLinecap="round" opacity="0.55" />
          <line x1="80.5" y1="45.2" x2="69" y2="46.2" stroke={eyeColor} strokeWidth="1.5" strokeLinecap="round" opacity="0.55" />
        </>
      ) : (
        <>
          <ellipse cx="51.6" cy="44.9" rx={intense ? 4.4 : 3.9} ry={intense ? 1.9 : 1.55} fill={eyeColor} opacity={eyePulse} />
          <ellipse cx="74.4" cy="44.9" rx={intense ? 4.4 : 3.9} ry={intense ? 1.9 : 1.55} fill={eyeColor} opacity={eyePulse} />
          <ellipse cx="51.6" cy="44.9" rx="2.0" ry="0.85" fill={eyeCore} />
          <ellipse cx="74.4" cy="44.9" rx="2.0" ry="0.85" fill={eyeCore} />
        </>
      )}

      {/* Sculpted armored mouth slit plate (stern mechanical jaw bevel, realistic vent slots!) */}
      <path
        d="M52.5 62.2 L73.5 62.2 L71.5 68.4 L54.5 68.4 Z"
        fill="#0F172A"
        stroke={maskShadow}
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <line x1="53.5" y1="65.2" x2="72.5" y2="65.2" stroke={emperor ? '#CBD5E1' : '#64748B'} strokeWidth="1.2" opacity="0.82" />
      <g stroke={emperor ? '#E2E8F0' : '#94A3B8'} strokeWidth="1.05" opacity="0.72">
        <line x1="56.5" y1="62.8" x2="56.5" y2="67.8" />
        <line x1="59.8" y1="62.8" x2="59.8" y2="67.8" />
        <line x1="63" y1="62.8" x2="63" y2="67.8" />
        <line x1="66.2" y1="62.8" x2="66.2" y2="67.8" />
        <line x1="69.5" y1="62.8" x2="69.5" y2="67.8" />
      </g>
    </g>
  );
};

/**
 * Iconic Doctor Doom Torso (Emerald for standard Doom, Pure Ivory-White + Gold for God Emperor Doom!)
 */
const DoomTorso: React.FC<{ strokeInk: string; sw: number; emperor?: boolean }> = ({
  strokeInk,
  sw,
  emperor = false,
}) => {
  const tunicFill = emperor ? 'url(#doomWhiteCloak)' : 'url(#doomCloak)';
  const centerHi = emperor ? '#FFFFFF' : '#15803D';
  const claspDot = emperor ? '#F8FAFC' : '#14532D';
  const beltFill = emperor ? '#F8FAFC' : '#78350F';
  const pouchFill = emperor ? '#CBD5E1' : '#92400E';
  const buckleInner = emperor ? '#94A3B8' : '#78350F';
  return (
    <g>
      {/* Armored iron/platinum neck gorget */}
      <rect
        x="54.5"
        y="67"
        width="17"
        height="10"
        rx="3.5"
        fill={emperor ? 'url(#doomPlatinum)' : 'url(#doomSteel)'}
        stroke={strokeInk}
        strokeWidth="2"
      />
      {/* Tunic over steel chestplate */}
      <path
        d="M42.5 78 C45.5 72, 53 71, 63 71 C73 71, 80.5 72, 83.5 78 L85.5 104 C85.5 107, 81.5 109, 76 109 L50 109 C44.5 109, 40.5 107, 40.5 104 Z"
        fill={tunicFill}
        stroke={strokeInk}
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      {/* Vertical tunic tabard panel highlight */}
      <path d="M55 72 L71 72 L72.5 108 L53.5 108 Z" fill={centerHi} opacity={emperor ? '0.65' : '0.55'} />
      {emperor && <path d="M55 72 L55 108 M71 72 L71 108" stroke="#D97706" strokeWidth="1.2" opacity="0.6" />}
      {/* Skirt tabard flap below belt */}
      <path d="M54 103 L72 103 L74 114 L52 114 Z" fill={tunicFill} stroke={strokeInk} strokeWidth="1.9" strokeLinejoin="round" />

      {/* Utility belt with ornate square gold buckle & pouches */}
      <rect x="40.5" y="96.5" width="45" height="7" rx="2.5" fill={beltFill} stroke={strokeInk} strokeWidth="1.8" />
      <rect x="57.2" y="95.4" width="11.6" height="9.2" rx="2" fill="url(#throneGold)" stroke={strokeInk} strokeWidth="1.6" />
      <rect x="60.4" y="98.2" width="5.2" height="3.6" rx="0.8" fill={buckleInner} />
      <rect x="44" y="97.5" width="6.2" height="6" rx="1.4" fill={pouchFill} stroke={strokeInk} strokeWidth="1.3" />
      <rect x="75.8" y="97.5" width="6.2" height="6" rx="1.4" fill={pouchFill} stroke={strokeInk} strokeWidth="1.3" />

      {/* Draped gold royal chain linking twin shoulder clasps across upper chest */}
      <path d="M47 78 Q63 87 79 78" fill="none" stroke="#92400E" strokeWidth="4.2" strokeLinecap="round" />
      <path d="M47 78 Q63 87 79 78" fill="none" stroke="#FCD34D" strokeWidth="2.4" strokeDasharray="3.2 2" strokeLinecap="round" />

      {/* Twin ornate gold shoulder medallions/clasps! */}
      <circle cx="46.5" cy="77.2" r="5.6" fill="url(#throneGold)" stroke={strokeInk} strokeWidth="1.9" />
      <circle cx="46.5" cy="77.2" r="2.1" fill={claspDot} />
      <circle cx="79.5" cy="77.2" r="5.6" fill="url(#throneGold)" stroke={strokeInk} strokeWidth="1.9" />
      <circle cx="79.5" cy="77.2" r="2.1" fill={claspDot} />
    </g>
  );
};

/**
 * Iconic Marvel-Comics Red Spider-Man Mask (web-grid lines + bold white expressive almond eyes!)
 */
const SpideyHead: React.FC<{ pose: AnimePose; strokeInk: string; sw: number }> = ({
  pose,
  strokeInk,
  sw,
}) => {
  const squint = pose === 'pull' || pose === 'push' || pose === 'swing' || pose === 'web_shoot';
  return (
    <g>
      {/* Classic egg-shaped crimson mask */}
      <path
        d="M39 43 C39 22, 50 17, 63 17 C76 17, 87 22, 87 43 C87 60, 77 73.5, 63 74.5 C49 73.5, 39 60, 39 43 Z"
        fill="url(#spideyRed)"
        stroke={strokeInk}
        strokeWidth={sw}
      />
      {/* Web-grid radial spokes radiating from nose bridge (63, 47) */}
      <g stroke="#111114" strokeWidth="1.25" opacity="0.72" fill="none">
        <path d="M63 47 L63 17.5" />
        <path d="M63 47 L49 21" />
        <path d="M63 47 L77 21" />
        <path d="M63 47 L40 33" />
        <path d="M63 47 L86 33" />
        <path d="M63 47 L39.5 49" />
        <path d="M63 47 L86.5 49" />
        <path d="M63 47 L44 63" />
        <path d="M63 47 L82 63" />
        <path d="M63 47 L53 72" />
        <path d="M63 47 L73 72" />
        <path d="M63 47 L63 74" />
        {/* Concentric scalloped web rings across mask */}
        <path d="M47 26 Q63 31 79 26" />
        <path d="M41 37 Q63 44 85 37" />
        <path d="M42 58 Q63 53 84 58" />
        <path d="M51 68 Q63 64 75 68" />
      </g>
      {/* Iconic bold expressive white Spider-Man lens eyes with thick black rim */}
      {squint ? (
        <>
          <path d="M44 41 Q52 46 60 44 Q57 54 47 52 Q43 47 44 41 Z" fill="#FFFFFF" stroke="#111114" strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M82 41 Q74 46 66 44 Q69 54 79 52 Q83 47 82 41 Z" fill="#FFFFFF" stroke="#111114" strokeWidth="3.2" strokeLinejoin="round" />
        </>
      ) : (
        <>
          <path d="M43 39 Q53 43 60 46 Q57 56 46 53 Q42 47 43 39 Z" fill="#FFFFFF" stroke="#111114" strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M83 39 Q73 43 66 46 Q69 56 80 53 Q84 47 83 39 Z" fill="#FFFFFF" stroke="#111114" strokeWidth="3.2" strokeLinejoin="round" />
        </>
      )}
      {/* Subtle lens highlight */}
      <ellipse cx="48.5" cy="45" rx="2.2" ry="1.2" transform="rotate(20 48.5 45)" fill="#E2E8F0" opacity="0.7" />
      <ellipse cx="77.5" cy="45" rx="2.2" ry="1.2" transform="rotate(-20 77.5 45)" fill="#E2E8F0" opacity="0.7" />
    </g>
  );
};

/**
 * Classic Red & Cobalt-Blue Spider-Man Torso with crisp web lines & black Spider emblem
 */
const SpideyTorso: React.FC<{ strokeInk: string; sw: number }> = ({ strokeInk, sw }) => (
  <g>
    <rect x="56.5" y="67" width="13" height="10" rx="4" fill="#DC2626" stroke={strokeInk} strokeWidth="2.1" />
    {/* Blue base suit torso */}
    <path
      d="M43.5 78 C46.5 72, 53.5 71, 63 71 C72.5 71, 79.5 72, 82.5 78 L84.8 103 C84.8 106.5, 81 108.5, 76 108.5 L50 108.5 C45 108.5, 41.2 106.5, 41.2 103 Z"
      fill="url(#spideyBlue)"
      stroke={strokeInk}
      strokeWidth={sw}
      strokeLinejoin="round"
    />
    {/* Iconic Crimson chest panel & belt strip */}
    <path
      d="M48 72 C53 71, 73 71, 78 72 L75 99 L81 105 L45 105 L51 99 Z"
      fill="url(#spideyRed)"
      stroke={strokeInk}
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    {/* Chest web lines */}
    <g stroke="#111114" strokeWidth="1.15" opacity="0.6" fill="none">
      <path d="M63 72 L63 105" />
      <path d="M53 72 L56 105" />
      <path d="M73 72 L70 105" />
      <path d="M50 81 Q63 85 76 81" />
      <path d="M51 91 Q63 95 75 91" />
    </g>
    {/* Crisp Black Chest Spider Emblem! */}
    <g fill="#111114" stroke="#111114" strokeWidth="1.1" strokeLinecap="round">
      <ellipse cx="63" cy="85.5" rx="2.7" ry="4" />
      <circle cx="63" cy="81.2" r="1.7" />
      <path d="M60.5 83 L56.5 79 M60.5 85 L55.5 84.5 M60.5 87 L56.5 91 M65.5 83 L69.5 79 M65.5 85 L70.5 84.5 M65.5 87 L69.5 91" fill="none" />
    </g>
  </g>
);

/**
 * Shared Head & Curly Hair cluster matching Gowreesh M G's real portraits:
 * - Cute slightly rounded-oval chibi head with warm golden-tan skin & soft rosy blush
 * - Fluffy rounded dense curly black hair with ringlet lobes, fringe tufts & tiny sideburns
 * - Bold straight-horizontal dark eyebrows
 * - Sleek rectangular-rounded dark olive/smoke sunglasses with thin gold bridge & hinges
 * - Neat curved dark mustache + slim trimmed chin-strap beard + sculpted chin goatee
 * - Tiny silver earring stud on left ear (viewer's right)
 */
const HeadCluster: React.FC<{
  pose: AnimePose;
  strokeInk: string;
  sw: number;
  isBlinking: boolean;
  glintProgress: number;
  sunglassesDrop: number;
  sunglassesTilt: number;
}> = ({ pose, strokeInk, sw, isBlinking, glintProgress, sunglassesDrop, sunglassesTilt }) => {
  const browLeft =
    pose === 'pull' || pose === 'push' || pose === 'web_shoot'
      ? 'M45 40.5 L58 43'
      : pose === 'surprised'
      ? 'M45 36.8 Q51.5 33.8 58 37.5'
      : pose === 'sleep'
      ? 'M46 40 Q52 39 58 40.2'
      : 'M45.5 39.6 L58 40.2';

  const browRight =
    pose === 'pull' || pose === 'push' || pose === 'web_shoot'
      ? 'M81 40.5 L68 43'
      : pose === 'surprised'
      ? 'M68 37.5 Q74.5 33.8 81 36.8'
      : pose === 'sleep'
      ? 'M68 40.2 Q74 39 80 40'
      : 'M68 40.2 L80.5 39.6';

  const mouth = (() => {
    if (pose === 'pull' || pose === 'push') {
      return (
        <g>
          <path d="M56 63.2 Q63 60.8 70 63.2 Q70 67.2 63 67.2 Q56 67.2 56 63.2 Z" fill="#FFFFFF" stroke={strokeInk} strokeWidth="1.4" />
          <line x1="57" y1="65.2" x2="69" y2="65.2" stroke={strokeInk} strokeWidth="1.1" />
        </g>
      );
    }
    if (pose === 'surprised' || pose === 'fall') {
      return <ellipse cx="63" cy="64.5" rx="3.9" ry="4.5" fill="#7D2E33" stroke={strokeInk} strokeWidth="1.6" />;
    }
    if (pose === 'happy' || pose === 'wave' || pose === 'juggle' || pose === 'web_shoot') {
      return (
        <path
          d="M55.5 62.6 Q63 68.8 70.5 62.6 Z"
          fill="#8E3238"
          stroke={strokeInk}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      );
    }
    if (pose === 'sleep') {
      return <path d="M58.5 63.4 Q63 65.4 67.5 63.2" fill="none" stroke="#7A3432" strokeWidth="1.8" strokeLinecap="round" />;
    }
    if (pose === 'sit') {
      // Royal confident smirk on the golden throne!
      return <path d="M57 63.2 Q64 66.8 69.8 61.8" fill="none" stroke="#7A3432" strokeWidth="2" strokeLinecap="round" />;
    }
    return <path d="M56.8 63.2 Q63 66.6 69.2 62.8" fill="none" stroke="#7A3432" strokeWidth="2" strokeLinecap="round" />;
  })();

  const glintActive = glintProgress >= 0 && glintProgress <= 1;
  const glintOffset = glintActive ? -18 + glintProgress * 56 : -30;

  return (
    <g>
      {/* Ears */}
      <ellipse cx="38" cy="49.5" rx="4.4" ry="6.2" fill="#C1845A" stroke={strokeInk} strokeWidth="2.3" />
      <path d="M37.8 47.5 Q39.2 49.5 37.8 52" fill="none" stroke="#905A37" strokeWidth="1.4" strokeLinecap="round" />

      <ellipse cx="88" cy="49.5" rx="4.4" ry="6.2" fill="#C1845A" stroke={strokeInk} strokeWidth="2.3" />
      <path d="M88.2 47.5 Q86.8 49.5 88.2 52" fill="none" stroke="#905A37" strokeWidth="1.4" strokeLinecap="round" />
      {/* Tiny silver earring stud */}
      <circle cx="90.6" cy="54.2" r="1.8" fill="#E2E8F0" stroke={strokeInk} strokeWidth="1.1" />

      {/* Cute rounded-oval chibi head shape */}
      <path
        d="M39 41.5 C39 22.8, 49.8 18.2, 63 18.2 C76.2 18.2, 87 22.8, 87 41.5 C87 58.6, 77.6 72.8, 63 74 C48.4 72.8, 39 58.6, 39 41.5 Z"
        fill="url(#avSkin)"
        stroke={strokeInk}
        strokeWidth={sw}
      />

      {/* Warm subtle cel highlights & cute rosy blush */}
      <ellipse cx="55" cy="34" rx="8.5" ry="4.2" fill="#EAB892" opacity="0.34" />
      <ellipse cx="47.2" cy="55.8" rx="5.0" ry="2.6" fill="#E07A74" opacity="0.4" />
      <ellipse cx="78.8" cy="55.8" rx="5.0" ry="2.6" fill="#E07A74" opacity="0.4" />

      {/* Wispy sideburn curls */}
      <path d="M39.5 42 C38.5 47, 40 52, 41.8 54" fill="none" stroke="#18141C" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M86.5 42 C87.5 47, 86 52, 84.2 54" fill="none" stroke="#18141C" strokeWidth="2.8" strokeLinecap="round" />

      {/* Neat slim trimmed jawline beard + goatee matching real photos */}
      <path
        d="M43 57.4 C45.6 66.5, 53.2 73.2, 63 74 C72.8 73.2, 80.4 66.5, 83 57.4 C79.5 63.8, 73.2 69.2, 63 69.6 C52.8 69.2, 46.5 63.8, 43 57.4 Z"
        fill="#1A1519"
        opacity="0.88"
      />
      <path d="M55.5 68.5 C57.5 73.8, 68.5 73.8, 70.5 68.5 C67 70.4, 59 70.4, 55.5 68.5 Z" fill="#151115" />
      <path d="M61.4 66.8 L64.6 66.8 L64 69.2 L62 69.2 Z" fill="#171217" opacity="0.82" />

      {/* Fluffy bouncy curly black hair with ringlet lobes & fringe tufts */}
      <g>
        <path
          d="
            M37 41
            C33 38.5, 32.2 32.5, 36 29
            C32.8 24.5, 34.8 18.2, 40.2 16.6
            C39.6 10.8, 45 7.2, 50.8 9
            C54.2 4.2, 61.2 4, 65 8
            C69.8 4, 77.6 5.4, 79.6 10.6
            C85.8 9.6, 90.2 14.5, 88.2 19.6
            C93.2 22.2, 93.6 28.8, 89.6 32.2
            C92 36.2, 89.6 41, 86.2 41.8
            C83.8 37.2, 82.4 31.8, 78.6 29.4
            C75.5 32.2, 71 33.2, 67.6 30.8
            C64.2 34.4, 58.2 33.8, 55.4 30.6
            C52 33.6, 47 32.4, 44.5 29.4
            C41.4 32.4, 39.6 36.8, 37 41 Z
          "
          fill="url(#avHair)"
          stroke={strokeInk}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        <path
          d="M46.5 27.5 Q49 32 52.2 28.2 M57.8 28 Q61 32.5 64 28 M69 28 Q71.8 31.5 74 27.5"
          fill="#17151E"
          stroke={strokeInk}
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path
          d="
            M41.5 21 C43.5 17, 48.5 17, 49.5 21
            M53 15 C56 10.5, 62 10.5, 64 15
            M67 15 C70 10.5, 76 11, 77 15.5
            M79.5 21 C82.5 18, 86.5 19.5, 86.5 23
            M46 26 C49 22, 54 22, 55 26
            M59 23 C62 19, 67 19, 68 23
            M72 24 C75 20, 79 21, 80 25
            M38 31 C39 27.5, 42 27.5, 43 31
            M83.5 30.5 C85 27, 88 28, 88 31
          "
          fill="none"
          stroke="#3E3A50"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path d="M51 11.4 Q63 8.4 75 11.4" fill="none" stroke="#625C7E" strokeWidth="1.7" strokeLinecap="round" opacity="0.68" />
      </g>

      {/* Bold straight-horizontal eyebrows */}
      <path d={browLeft} fill="none" stroke="#181317" strokeWidth="3.5" strokeLinecap="round" />
      <path d={browRight} fill="none" stroke="#181317" strokeWidth="3.5" strokeLinecap="round" />

      {/* Peeking eyes when sunglasses slip down OR peacefully closed sleeping eyes! */}
      {pose === 'sleep' ? (
        <g>
          <path d="M46 47.5 Q52 52 58 47.5" fill="none" stroke={strokeInk} strokeWidth="2.8" strokeLinecap="round" />
          <path d="M68 47.5 Q74 52 80 47.5" fill="none" stroke={strokeInk} strokeWidth="2.8" strokeLinecap="round" />
          <path d="M47 49.5 L45 51.5 M79 49.5 L81 51.5" stroke={strokeInk} strokeWidth="1.5" strokeLinecap="round" opacity="0.55" />
        </g>
      ) : (sunglassesDrop > 2 || pose === 'surprised' || pose === 'fall') && (
        <g>
          {isBlinking ? (
            <>
              <path d="M48 45 Q52 48 56 45" fill="none" stroke={strokeInk} strokeWidth="2.2" strokeLinecap="round" />
              <path d="M70 45 Q74 48 78 45" fill="none" stroke={strokeInk} strokeWidth="2.2" strokeLinecap="round" />
            </>
          ) : (
            <>
              <ellipse cx="52" cy="44.5" rx="4.4" ry="4.2" fill="#FFFFFF" stroke={strokeInk} strokeWidth="1.5" />
              <circle cx="52" cy="44.5" r="2.1" fill="#171319" />
              <circle cx="51" cy="43.3" r="0.85" fill="#FFFFFF" />
              <ellipse cx="74" cy="44.5" rx="4.4" ry="4.2" fill="#FFFFFF" stroke={strokeInk} strokeWidth="1.5" />
              <circle cx="74" cy="44.5" r="2.1" fill="#171319" />
              <circle cx="73" cy="43.3" r="0.85" fill="#FFFFFF" />
            </>
          )}
        </g>
      )}

      {/* Signature dark olive/smoke sunglasses (set aside neatly beside bed while sleeping!) */}
      {pose !== 'sleep' && (
      <g transform={`translate(0, ${sunglassesDrop}) rotate(${sunglassesTilt}, 63, 48)`}>
        <line x1="38.5" y1="46.8" x2="42.2" y2="46.8" stroke="url(#avGold)" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="83.8" y1="46.8" x2="87.5" y2="46.8" stroke="url(#avGold)" strokeWidth="2.5" strokeLinecap="round" />

        <rect x="42" y="42.5" width="18.8" height="12.2" rx="4" fill="url(#avLens)" stroke="#1C1917" strokeWidth="1.9" />
        <rect x="65.2" y="42.5" width="18.8" height="12.2" rx="4" fill="url(#avLens)" stroke="#1C1917" strokeWidth="1.9" />

        <path d="M60.2 46.2 Q63 44.2 65.8 46.2" fill="none" stroke="url(#avGold)" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="43" y1="43.2" x2="59.8" y2="43.2" stroke="url(#avGold)" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="66.2" y1="43.2" x2="83" y2="43.2" stroke="url(#avGold)" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="60.2" cy="49.5" r="1.15" fill="#E8D39B" />
        <circle cx="65.8" cy="49.5" r="1.15" fill="#E8D39B" />

        <g clipPath="url(#lensClipL)">
          <polygon points="43,41 50,41 45,57 39,57" fill="#FFFFFF" opacity="0.2" />
          {glintActive && (
            <polygon
              points={`${43 + glintOffset},40 ${51 + glintOffset},40 ${44 + glintOffset},58 ${36 + glintOffset},58`}
              fill="#FFFFFF"
              opacity="0.82"
            />
          )}
        </g>
        <g clipPath="url(#lensClipR)">
          <polygon points="66,41 73,41 68,57 62,57" fill="#FFFFFF" opacity="0.2" />
          {glintActive && (
            <polygon
              points={`${66 + glintOffset},40 ${74 + glintOffset},40 ${67 + glintOffset},58 ${59 + glintOffset},58`}
              fill="#FFFFFF"
              opacity="0.82"
            />
          )}
        </g>
      </g>
      )}

      {/* Defined nose tip */}
      <path d="M61.4 54.6 Q63 58 65.4 56" fill="none" stroke="#9F653D" strokeWidth="2" strokeLinecap="round" />
      <circle cx="62.4" cy="54.2" r="1.15" fill="#ECC09C" opacity="0.65" />

      {/* Neat curved dark mustache */}
      <path
        d="M53.2 61.2 C55.8 57.6, 60.8 58, 63 59.5 C65.2 58, 70.2 57.6, 72.8 61.2 C70.2 61.4, 66 60.5, 63 61.2 C60 60.5, 55.8 61.4, 53.2 61.2 Z"
        fill="#161116"
        stroke="#161116"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      {mouth}
    </g>
  );
};

export const AnimeAvatarSvg: React.FC<AnimeAvatarSvgProps> = ({
  pose,
  phase,
  suit = 'default',
  isDark = false,
  isBlinking = false,
  glintProgress = -1,
  className = '',
}) => {
  const isSpidey = suit === 'spiderman';
  const isDoom = suit === 'doom';
  const strokeInk = '#16111A';
  const sw = 2.45;
  const shadowFilter = isDoom
    ? isDark
      ? 'drop-shadow(0 0 6px rgba(34,197,94,0.45)) drop-shadow(0 6px 12px rgba(0,0,0,0.72))'
      : 'drop-shadow(0 0 5px rgba(22,163,74,0.28)) drop-shadow(0 3px 6px rgba(15,23,42,0.18))'
    : isDark
    ? 'drop-shadow(0 0 1.3px rgba(255,255,255,0.48)) drop-shadow(0 6px 12px rgba(0,0,0,0.68))'
    : 'drop-shadow(0 3px 6px rgba(15,23,42,0.16))';

  // Dynamic garment colors switch cleanly between Gowreesh blazer, Spider-Man suit & Doctor Doom armor!
  const armFillLeft = isDoom ? '#475569' : isSpidey ? '#1D4ED8' : '#1D2B40';
  const armFillRight = isDoom ? '#64748B' : isSpidey ? '#1D4ED8' : '#24354E';
  const handFill = isDoom ? '#94A3B8' : isSpidey ? '#DC2626' : '#CC9165';
  const cuffStroke = isDoom ? '#CBD5E1' : isSpidey ? '#111114' : '#CBD5E1';
  const legFillL = isDoom ? '#475569' : isSpidey ? '#1D4ED8' : '#1E293B';
  const legFillR = isDoom ? '#64748B' : isSpidey ? '#1E40AF' : '#233044';
  const shoeFill = isDoom ? '#334155' : isSpidey ? '#DC2626' : '#1A1E26';
  const soleColor = isDoom ? '#94A3B8' : isSpidey ? '#111114' : '#F8FAFC';

  const defsBlock = (
    <defs>
      <linearGradient id="doomCloak" x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0%" stopColor="#16A34A" />
        <stop offset="48%" stopColor="#14532D" />
        <stop offset="100%" stopColor="#052E16" />
      </linearGradient>
      <linearGradient id="doomWhiteCloak" x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="56%" stopColor="#E2E8F0" />
        <stop offset="100%" stopColor="#CBD5E1" />
      </linearGradient>
      <linearGradient id="doomSteel" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#E2E8F0" />
        <stop offset="40%" stopColor="#94A3B8" />
        <stop offset="78%" stopColor="#64748B" />
        <stop offset="100%" stopColor="#334155" />
      </linearGradient>
      <linearGradient id="doomPlatinum" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="45%" stopColor="#E2E8F0" />
        <stop offset="82%" stopColor="#94A3B8" />
        <stop offset="100%" stopColor="#64748B" />
      </linearGradient>
      <linearGradient id="doomObsidian" x1="0" y1="0" x2="0.6" y2="1">
        <stop offset="0%" stopColor="#334155" />
        <stop offset="42%" stopColor="#1E293B" />
        <stop offset="100%" stopColor="#090E17" />
      </linearGradient>
      <linearGradient id="doomMarble" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#1E293B" />
        <stop offset="52%" stopColor="#0F172A" />
        <stop offset="100%" stopColor="#020617" />
      </linearGradient>
      <radialGradient id="doomGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#DCFCE7" stopOpacity="0.95" />
        <stop offset="45%" stopColor="#4ADE80" stopOpacity="0.7" />
        <stop offset="100%" stopColor="#16A34A" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="spideyRed" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#EF4444" />
        <stop offset="100%" stopColor="#B91C1C" />
      </linearGradient>
      <linearGradient id="spideyBlue" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#2563EB" />
        <stop offset="100%" stopColor="#1E3A8A" />
      </linearGradient>
      <linearGradient id="avSkin" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#DDA276" />
        <stop offset="68%" stopColor="#CC9165" />
        <stop offset="100%" stopColor="#B1764C" />
      </linearGradient>
      <linearGradient id="avHair" x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0%" stopColor="#262332" />
        <stop offset="100%" stopColor="#121118" />
      </linearGradient>
      <linearGradient id="avBlazer" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#2A3E59" />
        <stop offset="100%" stopColor="#162133" />
      </linearGradient>
      <linearGradient id="avLens" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#324435" stopOpacity="0.93" />
        <stop offset="50%" stopColor="#202D22" stopOpacity="0.96" />
        <stop offset="100%" stopColor="#121A14" stopOpacity="0.98" />
      </linearGradient>
      <linearGradient id="avGold" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#C9A255" />
        <stop offset="50%" stopColor="#F5E1A4" />
        <stop offset="100%" stopColor="#C9A255" />
      </linearGradient>
      <linearGradient id="throneGold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FDE68A" />
        <stop offset="48%" stopColor="#F59E0B" />
        <stop offset="100%" stopColor="#B45309" />
      </linearGradient>
      <linearGradient id="throneVelvet" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#9F1239" />
        <stop offset="100%" stopColor="#4C0519" />
      </linearGradient>
      <linearGradient id="bedDuvet" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#818CF8" />
        <stop offset="100%" stopColor="#4338CA" />
      </linearGradient>
      <linearGradient id="avPillow" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="100%" stopColor="#BFDBFE" />
      </linearGradient>
      <clipPath id="lensClipL">
        <rect x="42" y="42.5" width="18.8" height="12.2" rx="4" />
      </clipPath>
      <clipPath id="lensClipR">
        <rect x="65.2" y="42.5" width="18.8" height="12.2" rx="4" />
      </clipPath>
    </defs>
  );

  // =========================================================================
  // 1. GOD EMPEROR DOOM OBSIDIAN THRONE (White Costume!) OR GOLDEN KING THRONE
  // =========================================================================
  if (pose === 'sit') {
    const kick = Math.sin(phase * 3.0) * 5;
    const crownTwinkle = 0.65 + Math.sin(phase * 6) * 0.35;

    if (isDoom) {
      // God Emperor Doom — Pure Ivory-White Costume on a Film-Accurate Dark Obsidian & Veined Marble Gothic Throne!
      const runePulse = 0.52 + Math.sin(phase * 3.5) * 0.32;
      return (
        <svg viewBox="0 0 130 144" className={className} style={{ overflow: 'visible', filter: shadowFilter }}>
          {defsBlock}

          {/* Subtle emerald Yggdrasil aura behind Emperor Doom's throne */}
          <ellipse cx="65" cy="60" rx="54" ry="50" fill="url(#doomGlow)" opacity={0.28 + runePulse * 0.2} />

          {/* Monumental Brutalist Obsidian & Veined Marble Gothic Throne (Avengers: Doomsday / Battleworld!) */}
          <g>
            {/* Towering jagged cathedral/Latverian throne spires */}
            <path
              d="
                M16 116
                L14 42 L22 18 L29 28
                L36 4 L48 16
                L65 -20
                L82 16 L94 4
                L101 28 L108 18 L116 42
                L114 116 Z
              "
              fill="url(#doomObsidian)"
              stroke={strokeInk}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            {/* Inner recessed dark veined-marble monolith panel */}
            <path
              d="M27 108 L26 42 L38 22 L65 -4 L92 22 L104 42 L103 108 Z"
              fill="url(#doomMarble)"
              stroke="#475569"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            {/* Subtle marble mineral veins + carved geometric Latverian bevel lines */}
            <path d="M40 30 L48 48 L43 72 M88 28 L79 52 L85 76" stroke="#334155" strokeWidth="1.3" fill="none" opacity="0.7" />
            <path d="M65 -14 L65 14 M36 9 L42 26 M94 9 L88 26" stroke="#64748B" strokeWidth="1.5" strokeLinecap="round" opacity="0.58" />
            {/* Glowing Yggdrasil/Doom emerald arcane veins etched up the obsidian pillars */}
            <path
              d="M22 104 L22 46 L27 29 M108 104 L108 46 L103 29"
              fill="none"
              stroke="#4ADE80"
              strokeWidth="1.7"
              strokeLinecap="round"
              opacity={runePulse}
            />
            {/* Twin sculpted throne crown-rune diamonds */}
            <path d="M65 -11 L69 -6 L65 -1 L61 -6 Z" fill="#4ADE80" opacity={runePulse} stroke="#DCFCE7" strokeWidth="0.9" />
            <path d="M22 36 L25 40 L22 44 L19 40 Z" fill="#22C55E" opacity={runePulse * 0.9} />
            <path d="M108 36 L111 40 L108 44 L105 40 Z" fill="#22C55E" opacity={runePulse * 0.9} />
          </g>

          {/* God Emperor Doctor Doom (Pure White Cloak, Tunic & Platinum-Silver Mask!) */}
          <g transform="translate(2, 6)">
            <DoomCapeBack phase={phase} strokeInk={strokeInk} sw={sw} flare={-0.18} emperor />
            <DoomTorso strokeInk={strokeInk} sw={sw} emperor />
            <DoomHead pose="sit" phase={phase} strokeInk={strokeInk} sw={sw} emperor />
          </g>

          {/* Heavy Obsidian Throne Seat, Stepped Dais Base & Sculpted Stone Armrests */}
          <g>
            {/* Stepped dark obsidian dais base flush at ground y=139 */}
            <rect x="14" y="131" width="102" height="8.5" rx="2.5" fill="#0F172A" stroke={strokeInk} strokeWidth="2.1" />
            {/* Recessed obsidian seat apron behind boots */}
            <rect x="26" y="110" width="78" height="22" rx="3" fill="#090E17" stroke={strokeInk} strokeWidth="2.1" />
            {/* Heavy beveled marble pillars / legs */}
            <rect x="18" y="106" width="16" height="26" rx="2.5" fill="url(#doomObsidian)" stroke={strokeInk} strokeWidth="2.1" />
            <rect x="96" y="106" width="16" height="26" rx="2.5" fill="url(#doomObsidian)" stroke={strokeInk} strokeWidth="2.1" />
            <line x1="26" y1="110" x2="26" y2="128" stroke="#4ADE80" strokeWidth="1.2" opacity={runePulse * 0.65} />
            <line x1="104" y1="110" x2="104" y2="128" stroke="#4ADE80" strokeWidth="1.2" opacity={runePulse * 0.65} />

            {/* Dark stone seat slab & front silver-beveled edge */}
            <rect x="20" y="96" width="90" height="13" rx="3" fill="url(#doomMarble)" stroke={strokeInk} strokeWidth={sw} />
            <rect x="17" y="106" width="96" height="6.8" rx="2.5" fill="url(#doomObsidian)" stroke={strokeInk} strokeWidth="2.1" />

            {/* Soft drop shadows under dangling boots */}
            <ellipse cx="53" cy="114" rx="9" ry="2.8" fill="#020617" opacity="0.7" />
            <ellipse cx="77" cy="114" rx="9" ry="2.8" fill="#020617" opacity="0.7" />

            {/* Armored platinum/silver bent thighs sitting ON TOP of stone slab! */}
            <rect x="46" y="96" width="15" height="14" rx="5" fill="#94A3B8" stroke={strokeInk} strokeWidth="2.1" />
            <rect x="69" y="96" width="15" height="14" rx="5" fill="#94A3B8" stroke={strokeInk} strokeWidth="2.1" />
            <ellipse cx="53.5" cy="105" rx="5.8" ry="3.2" fill="#E2E8F0" opacity="0.55" />
            <ellipse cx="76.5" cy="105" rx="5.8" ry="3.2" fill="#E2E8F0" opacity="0.55" />

            {/* Brutalist carved stone armrests with subtle metallic crest trim */}
            <path d="M13 84 L38 84 L40 94 L15 94 Z" fill="url(#doomObsidian)" stroke={strokeInk} strokeWidth="2.1" strokeLinejoin="round" />
            <path d="M92 84 L117 84 L115 94 L90 94 Z" fill="url(#doomObsidian)" stroke={strokeInk} strokeWidth="2.1" strokeLinejoin="round" />
            <line x1="16" y1="86.5" x2="36" y2="86.5" stroke="#94A3B8" strokeWidth="1.2" opacity="0.65" />
            <line x1="94" y1="86.5" x2="114" y2="86.5" stroke="#94A3B8" strokeWidth="1.2" opacity="0.65" />

            {/* Platinum gauntleted arms resting regally on armrests + cosmic emerald glint on right palm! */}
            <path d="M46 80 Q37 83.5 32 86" fill="none" stroke="#CBD5E1" strokeWidth="10" strokeLinecap="round" />
            <circle cx="30" cy="86.8" r="4.8" fill="#E2E8F0" stroke={strokeInk} strokeWidth="2" />
            <path d="M84 80 Q93 83.5 98 86" fill="none" stroke="#CBD5E1" strokeWidth="10" strokeLinecap="round" />
            <circle cx="100" cy="86.8" r="4.8" fill="#E2E8F0" stroke={strokeInk} strokeWidth="2" />
            {/* Tiny floating emerald power orb hovering above Emperor Doom's fist */}
            <circle cx="100" cy="77.5" r="5.5" fill="url(#doomGlow)" opacity={0.6 + runePulse * 0.4} />
            <circle cx="100" cy="77.5" r="2.1" fill="#DCFCE7" opacity={runePulse} />
          </g>

          {/* Dangling silver-platinum greaves & armored iron boots cleanly IN FRONT of dais! */}
          <g>
            <g transform={`translate(53.5, 108) rotate(${kick * 0.4})`}>
              <rect x="-6.6" y="0" width="13.2" height="18" rx="5" fill="#94A3B8" stroke={strokeInk} strokeWidth="2.1" />
              <path d="M-7.5 14 C-8.5 21, -4.5 24, 4.5 24 C10.5 24, 12.5 21, 10.5 15 Z" fill="#475569" stroke={strokeInk} strokeWidth="2.1" />
              <line x1="-6" y1="22.3" x2="9.5" y2="22.3" stroke="#E2E8F0" strokeWidth="2.1" strokeLinecap="round" />
            </g>
            <g transform={`translate(76.5, 108) rotate(${-kick * 0.4})`}>
              <rect x="-6.6" y="0" width="13.2" height="18" rx="5" fill="#94A3B8" stroke={strokeInk} strokeWidth="2.1" />
              <path d="M-7.5 14 C-8.5 21, -4.5 24, 4.5 24 C10.5 24, 12.5 21, 10.5 15 Z" fill="#475569" stroke={strokeInk} strokeWidth="2.1" />
              <line x1="-6" y1="22.3" x2="9.5" y2="22.3" stroke="#E2E8F0" strokeWidth="2.1" strokeLinecap="round" />
            </g>
          </g>
        </svg>
      );
    }

    return (
      <svg viewBox="0 0 130 144" className={className} style={{ overflow: 'visible', filter: shadowFilter }}>
        {defsBlock}

        {/* Ornate Golden King Throne Backrest */}
        <g>
          {/* Tall arched gold frame rising majestically behind his curly hair! */}
          <path
            d="M25 112 L25 32 Q25 10 65 6 Q105 10 105 32 L105 112 Z"
            fill="url(#throneGold)"
            stroke={strokeInk}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Ornate Royal Crown Crest clearly visible ABOVE hair! */}
          <path
            d="M44 10 L49 -10 L57 2 L65 -16 L73 2 L81 -10 L86 10 Z"
            fill="url(#throneGold)"
            stroke={strokeInk}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="65" cy="-2" r="3.6" fill="#EF4444" stroke={strokeInk} strokeWidth="1.3" />
          <circle cx="51" cy="2" r="2.1" fill="#38BDF8" stroke={strokeInk} strokeWidth="1" />
          <circle cx="79" cy="2" r="2.1" fill="#38BDF8" stroke={strokeInk} strokeWidth="1" />
          {/* Tiny golden twinkle sparkle near crown */}
          <path
            d="M92 -12 L93.8 -8 L98 -6.2 L93.8 -4.4 L92 -0.4 L90.2 -4.4 L86 -6.2 L90.2 -8 Z"
            fill="#FEF08A"
            opacity={crownTwinkle}
          />

          {/* Royal Crimson Velvet Tufted Back Panel */}
          <path
            d="M33 104 L33 36 Q33 19 65 15 Q97 19 97 36 L97 104 Z"
            fill="url(#throneVelvet)"
            stroke={strokeInk}
            strokeWidth="2"
          />
          {/* Side finials raised proportionally */}
          <circle cx="27" cy="28" r="5.5" fill="url(#throneGold)" stroke={strokeInk} strokeWidth="2.2" />
          <circle cx="103" cy="28" r="5.5" fill="url(#throneGold)" stroke={strokeInk} strokeWidth="2.2" />
          {/* Tuft buttons */}
          <circle cx="48" cy="48" r="1.6" fill="#FDE68A" opacity="0.65" />
          <circle cx="82" cy="48" r="1.6" fill="#FDE68A" opacity="0.65" />
          <circle cx="48" cy="68" r="1.6" fill="#FDE68A" opacity="0.65" />
          <circle cx="82" cy="68" r="1.6" fill="#FDE68A" opacity="0.65" />
        </g>

        {/* Mini Gowreesh (or full Spider-Man Suit + Mask, or Doctor Doom!) sitting royally inside the throne! */}
        <g transform="translate(2, 6)">
          {isDoom && <DoomCapeBack phase={phase} strokeInk={strokeInk} sw={sw} flare={-0.3} />}
          {isDoom ? (
            <DoomTorso strokeInk={strokeInk} sw={sw} />
          ) : isSpidey ? (
            <SpideyTorso strokeInk={strokeInk} sw={sw} />
          ) : (
            <>
              <rect x="56.5" y="64" width="13" height="12" rx="4" fill="#BA7F55" stroke={strokeInk} strokeWidth="2.2" />
              <path
                d="M44.5 76 C47 71, 54 70, 63 70 C72 70, 79 71, 81.5 76 L83.5 98 C83.5 102, 80 104, 75 104 L51 104 C46 104, 42.5 102, 42.5 98 Z"
                fill="url(#avBlazer)"
                stroke={strokeInk}
                strokeWidth={sw}
              />
              <path d="M55 70 L71 70 L68 103 L58 103 Z" fill="#F8FAFC" stroke={strokeInk} strokeWidth="1.6" />
              <path d="M58.5 72.5 Q63 77.8 67.5 72.5" fill="none" stroke="#CBD5E1" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M50.5 71 L59 91 L55.5 103 L45.5 101 Z" fill="#1D2B40" stroke={strokeInk} strokeWidth="1.8" />
              <path d="M75.5 71 L67 91 L70.5 103 L80.5 101 Z" fill="#1D2B40" stroke={strokeInk} strokeWidth="1.8" />
              <path d="M71 86 L77 82 L80 86 Z" fill="#10B981" stroke={strokeInk} strokeWidth="1.1" />
              <circle cx="63" cy="89" r="1.3" fill="#94A3B8" />
            </>
          )}

          {/* Head (Doctor Doom Hood+Mask, Spider-Man Mask, or Gowreesh!) */}
          {isDoom ? (
            <DoomHead pose="sit" phase={phase} strokeInk={strokeInk} sw={sw} />
          ) : isSpidey ? (
            <SpideyHead pose="sit" strokeInk={strokeInk} sw={sw} />
          ) : (
            <HeadCluster
              pose="sit"
              strokeInk={strokeInk}
              sw={sw}
              isBlinking={isBlinking}
              glintProgress={glintProgress}
              sunglassesDrop={0}
              sunglassesTilt={-1}
            />
          )}
        </g>

        {/* Gold Throne Seat Cushion & Base Frame with Clear 3D Depth (legs sit ON TOP of cushion!) */}
        <g>
          {/* Recessed dark gold lower base apron behind dangling legs */}
          <rect x="28" y="110" width="74" height="24" rx="4" fill="#92400E" stroke={strokeInk} strokeWidth="2.2" />
          {/* Throne sturdy gold legs */}
          <rect x="24" y="108" width="14" height="31" rx="3.5" fill="url(#throneGold)" stroke={strokeInk} strokeWidth="2.2" />
          <rect x="92" y="108" width="14" height="31" rx="3.5" fill="url(#throneGold)" stroke={strokeInk} strokeWidth="2.2" />

          {/* Plush Crimson Velvet Seat Cushion (3D top surface where thighs rest!) */}
          <rect x="24" y="96" width="82" height="14" rx="6" fill="url(#throneVelvet)" stroke={strokeInk} strokeWidth={sw} />
          {/* Crisp front gold rim edge (knees hang clearly IN FRONT of this line!) */}
          <rect x="21" y="107" width="88" height="7.5" rx="3.5" fill="url(#throneGold)" stroke={strokeInk} strokeWidth="2.2" />
          {/* Soft shadow cast underneath dangling legs onto the gold seat front */}
          <ellipse cx="53" cy="115" rx="9" ry="2.8" fill="#451A03" opacity="0.48" />
          <ellipse cx="77" cy="115" rx="9" ry="2.8" fill="#451A03" opacity="0.48" />

          {/* Horizontal bent thighs sitting cleanly ON TOP of the velvet cushion! */}
          <rect x="46" y="96" width="15" height="14" rx="5.5" fill={legFillL} stroke={strokeInk} strokeWidth="2.2" />
          <rect x="69" y="96" width="15" height="14" rx="5.5" fill={legFillR} stroke={strokeInk} strokeWidth="2.2" />
          {/* Subtle knee highlights projecting forward over seat edge */}
          <ellipse cx="53.5" cy="105" rx="5.8" ry="3.2" fill="#334155" opacity="0.6" />
          <ellipse cx="76.5" cy="105" rx="5.8" ry="3.2" fill="#334155" opacity="0.6" />

          {/* Gold armrests */}
          <rect x="18" y="85" width="24" height="10" rx="5" fill="url(#throneGold)" stroke={strokeInk} strokeWidth="2.2" />
          <rect x="88" y="85" width="24" height="10" rx="5" fill="url(#throneGold)" stroke={strokeInk} strokeWidth="2.2" />
          {/* Royal arms resting neatly on armrests */}
          <path d="M46 80 Q38 84 34 86.5" fill="none" stroke={armFillLeft} strokeWidth="10" strokeLinecap="round" />
          <circle cx="32" cy="87.5" r="4.8" fill={handFill} stroke={strokeInk} strokeWidth="2" />
          <path d="M84 80 Q92 84 96 86.5" fill="none" stroke={armFillRight} strokeWidth="10" strokeLinecap="round" />
          <circle cx="98" cy="87.5" r="4.8" fill={handFill} stroke={strokeInk} strokeWidth="2" />
        </g>

        {/* Dangling Shins & Sneakers hanging cleanly IN FRONT of the throne front edge! */}
        <g>
          <g transform={`translate(53.5, 108) rotate(${kick * 0.55})`}>
            <rect x="-6.6" y="0" width="13.2" height="18" rx="5.5" fill={legFillL} stroke={strokeInk} strokeWidth="2.2" />
            <path d="M-7.5 14 C-8.5 21, -4.5 24, 4.5 24 C10.5 24, 12.5 21, 10.5 15 Z" fill={shoeFill} stroke={strokeInk} strokeWidth="2.2" />
            <line x1="-6" y1="22.3" x2="9.5" y2="22.3" stroke={soleColor} strokeWidth="2.3" strokeLinecap="round" />
          </g>
          <g transform={`translate(76.5, 108) rotate(${-kick * 0.55})`}>
            <rect x="-6.6" y="0" width="13.2" height="18" rx="5.5" fill={legFillR} stroke={strokeInk} strokeWidth="2.2" />
            <path d="M-7.5 14 C-8.5 21, -4.5 24, 4.5 24 C10.5 24, 12.5 21, 10.5 15 Z" fill={shoeFill} stroke={strokeInk} strokeWidth="2.2" />
            <line x1="-6" y1="22.3" x2="9.5" y2="22.3" stroke={soleColor} strokeWidth="2.3" strokeLinecap="round" />
          </g>
        </g>
      </svg>
    );
  }

  // =========================================================================
  // 2. COZY MODERN LO-FI BED (`sleep` — peaceful closed eyes, real connected
  //    shoulder/arm & smoothly draped breathing duvet, sunglasses resting on footboard!)
  // =========================================================================
  if (pose === 'sleep') {
    const breath = Math.sin(phase * 1.45) * 1.6;
    const moonGlow = 0.72 + Math.sin(phase * 2.2) * 0.28;
    return (
      <svg viewBox="0 0 130 144" className={className} style={{ overflow: 'visible', filter: shadowFilter }}>
        {defsBlock}

        {/* Tiny warm crescent moon gently twinkling cleanly in open air above footboard */}
        <g transform="translate(86, 48)">
          <path
            d="M0 0 A 8 8 0 1 0 9 11 A 6.4 6.4 0 1 1 0 0 Z"
            fill="#FBBF24"
            stroke="#B45309"
            strokeWidth="0.9"
            opacity={moonGlow}
          />
          <circle cx="15" cy="3" r="1.4" fill="#FDE68A" opacity={moonGlow} />
          <circle cx="-10" cy="8" r="1.1" fill="#FDE68A" opacity={moonGlow * 0.8} />
        </g>

        {/* Sleek Modern Rounded Oak Bed Frame flush at ground y=139 */}
        <g>
          {/* Headboard (warm rounded walnut panel w/ subtle sheen) */}
          <rect x="4" y="80" width="12" height="59" rx="6" fill="#7C4A2D" stroke={strokeInk} strokeWidth={sw} />
          <line x1="8" y1="87" x2="8" y2="124" stroke="#A66D49" strokeWidth="2.2" strokeLinecap="round" opacity="0.55" />
          {/* Footboard */}
          <rect x="114" y="106" width="12" height="33" rx="6" fill="#7C4A2D" stroke={strokeInk} strokeWidth={sw} />
          <line x1="118" y1="112" x2="118" y2="126" stroke="#A66D49" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
          {/* Crisp off-white mattress */}
          <rect x="12" y="110" width="106" height="22" rx="7" fill="#F8FAFC" stroke={strokeInk} strokeWidth={sw} />
          {/* Sleek lower platform rail */}
          <rect x="10" y="128" width="110" height="11" rx="4.5" fill="#9A5B36" stroke={strokeInk} strokeWidth="2.2" />
          <line x1="18" y1="131.5" x2="112" y2="131.5" stroke="#C07E55" strokeWidth="1.6" strokeLinecap="round" opacity="0.45" />
        </g>

        {/* Signature gold-bridge sunglasses resting neatly folded on the wooden footboard (hidden in Spidey/Doom mode!) */}
        {!isSpidey && !isDoom && (
          <g transform="translate(103, 98.5) rotate(8)">
            <rect x="0" y="0" width="10" height="6.2" rx="2.2" fill="url(#avLens)" stroke="#1C1917" strokeWidth="1.2" />
            <rect x="12" y="0" width="10" height="6.2" rx="2.2" fill="url(#avLens)" stroke="#1C1917" strokeWidth="1.2" />
            <path d="M9.8 2.2 Q11 0.8 12.2 2.2" fill="none" stroke="url(#avGold)" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="1" y1="0.8" x2="9" y2="0.8" stroke="url(#avGold)" strokeWidth="1" />
            <line x1="13" y1="0.8" x2="21" y2="0.8" stroke="url(#avGold)" strokeWidth="1" />
          </g>
        )}

        {/* Fluffy Oversized Cloud Pillow cradling head softly */}
        <g transform="rotate(-6 34 106)">
          <rect
            x="11"
            y="91"
            width="46"
            height="24"
            rx="12"
            fill="url(#avPillow)"
            stroke={strokeInk}
            strokeWidth={sw}
          />
          <path d="M18 98 Q34 92 50 97" fill="none" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.85" />
        </g>

        {/* Smooth shoulder tucked softly beneath white sheet (Doom green, Spider-Man blue, or navy blazer!) */}
        <path
          d="M36 108 C42 98, 55 98, 60 107 L60 124 L36 124 Z"
          fill={isDoom ? 'url(#doomCloak)' : isSpidey ? 'url(#spideyBlue)' : 'url(#avBlazer)'}
          stroke={strokeInk}
          strokeWidth="2.1"
        />
        {!isSpidey && !isDoom && (
          <path d="M40 108 L49 104 L51 114 Z" fill="#F8FAFC" opacity="0.9" />
        )}

        {/* Head: Doctor Doom Mask, Full Spider-Man Mask, OR peacefully closed eyes! */}
        <g transform={`translate(35, 92) rotate(-14) scale(0.84) translate(-63, -46)`}>
          {isDoom ? (
            <DoomHead pose="sleep" phase={phase} strokeInk={strokeInk} sw={sw} />
          ) : isSpidey ? (
            <g>
              <SpideyHead pose="sleep" strokeInk={strokeInk} sw={sw} />
              {/* Relaxed squinted/closed mask eyes while napping! */}
              <path d="M45 48 Q52 51 58 47" fill="none" stroke="#111114" strokeWidth="2.8" strokeLinecap="round" />
              <path d="M81 48 Q74 51 68 47" fill="none" stroke="#111114" strokeWidth="2.8" strokeLinecap="round" />
            </g>
          ) : (
            <HeadCluster
              pose="sleep"
              strokeInk={strokeInk}
              sw={sw}
              isBlinking={false}
              glintProgress={-1}
              sunglassesDrop={0}
              sunglassesTilt={0}
            />
          )}
        </g>

        {/* Smooth, natural, believable breathing duvet draped over his full body! */}
        <g>
          {/* Duvet body — gentle breathing chest curve sloping smoothly down to ankles */}
          <path
            d={`
              M49 106
              C56 ${95 - breath}, 70 ${94 - breath}, 83 ${101 - breath * 0.45}
              C94 106, 106 107, 114 110
              L114 128
              L49 128 Z
            `}
            fill="url(#bedDuvet)"
            stroke={strokeInk}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Subtle natural vertical/diagonal blanket drape creases */}
          <path
            d={`M59 ${100 - breath * 0.7} Q70 ${97 - breath * 0.8} 82 ${103 - breath * 0.35}`}
            fill="none"
            stroke="#C7D2FE"
            strokeWidth="2.8"
            strokeLinecap="round"
            opacity="0.7"
          />
          <path
            d="M78 106 C80 114, 79 121, 76 127"
            fill="none"
            stroke="#312E81"
            strokeWidth="2.1"
            strokeLinecap="round"
            opacity="0.45"
          />
          <path
            d="M96 110 C98 116, 97 122, 95 127"
            fill="none"
            stroke="#312E81"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.4"
          />
          {/* Gentle quilt hem stitch near footboard */}
          <path d="M107 110 L107 127" stroke="#A5B4FC" strokeWidth="1.8" strokeDasharray="3 3" opacity="0.55" />

          {/* Clean crisp folded white bedsheet turnover cuff */}
          <path
            d={`M48 106 C53 ${97 - breath * 0.7}, 62 ${96 - breath * 0.7}, 66 103 L64 128 L48 128 Z`}
            fill="#F8FAFC"
            stroke={strokeInk}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <line x1="56" y1="101" x2="56" y2="126" stroke="#CBD5E1" strokeWidth="1.4" opacity="0.65" />

          {/* Connected arm & hand resting peacefully low on the folded sheet (face/smile 100% clear!) */}
          <path
            d="M54 114 Q49 116 45 113.5"
            fill="none"
            stroke={strokeInk}
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M54 114 Q49 116 45 113.5"
            fill="none"
            stroke={armFillRight}
            strokeWidth="6"
            strokeLinecap="round"
          />
          <circle cx="43.5" cy="113" r="4.3" fill={handFill} stroke={strokeInk} strokeWidth="2" />
        </g>
      </svg>
    );
  }

  // =========================================================================
  // 3A. FIREFIGHTER-POLE SLIDE (`slide_pole` — sliding smoothly DOWN Internship rail!)
  // =========================================================================
  if (pose === 'slide_pole') {
    const poleX = 46;
    const sparkShift = (phase * 60) % 28;
    return (
      <svg viewBox="0 0 130 144" className={className} style={{ overflow: 'visible', filter: shadowFilter }}>
        {defsBlock}

        {/* Upward wind streaks & subtle friction sparks as he glides down the pole! */}
        <g stroke="#64748B" strokeWidth="2" strokeLinecap="round" opacity="0.5">
          <line x1={poleX - 12} y1={24 - sparkShift * 0.4} x2={poleX - 12} y2={48 - sparkShift * 0.4} />
          <line x1={poleX + 58} y1={34 - sparkShift * 0.5} x2={poleX + 58} y2={58 - sparkShift * 0.5} />
        </g>
        <g fill="#F59E0B" opacity="0.85">
          <circle cx={poleX - 4} cy={56 - sparkShift * 0.6} r="1.9" />
          <circle cx={poleX + 5} cy={104 - sparkShift * 0.5} r="1.6" />
        </g>

        {/* Back gripping arm reaching neatly to poleX */}
        {isDoom && (
          <g transform="translate(10, 0)">
            <DoomCapeBack phase={phase} strokeInk={strokeInk} sw={sw} flare={0.18} />
          </g>
        )}
        <g transform={`translate(63, 78) rotate(125)`}>
          <rect x="-5.4" y="-2" width="10.8" height="22" rx="5.4" fill={armFillLeft} stroke={strokeInk} strokeWidth="2.3" />
          <circle cx="0" cy="21" r="4.8" fill={handFill} stroke={strokeInk} strokeWidth="2" />
        </g>

        {/* Slim proportional straight legs gripping cleanly around poleX */}
        <g transform="translate(65, 102) rotate(16)">
          <rect x="-6.8" y="0" width="13.6" height="27" rx="6.5" fill={legFillL} stroke={strokeInk} strokeWidth="2.3" />
          <path d="M-8 22 C-9 28, -5 31, 4 31 C10 31, 12 28, 10 23 Z" fill={shoeFill} stroke={strokeInk} strokeWidth="2.1" />
          <line x1="-6.5" y1="29.3" x2="9.5" y2="29.3" stroke={soleColor} strokeWidth="2.3" strokeLinecap="round" />
        </g>

        {/* Torso (Doom, Blazer OR Spider-Man!) */}
        <g transform="translate(10, 0)">
          {isDoom ? (
            <DoomTorso strokeInk={strokeInk} sw={sw} />
          ) : isSpidey ? (
            <SpideyTorso strokeInk={strokeInk} sw={sw} />
          ) : (
            <>
              <rect x="56.5" y="66" width="13" height="12" rx="4" fill="#BA7F55" stroke={strokeInk} strokeWidth="2.2" />
              <path
                d="M46 77 C48.5 72, 55 71, 63 71 C71 71, 77.5 72, 80 77 L82 102 C82 105.5, 78.5 107.5, 74 107.5 L52 107.5 C47.5 107.5, 44 105.5, 44 102 Z"
                fill="url(#avBlazer)"
                stroke={strokeInk}
                strokeWidth={sw}
              />
              <path d="M55.5 71 L70.5 71 L68 106.5 L58 106.5 Z" fill="#F8FAFC" stroke={strokeInk} strokeWidth="1.6" />
              <path d="M58.5 73 Q63 78 67.5 73" fill="none" stroke="#CBD5E1" strokeWidth="1.7" strokeLinecap="round" />
              <path d="M70.5 86 L76.5 82 L79 86 Z" fill="#10B981" stroke={strokeInk} strokeWidth="1.1" />
            </>
          )}
        </g>

        {/* Front leg crossed snugly at poleX */}
        <g transform="translate(76, 102) rotate(32)">
          <rect x="-6.8" y="0" width="13.6" height="27" rx="6.5" fill={legFillR} stroke={strokeInk} strokeWidth="2.3" />
          <path d="M-7.5 22 C-8.5 28, -4.5 31, 4.5 31 C10.5 31, 12.5 28, 10.5 23 Z" fill={shoeFill} stroke={strokeInk} strokeWidth="2.1" />
          <line x1="-6" y1="29.3" x2="10" y2="29.3" stroke={soleColor} strokeWidth="2.3" strokeLinecap="round" />
        </g>

        {/* Head unobstructed */}
        <g transform="translate(73, 47) rotate(-4) scale(0.95) translate(-63, -46)">
          {isDoom ? (
            <DoomHead pose="slide_pole" phase={phase} strokeInk={strokeInk} sw={sw} />
          ) : isSpidey ? (
            <SpideyHead pose="slide_pole" strokeInk={strokeInk} sw={sw} />
          ) : (
            <HeadCluster
              pose="sit"
              strokeInk={strokeInk}
              sw={sw}
              isBlinking={isBlinking}
              glintProgress={glintProgress}
              sunglassesDrop={0}
              sunglassesTilt={-1}
            />
          )}
        </g>

        {/* Front arm wrapping straight onto poleX */}
        <g transform={`translate(71, 80) rotate(102)`}>
          <rect x="-5.4" y="-2" width="10.8" height="24" rx="5.4" fill={armFillRight} stroke={strokeInk} strokeWidth="2.3" />
          <rect x="-5.8" y="16" width="11.6" height="3.6" rx="1.2" fill={cuffStroke} stroke={strokeInk} strokeWidth="1.2" />
          <circle cx="0" cy="24" r="4.9" fill={handFill} stroke={strokeInk} strokeWidth="2" />
        </g>
      </svg>
    );
  }

  // =========================================================================
  // 3B. SLIM PROPORTIONAL CLIMBER (`climb` — climbing UP Internship rail OR web-climbing as Spider-Man!)
  // =========================================================================
  if (pose === 'climb') {
    const step = Math.sin(phase);
    const poleX = 46;
    const upperRot = 128 + step * 18;
    const lowerRot = 96 - step * 18;
    const legARot = 18 - step * 22;
    const legBRot = 18 + step * 22;
    return (
      <svg viewBox="0 0 130 144" className={className} style={{ overflow: 'visible', filter: shadowFilter }}>
        {defsBlock}
        {/* Upper arm gripping poleX */}
        {isDoom && (
          <g transform="translate(10, 0)">
            <DoomCapeBack phase={phase} strokeInk={strokeInk} sw={sw} flare={0.14} />
          </g>
        )}
        <g transform={`translate(64, 76) rotate(${upperRot})`}>
          <rect x="-5.2" y="-2" width="10.4" height="23" rx="5.2" fill={armFillLeft} stroke={strokeInk} strokeWidth="2.2" />
          <circle cx="0" cy="22" r="4.8" fill={handFill} stroke={strokeInk} strokeWidth="2" />
        </g>

        {/* Slim proportional alternating legs */}
        <g transform={`translate(66, 102) rotate(${legARot})`}>
          <rect x="-6.6" y="0" width="13.2" height="26" rx="6.3" fill={legFillL} stroke={strokeInk} strokeWidth="2.2" />
          <path d="M-7.5 21 C-8.5 27, -4.5 30, 4 30 C10 30, 12 27, 10 22 Z" fill={shoeFill} stroke={strokeInk} strokeWidth="2" />
          <line x1="-6" y1="28.3" x2="9.5" y2="28.3" stroke={soleColor} strokeWidth="2.2" strokeLinecap="round" />
        </g>

        {/* Torso */}
        <g transform="translate(10, 0)">
          {isDoom ? (
            <DoomTorso strokeInk={strokeInk} sw={sw} />
          ) : isSpidey ? (
            <SpideyTorso strokeInk={strokeInk} sw={sw} />
          ) : (
            <>
              <rect x="56.5" y="66" width="13" height="12" rx="4" fill="#BA7F55" stroke={strokeInk} strokeWidth="2.2" />
              <path
                d="M46 77 C48.5 72, 55 71, 63 71 C71 71, 77.5 72, 80 77 L82 102 C82 105.5, 78.5 107.5, 74 107.5 L52 107.5 C47.5 107.5, 44 105.5, 44 102 Z"
                fill="url(#avBlazer)"
                stroke={strokeInk}
                strokeWidth={sw}
              />
              <path d="M55.5 71 L70.5 71 L68 106.5 L58 106.5 Z" fill="#F8FAFC" stroke={strokeInk} strokeWidth="1.6" />
              <path d="M70.5 86 L76.5 82 L79 86 Z" fill="#10B981" stroke={strokeInk} strokeWidth="1.1" />
            </>
          )}
        </g>

        {/* Front slim alternating leg */}
        <g transform={`translate(76, 102) rotate(${legBRot})`}>
          <rect x="-6.6" y="0" width="13.2" height="26" rx="6.3" fill={legFillR} stroke={strokeInk} strokeWidth="2.2" />
          <path d="M-7.5 21 C-8.5 27, -4.5 30, 4 30 C10 30, 12 27, 10 22 Z" fill={shoeFill} stroke={strokeInk} strokeWidth="2" />
          <line x1="-6" y1="28.3" x2="9.5" y2="28.3" stroke={soleColor} strokeWidth="2.2" strokeLinecap="round" />
        </g>

        {/* Head (Doctor Doom, Spider-Man Mask, or Gowreesh!) */}
        <g transform={`translate(73, 47) rotate(${step * -2.5}) scale(0.95) translate(-63, -46)`}>
          {isDoom ? (
            <DoomHead pose="climb" phase={phase} strokeInk={strokeInk} sw={sw} />
          ) : isSpidey ? (
            <SpideyHead pose="climb" strokeInk={strokeInk} sw={sw} />
          ) : (
            <HeadCluster
              pose="idle"
              strokeInk={strokeInk}
              sw={sw}
              isBlinking={isBlinking}
              glintProgress={glintProgress}
              sunglassesDrop={0}
              sunglassesTilt={-1}
            />
          )}
        </g>

        {/* Lower gripping arm */}
        <g transform={`translate(71, 80) rotate(${lowerRot})`}>
          <rect x="-5.2" y="-2" width="10.4" height="24" rx="5.2" fill={armFillRight} stroke={strokeInk} strokeWidth="2.2" />
          <rect x="-5.6" y="16" width="11.2" height="3.6" rx="1.2" fill={cuffStroke} stroke={strokeInk} strokeWidth="1.2" />
          <circle cx="0" cy="23.5" r="4.9" fill={handFill} stroke={strokeInk} strokeWidth="2" />
        </g>
        <circle cx={poleX} cy="76" r="0" />
      </svg>
    );
  }

  // =========================================================================
  // 3C. DOCTOR DOOM MYSTIC GREEN FLIGHT (`fly_magic` — billowing cape + glowing emerald palm sigils!)
  // =========================================================================
  if (pose === 'fly_magic') {
    const hover = Math.sin(phase * 9) * 2.5;
    return (
      <svg viewBox="0 0 130 144" className={className} style={{ overflow: 'visible', filter: shadowFilter }}>
        {defsBlock}
        {/* Radiant emerald propulsion energy plume beneath boots */}
        <g opacity="0.9">
          <ellipse cx="63" cy="134" rx="28" ry="12" fill="url(#doomGlow)" />
          <path
            d={`M48 122 Q54 ${146 + hover} 63 ${150 + hover} Q72 ${146 + hover} 78 122 Z`}
            fill="#4ADE80"
            opacity="0.45"
          />
          <path
            d={`M54 122 Q60 ${138 + hover} 63 ${143 + hover} Q66 ${138 + hover} 72 122 Z`}
            fill="#DCFCE7"
            opacity="0.72"
          />
        </g>

        <g transform={`translate(0, ${hover * 0.6})`}>
          {/* Heroically flaring emerald cape */}
          <DoomCapeBack phase={phase} strokeInk={strokeInk} sw={sw} flare={1.0} />

          {/* Swept-back levitating armored boots */}
          <g transform="translate(55, 102) rotate(14)">
            <rect x="-6.6" y="0" width="13.2" height="27" rx="6.4" fill={legFillL} stroke={strokeInk} strokeWidth="2.3" />
            <path d="M-7.5 22 C-8.5 28, -4.5 31, 4 31 C10 31, 12 28, 10 23 Z" fill={shoeFill} stroke={strokeInk} strokeWidth="2.2" />
            <line x1="-6" y1="29.2" x2="9.5" y2="29.2" stroke={soleColor} strokeWidth="2.2" strokeLinecap="round" />
          </g>
          <g transform="translate(72, 101) rotate(-8)">
            <rect x="-6.6" y="0" width="13.2" height="25" rx="6.4" fill={legFillR} stroke={strokeInk} strokeWidth="2.3" />
            <path d="M-7.5 20 C-8.5 26, -4.5 29, 4 29 C10 29, 12 26, 10 21 Z" fill={shoeFill} stroke={strokeInk} strokeWidth="2.2" />
            <line x1="-6" y1="27.2" x2="9.5" y2="27.2" stroke={soleColor} strokeWidth="2.2" strokeLinecap="round" />
          </g>

          {/* Left casting arm + glowing green eldritch hand mandala */}
          <g transform="translate(42, 79) rotate(54)">
            <rect x="-5.4" y="-2" width="10.8" height="24" rx="5.4" fill={armFillLeft} stroke={strokeInk} strokeWidth="2.3" />
            <circle cx="0" cy="23.5" r="5" fill={handFill} stroke={strokeInk} strokeWidth="2" />
            <circle cx="0" cy="26" r="11.5" fill="url(#doomGlow)" />
            <ellipse cx="0" cy="26" rx="12" ry="4.4" fill="none" stroke="#4ADE80" strokeWidth="1.9" />
            <ellipse cx="0" cy="26" rx="7.6" ry="2.5" fill="none" stroke="#DCFCE7" strokeWidth="1.2" />
          </g>

          {/* Right casting arm + glowing green eldritch hand mandala */}
          <g transform="translate(84, 79) rotate(-54)">
            <rect x="-5.4" y="-2" width="10.8" height="24" rx="5.4" fill={armFillRight} stroke={strokeInk} strokeWidth="2.3" />
            <circle cx="0" cy="23.5" r="5" fill={handFill} stroke={strokeInk} strokeWidth="2" />
            <circle cx="0" cy="26" r="11.5" fill="url(#doomGlow)" />
            <ellipse cx="0" cy="26" rx="12" ry="4.4" fill="none" stroke="#4ADE80" strokeWidth="1.9" />
            <ellipse cx="0" cy="26" rx="7.6" ry="2.5" fill="none" stroke="#DCFCE7" strokeWidth="1.2" />
          </g>

          <DoomTorso strokeInk={strokeInk} sw={sw} />
          <DoomHead pose="fly_magic" phase={phase} strokeInk={strokeInk} sw={sw} />
        </g>
      </svg>
    );
  }

  // =========================================================================
  // 3D. SPIDER-MAN PENDULUM SWING (`swing` — full Spider-Man Suit + Mask flying UP on a silk web!)
  // =========================================================================
  if (pose === 'swing') {
    return (
      <svg viewBox="0 0 130 144" className={className} style={{ overflow: 'visible', filter: shadowFilter }}>
        {defsBlock}
        <g transform="translate(65, 72) rotate(-18) translate(-65, -72)">
          {isDoom && <DoomCapeBack phase={phase} strokeInk={strokeInk} sw={sw} flare={0.85} />}
          {/* Trailing athletic leg */}
          <g transform="translate(55, 102) rotate(32)">
            <rect x="-6.8" y="0" width="13.6" height="26" rx="6.5" fill={legFillL} stroke={strokeInk} strokeWidth="2.3" />
            <path d="M-7.5 21 C-8.5 27, -4.5 30, 4 30 C10 30, 12 27, 10 22 Z" fill={shoeFill} stroke={strokeInk} strokeWidth="2" />
            <line x1="-6" y1="28.3" x2="9.5" y2="28.3" stroke={soleColor} strokeWidth="2.2" strokeLinecap="round" />
          </g>
          {/* Balance trailing arm */}
          <g transform="translate(44, 80) rotate(58)">
            <rect x="-5.6" y="-2" width="11.2" height="22" rx="5.6" fill={armFillLeft} stroke={strokeInk} strokeWidth="2.3" />
            <circle cx="0" cy="21.5" r="4.9" fill={handFill} stroke={strokeInk} strokeWidth="2" />
          </g>
          {/* Torso */}
          {isDoom ? (
            <DoomTorso strokeInk={strokeInk} sw={sw} />
          ) : isSpidey ? (
            <SpideyTorso strokeInk={strokeInk} sw={sw} />
          ) : (
            <>
              <rect x="56.5" y="67" width="13" height="12" rx="4" fill="#BA7F55" stroke={strokeInk} strokeWidth="2.2" />
              <path
                d="M43.5 78 C46.5 72, 53.5 71, 63 71 C72.5 71, 79.5 72, 82.5 78 L84.8 103 C84.8 106.5, 81 108.5, 76 108.5 L50 108.5 C45 108.5, 41.2 106.5, 41.2 103 Z"
                fill="url(#avBlazer)"
                stroke={strokeInk}
                strokeWidth={sw}
              />
              <path d="M55 71 L71 71 L68 107.5 L58 107.5 Z" fill="#F8FAFC" stroke={strokeInk} strokeWidth="1.6" />
              <path d="M71 87 L77 83 L80 87 Z" fill="#10B981" stroke={strokeInk} strokeWidth="1.2" />
            </>
          )}
          {/* Tucked knee front leg (classic Spider-Man mid-swing silhouette!) */}
          <g transform="translate(74, 100) rotate(-36)">
            <rect x="-6.8" y="0" width="13.6" height="25" rx="6.5" fill={legFillR} stroke={strokeInk} strokeWidth="2.3" />
            <path d="M-7.5 20 C-8.5 26, -4.5 29, 4 29 C10 29, 12 26, 10 21 Z" fill={shoeFill} stroke={strokeInk} strokeWidth="2" />
            <line x1="-6" y1="27.3" x2="9.5" y2="27.3" stroke={soleColor} strokeWidth="2.2" strokeLinecap="round" />
          </g>
          {/* Head */}
          <g transform="translate(63, 46) rotate(12) translate(-63, -46)">
            {isDoom ? (
              <DoomHead pose="swing" phase={phase} strokeInk={strokeInk} sw={sw} />
            ) : isSpidey ? (
              <SpideyHead pose="swing" strokeInk={strokeInk} sw={sw} />
            ) : (
              <HeadCluster
                pose="happy"
                strokeInk={strokeInk}
                sw={sw}
                isBlinking={false}
                glintProgress={0.5}
                sunglassesDrop={0}
                sunglassesTilt={-2}
              />
            )}
          </g>
          {/* Reaching upper web-holding arm straight up! */}
          <g transform="translate(80, 77) rotate(-156)">
            <rect x="-5.4" y="-2" width="10.8" height="27" rx="5.4" fill={armFillRight} stroke={strokeInk} strokeWidth="2.3" />
            <rect x="-5.8" y="18" width="11.6" height="3.6" rx="1.2" fill={cuffStroke} stroke={strokeInk} strokeWidth="1.2" />
            <circle cx="0" cy="26.5" r="5" fill={handFill} stroke={strokeInk} strokeWidth="2" />
          </g>
        </g>
      </svg>
    );
  }

  // =========================================================================
  // 4. ALL STANDING / ACTION POSES — Golden Cuter Sweet-Spot Proportions!
  //    (Torso y=71..104 = 33px | Cute Legs y=102..138 = ~31px visible!)
  // =========================================================================
  const breathe = Math.sin(phase * 2.4) * 1.1;
  const walkSin = Math.sin(phase * (pose === 'sprint' ? 14 : 9));

  let bodyTilt = 0;
  let bodyY = breathe;
  let headTilt = Math.sin(phase * 1.4) * 1.6;
  let headY = breathe * 0.55;
  let sunglassesDrop = 0;
  let sunglassesTilt = 0;

  let leftArmRot = 8;
  let rightArmRot = -8;
  let leftLegRot = 0;
  let rightLegRot = 0;

  if (pose === 'walk') {
    bodyTilt = 3 * Math.sign(walkSin || 1);
    bodyY = -Math.abs(walkSin) * 3.8;
    headY = bodyY * 0.8;
    headTilt = -bodyTilt * 0.55;
    leftArmRot = walkSin * 30;
    rightArmRot = -walkSin * 30;
    leftLegRot = -walkSin * 28;
    rightLegRot = walkSin * 28;
  } else if (pose === 'sprint') {
    bodyTilt = 14;
    bodyY = -Math.abs(walkSin) * 5;
    headY = bodyY * 0.8;
    headTilt = -8;
    leftArmRot = walkSin * 46;
    rightArmRot = -walkSin * 46;
    leftLegRot = -walkSin * 38;
    rightLegRot = walkSin * 38;
  } else if (pose === 'web_shoot') {
    bodyTilt = 10;
    headTilt = -5;
    leftArmRot = 36;
    leftLegRot = -18;
    rightLegRot = 16;
  } else if (pose === 'pull') {
    const tug = Math.sin(phase * 8.5);
    bodyTilt = -18 + tug * 3.5;
    bodyY = 2 + tug * 1.2;
    headTilt = 10 - tug * 2;
    headY = 1.5;
    leftArmRot = -88 + tug * 5;
    rightArmRot = -92 + tug * 5;
    leftLegRot = 24;
    rightLegRot = -12;
  } else if (pose === 'push') {
    const heave = Math.sin(phase * 7.2);
    bodyTilt = 16 + heave * 2.5;
    bodyY = 1;
    headTilt = -8;
    leftArmRot = -92 + heave * 5;
    rightArmRot = -86 + heave * 5;
    leftLegRot = -22;
    rightLegRot = 16;
  } else if (pose === 'surf') {
    const sway = Math.sin(phase * 5);
    bodyTilt = -9 + sway * 5;
    bodyY = -2 + Math.abs(sway) * 2;
    headTilt = 7 - sway * 3;
    leftArmRot = 72 + sway * 8;
    rightArmRot = -72 - sway * 8;
    leftLegRot = 18;
    rightLegRot = -18;
  } else if (pose === 'wave') {
    headTilt = -4 + Math.sin(phase * 4) * 2.8;
    leftArmRot = 9;
    rightArmRot = -144 + Math.sin(phase * 10) * 18;
  } else if (pose === 'adjust_glasses') {
    headTilt = -3;
    leftArmRot = 8;
    sunglassesTilt = Math.sin(phase * 4) * -1.8;
  } else if (pose === 'point') {
    bodyTilt = 5;
    headTilt = -3;
    leftArmRot = 10;
    rightArmRot = -95 + Math.sin(phase * 3) * 5;
  } else if (pose === 'salute') {
    headTilt = -2;
    leftArmRot = 8;
  } else if (pose === 'juggle') {
    const j = Math.sin(phase * 8);
    bodyY = Math.abs(j) * -2.2;
    leftArmRot = 68 + j * 22;
    rightArmRot = -68 - j * 22;
  } else if (pose === 'surprised') {
    bodyY = -3;
    headTilt = 4;
    sunglassesDrop = 6.2;
    sunglassesTilt = 4;
    leftArmRot = 128;
    rightArmRot = -128;
    leftLegRot = 12;
    rightLegRot = -12;
  } else if (pose === 'happy') {
    const hop = Math.abs(Math.sin(phase * 9)) * 4.5;
    bodyY = -hop;
    headY = -hop;
    leftArmRot = 142;
    rightArmRot = -142;
    leftLegRot = 10;
    rightLegRot = -10;
  } else if (pose === 'jump') {
    bodyTilt = 6;
    bodyY = -5;
    leftArmRot = 120;
    rightArmRot = -135;
    leftLegRot = -24;
    rightLegRot = 18;
  } else if (pose === 'fall') {
    bodyTilt = -8;
    sunglassesDrop = 4.2;
    leftArmRot = 135;
    rightArmRot = -135;
    leftLegRot = -18;
    rightLegRot = 18;
  }

  return (
    <svg viewBox="0 0 130 144" className={className} style={{ overflow: 'visible', filter: shadowFilter }}>
      {defsBlock}

      {/* Floating juggling orbs arcing high & clear above head/shoulders over Skills! */}
      {pose === 'juggle' && (
        <g>
          <circle cx={63 + Math.sin(phase * 4.2) * 44} cy={38 - Math.abs(Math.cos(phase * 4.2)) * 42} r="5.2" fill="#3B82F6" stroke={strokeInk} strokeWidth="1.7" />
          <circle cx={63 + Math.sin(phase * 4.2 + 2.1) * 44} cy={38 - Math.abs(Math.cos(phase * 4.2 + 2.1)) * 42} r="5.2" fill="#10B981" stroke={strokeInk} strokeWidth="1.7" />
          <circle cx={63 + Math.sin(phase * 4.2 + 4.2) * 44} cy={38 - Math.abs(Math.cos(phase * 4.2 + 4.2)) * 42} r="5.2" fill="#8B5CF6" stroke={strokeInk} strokeWidth="1.7" />
        </g>
      )}

      {/* Motion speed lines during sprint */}
      {pose === 'sprint' && (
        <g stroke="#64748B" strokeWidth="2.3" strokeLinecap="round" opacity="0.55">
          <line x1="8" y1="62" x2="24" y2="62" />
          <line x1="4" y1="84" x2="21" y2="84" />
          <line x1="10" y1="104" x2="26" y2="104" />
        </g>
      )}

      {/* Heave effort lines + anime sweat drop during pull/push */}
      {(pose === 'pull' || pose === 'push') && (
        <g opacity="0.92">
          <path d="M22 36 L13 30 M19 46 L10 45 M104 36 L112 30" stroke="#F59E0B" strokeWidth="2.8" strokeLinecap="round" />
          <path
            d="M34 36 C34 36, 29 44, 34 46 C39 44, 34 36, 34 36 Z"
            fill="#60A5FA"
            stroke={strokeInk}
            strokeWidth="1.6"
          />
          <circle cx="33" cy="42.5" r="1.15" fill="#FFFFFF" />
        </g>
      )}

      {/* Cute sweet-spot chibi character rooted flush at y=139! */}
      <g transform={`translate(63, 139) rotate(${bodyTilt}) translate(-63, -139)`}>
        {isDoom && <DoomCapeBack phase={phase} strokeInk={strokeInk} sw={sw} flare={pose === 'jump' || pose === 'sprint' ? 0.6 : 0.15} />}
        {/* ====== CUTE MEDIUM-PROPORTIONAL LEGS (hip y=104 -> soles y=139 = ~35px!) ====== */}
        <g transform={`translate(0, ${bodyY * 0.35})`}>
          <g transform={`translate(55, 104) rotate(${leftLegRot})`}>
            <rect x="-7.4" y="0" width="14.8" height="27" rx="7" fill={legFillL} stroke={strokeInk} strokeWidth={sw} />
            <path d="M-8.5 22 C-9.5 29, -6 32, 4 32 C10.8 32, 13.5 28.8, 10.6 23 Z" fill={shoeFill} stroke={strokeInk} strokeWidth="2.3" />
            <path d="M-7.5 30.2 L10.2 30.2" stroke={soleColor} strokeWidth="2.5" strokeLinecap="round" />
          </g>
          <g transform={`translate(71, 104) rotate(${rightLegRot})`}>
            <rect x="-7.4" y="0" width="14.8" height="27" rx="7" fill={legFillR} stroke={strokeInk} strokeWidth={sw} />
            <path d="M-7.5 22 C-8.5 29, -5 32, 5 32 C11.8 32, 14.5 28.8, 11.6 23 Z" fill={shoeFill} stroke={strokeInk} strokeWidth="2.3" />
            <path d="M-6.5 30.2 L11.2 30.2" stroke={soleColor} strokeWidth="2.5" strokeLinecap="round" />
          </g>
        </g>

        {/* ====== BACK ARM ====== */}
        {pose !== 'pull' && pose !== 'push' && (
          <g transform={`translate(44, ${80 + bodyY}) rotate(${leftArmRot})`}>
            <rect x="-5.8" y="-2" width="11.4" height="23" rx="5.7" fill={armFillLeft} stroke={strokeInk} strokeWidth={sw} />
            <line x1="-4.8" y1="17" x2="4.6" y2="17" stroke={cuffStroke} strokeWidth="2.2" />
            <circle cx="-0.1" cy="22.8" r="5.2" fill={handFill} stroke={strokeInk} strokeWidth="2.1" />
          </g>
        )}

        {/* ====== TORSO (Doom, Blazer OR Full Spider-Man Suit!) ====== */}
        <g transform={`translate(0, ${bodyY})`}>
          {isDoom ? (
            <DoomTorso strokeInk={strokeInk} sw={sw} />
          ) : isSpidey ? (
            <SpideyTorso strokeInk={strokeInk} sw={sw} />
          ) : (
            <>
              <rect x="56.5" y="67" width="13" height="12" rx="4" fill="#BA7F55" stroke={strokeInk} strokeWidth={sw} />
              <path
                d="M43.5 78 C46.5 72, 53.5 71, 63 71 C72.5 71, 79.5 72, 82.5 78 L84.8 103 C84.8 106.5, 81 108.5, 76 108.5 L50 108.5 C45 108.5, 41.2 106.5, 41.2 103 Z"
                fill="url(#avBlazer)"
                stroke={strokeInk}
                strokeWidth={sw}
                strokeLinejoin="round"
              />
              <path d="M55 71 L71 71 L68 107.5 L58 107.5 Z" fill="#F8FAFC" stroke={strokeInk} strokeWidth="1.7" />
              <path d="M58 71 L63 80 L68 71" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1" />
              <path d="M58.5 73.5 Q63 79 67.5 73.5" fill="none" stroke="#CBD5E1" strokeWidth="1.9" strokeLinecap="round" />
              <circle cx="63" cy="90" r="1.4" fill="#94A3B8" />
              <circle cx="63" cy="99" r="1.4" fill="#94A3B8" />
              <path d="M50.5 72 L59 93 L55.5 107.5 L45.2 105 Z" fill="#1D2B40" stroke={strokeInk} strokeWidth="1.9" strokeLinejoin="round" />
              <path d="M75.5 72 L67 93 L70.5 107.5 L80.8 105 Z" fill="#1D2B40" stroke={strokeInk} strokeWidth="1.9" strokeLinejoin="round" />
              <path d="M71 87 L77 83 L80 87 Z" fill="#10B981" stroke={strokeInk} strokeWidth="1.2" />
            </>
          )}
        </g>

        {/* ====== HEAD (Doctor Doom Hood+Mask, Full Spider-Man Mask OR Gowreesh Face!) ====== */}
        <g transform={`translate(63, ${48 + headY}) rotate(${headTilt}) translate(-63, -48)`}>
          {isDoom ? (
            <DoomHead pose={pose} phase={phase} strokeInk={strokeInk} sw={sw} />
          ) : isSpidey ? (
            <SpideyHead pose={pose} strokeInk={strokeInk} sw={sw} />
          ) : (
            <HeadCluster
              pose={pose}
              strokeInk={strokeInk}
              sw={sw}
              isBlinking={isBlinking}
              glintProgress={glintProgress}
              sunglassesDrop={sunglassesDrop}
              sunglassesTilt={sunglassesTilt}
            />
          )}
        </g>

        {/* ====== FRONT-SIDE ARM FOR PULL / PUSH ====== */}
        {(pose === 'pull' || pose === 'push') && (
          <g transform={`translate(51, ${79 + bodyY}) rotate(${leftArmRot})`}>
            <rect x="-5.5" y="-2" width="11" height="23" rx="5.5" fill={armFillLeft} stroke={strokeInk} strokeWidth={sw} />
            <line x1="-4.5" y1="17" x2="4.5" y2="17" stroke={cuffStroke} strokeWidth="2.2" />
            <circle cx="0" cy="22.8" r="5.2" fill={handFill} stroke={strokeInk} strokeWidth="2.1" />
          </g>
        )}

        {/* ====== FRONT ARM (RIGHT) ====== */}
        {pose === 'web_shoot' ? (
          <g>
            <path d={`M82 ${80 + bodyY} L109 ${78 + bodyY}`} fill="none" stroke={strokeInk} strokeWidth="14" strokeLinecap="round" />
            <path d={`M82 ${80 + bodyY} L109 ${78 + bodyY}`} fill="none" stroke={armFillRight} strokeWidth="9.2" strokeLinecap="round" />
            <rect x="97" y={73 + bodyY} width="4" height="10" rx="1.4" fill={cuffStroke} stroke={strokeInk} strokeWidth="1.2" />
            <circle cx="111" cy={78 + bodyY} r="4.8" fill={handFill} stroke={strokeInk} strokeWidth="2" />
            <line x1="114" y1={75 + bodyY} x2="120" y2={72 + bodyY} stroke={handFill} strokeWidth="3.2" strokeLinecap="round" />
            <line x1="114" y1={81 + bodyY} x2="120" y2={84 + bodyY} stroke={handFill} strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="116" cy={78 + bodyY} r="4" fill="#FFFFFF" opacity="0.85" />
          </g>
        ) : pose === 'adjust_glasses' ? (
          <g>
            <path d={`M82 ${80 + bodyY} Q96 ${70 + bodyY} 68 ${46.5 + headY}`} fill="none" stroke={strokeInk} strokeWidth="14.5" strokeLinecap="round" />
            <path d={`M82 ${80 + bodyY} Q96 ${70 + bodyY} 68 ${46.5 + headY}`} fill="none" stroke={armFillRight} strokeWidth="9.8" strokeLinecap="round" />
            <rect x="71" y={49 + headY} width="9.5" height="4" rx="1.5" transform={`rotate(36 75 ${51 + headY})`} fill={cuffStroke} stroke={strokeInk} strokeWidth="1.2" />
            <circle cx="65" cy={45.5 + headY} r="4.9" fill={handFill} stroke={strokeInk} strokeWidth="2.1" />
            <path
              d={`M46 ${38 + headY} L48 ${43 + headY} L53 ${45 + headY} L48 ${47 + headY} L46 ${52 + headY} L44 ${47 + headY} L39 ${45 + headY} L44 ${43 + headY} Z`}
              fill="#FFFFFF"
              stroke="#F59E0B"
              strokeWidth="0.9"
            />
          </g>
        ) : pose === 'salute' ? (
          <g>
            <path d={`M82 ${80 + bodyY} Q99 ${66 + bodyY} 79 ${39.5 + headY}`} fill="none" stroke={strokeInk} strokeWidth="14" strokeLinecap="round" />
            <path d={`M82 ${80 + bodyY} Q99 ${66 + bodyY} 79 ${39.5 + headY}`} fill="none" stroke={armFillRight} strokeWidth="9.4" strokeLinecap="round" />
            <circle cx="77.5" cy={39 + headY} r="4.8" fill={handFill} stroke={strokeInk} strokeWidth="2.1" />
          </g>
        ) : (
          <g transform={`translate(82, ${80 + bodyY}) rotate(${rightArmRot})`}>
            <rect x="-5.4" y="-2" width="11.4" height="23" rx="5.7" fill={armFillRight} stroke={strokeInk} strokeWidth={sw} />
            <rect x="-5.8" y="14.5" width="12.2" height="3.8" rx="1.4" fill={cuffStroke} stroke={strokeInk} strokeWidth="1.3" />
            {!isSpidey && !isDoom && <circle cx="0.3" cy="16.4" r="1.4" fill="#1E293B" />}
            <circle cx="0.3" cy="22.8" r="5.2" fill={handFill} stroke={strokeInk} strokeWidth="2.1" />
          </g>
        )}
      </g>
    </svg>
  );
};
