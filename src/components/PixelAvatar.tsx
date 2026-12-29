import React, { useEffect, useRef, useState } from 'react';
import { AnimeAvatarSvg, AnimePose } from './avatar/AnimeAvatarSvg';
import { buildComicWebCable, buildComicWebSplat } from './avatar/spiderWeb';
import { buildDoomMandala, buildDoomPortal, DoomPortalGeometry } from './avatar/doomMagic';
import { sound } from '../utils/audio';

type SuitMode = 'default' | 'spiderman' | 'doom';

interface Platform {
  id: string;
  el: HTMLElement | null;
  left: number;
  right: number;
  top: number;
  bottom: number;
  width: number;
  height: number;
  isProject: boolean;
  isTicker: boolean;
  isBanner: boolean;
  projectIdx: number;
  projectTitle: string;
}

interface ArcTransition {
  active: boolean;
  mode: 'jump' | 'swing' | 'doom_fly' | 'doom_portal';
  fromX: number;
  fromY: number;
  targetEl: HTMLElement | null;
  targetRatio: number;
  targetIsBanner: boolean;
  targetIsPole: boolean;
  targetPoleY: number;
  duration: number;
  elapsed: number;
  arcHeight: number;
  webAnchorX: number;
  webAnchorY: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  kind: 'dust' | 'zzz' | 'heart' | 'spark' | 'bang' | 'silk' | 'doom';
  text?: string;
  size: number;
}

const SHORT_TITLES: Record<string, string> = {
  'Coca-Cola 3D Experience': 'Coca-Cola 3D',
  'RetinaScan': 'RetinaScan',
  'NeuroSense AI': 'NeuroSense AI',
  'Kalyan Jewellers': 'Kalyan Jewellers',
  'CrashVision AI': 'CrashVision AI',
};

const SECTION_BUBBLES: Record<string, string[]> = {
  intro: ['Hi! I’m Gowreesh', 'Scroll to explore!', 'Check out Resume PDF'],
  ticker: ['Surfing my tech stack!', 'Smooth ride!'],
  more: ['More from GitHub!', 'Try CARNAGE & Pen Fight!'],
  skills: ['Juggling my tech stack!', 'PyTorch + Next.js!', 'Docker to Vercel!'],
  experience: ['Sliding down!'],
  education: ['B.Tech AI & ML — KTU!', 'CGPA 7.0 & growing!'],
  certifications: ['6 verified badges!', 'Infosys Springboard!', 'AI & Python certified!'],
  contact: ['Drop me a message!', 'Open to roles!', 'Let’s build together!'],
};

export const PixelAvatar: React.FC = () => {
  const [visible, setVisible] = useState(true);
  const [isDark, setIsDark] = useState(false);
  const [suitUi, setSuitUi] = useState<SuitMode>('default');

  const [renderState, setRenderState] = useState<{
    pose: AnimePose;
    suit: SuitMode;
    phase: number;
    isBlinking: boolean;
    glintProgress: number;
  }>({
    pose: 'wave',
    suit: 'default',
    phase: 0,
    isBlinking: false,
    glintProgress: -1,
  });

  const actorRef = useRef<HTMLDivElement | null>(null);
  const shadowRef = useRef<HTMLDivElement | null>(null);
  const bubbleRef = useRef<HTMLDivElement | null>(null);
  const statusDotRef = useRef<HTMLSpanElement | null>(null);
  const statusTagRef = useRef<HTMLSpanElement | null>(null);
  const particlesLayerRef = useRef<HTMLDivElement | null>(null);
  const switchSuitRef = useRef<((target: SuitMode) => void) | null>(null);

  // Authentic Marvel-Comic Spider-Man Web SVG layers
  const webCoreShadowRef = useRef<SVGPathElement | null>(null);
  const webCoreRef = useRef<SVGPathElement | null>(null);
  const webTwistShadowRef = useRef<SVGPathElement | null>(null);
  const webTwistRef = useRef<SVGPathElement | null>(null);
  const webLacesShadowRef = useRef<SVGPathElement | null>(null);
  const webLacesRef = useRef<SVGPathElement | null>(null);
  const webSpokesShadowRef = useRef<SVGPathElement | null>(null);
  const webSpokesRef = useRef<SVGPathElement | null>(null);
  const webRingsShadowRef = useRef<SVGPathElement | null>(null);
  const webRingsRef = useRef<SVGPathElement | null>(null);
  const webDropsRef = useRef<SVGGElement | null>(null);
  const webKnotRef = useRef<SVGCircleElement | null>(null);

  // Doctor Doom Emerald Magic Portal & Flight Mandala SVG layers
  const portal1Ref = useRef<SVGGElement | null>(null);
  const portal2Ref = useRef<SVGGElement | null>(null);
  const mandalaRef = useRef<SVGGElement | null>(null);

  const themeRef = useRef<{ isDark: boolean; init: boolean; react: number }>({
    isDark: false,
    init: false,
    react: 0,
  });

  useEffect(() => {
    const check = () => {
      const dark = document.documentElement.classList.contains('dark');
      setIsDark(dark);
      if (themeRef.current.init && themeRef.current.isDark !== dark) {
        themeRef.current.react = dark ? 1 : -1;
      }
      themeRef.current.isDark = dark;
      themeRef.current.init = true;
    };
    check();
    const obs = new MutationObserver(check);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    const actor = actorRef.current;
    const shadow = shadowRef.current;
    const bubble = bubbleRef.current;
    const statusDot = statusDotRef.current;
    const statusTag = statusTagRef.current;
    const pLayer = particlesLayerRef.current;
    const wCoreSh = webCoreShadowRef.current;
    const wCore = webCoreRef.current;
    const wTwistSh = webTwistShadowRef.current;
    const wTwist = webTwistRef.current;
    const wLacesSh = webLacesShadowRef.current;
    const wLaces = webLacesRef.current;
    const wSpokesSh = webSpokesShadowRef.current;
    const wSpokes = webSpokesRef.current;
    const wRingsSh = webRingsShadowRef.current;
    const wRings = webRingsRef.current;
    const wDrops = webDropsRef.current;
    const wKnot = webKnotRef.current;
    const p1G = portal1Ref.current;
    const p2G = portal2Ref.current;
    const manG = mandalaRef.current;
    if (
      !actor || !shadow || !bubble || !pLayer ||
      !wCoreSh || !wCore || !wTwistSh || !wTwist ||
      !wLacesSh || !wLaces || !wSpokesSh || !wSpokes ||
      !wRingsSh || !wRings || !wDrops || !wKnot ||
      !p1G || !p2G || !manG
    ) return;

    const svgNS = 'http://www.w3.org/2000/svg';
    const setChildPath = (g: SVGGElement, name: string, d: string, attrs: Record<string, string>) => {
      let el = g.querySelector<SVGPathElement>(`[data-part="${name}"]`);
      if (!el) {
        el = document.createElementNS(svgNS, 'path');
        el.setAttribute('data-part', name);
        g.appendChild(el);
      }
      el.setAttribute('d', d);
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    };

    const hideDoomMagic = () => {
      p1G.setAttribute('opacity', '0');
      p2G.setAttribute('opacity', '0');
      manG.setAttribute('opacity', '0');
    };

    const drawPortalGroup = (g: SVGGElement, cx: number, cy: number, rx: number, ry: number, openScale: number) => {
      if (openScale <= 0.03) {
        g.setAttribute('opacity', '0');
        return;
      }
      const geom: DoomPortalGeometry = buildDoomPortal(cx, cy, rx, ry, s.animTime, openScale);
      g.setAttribute('opacity', `${Math.min(1, openScale * 1.4)}`);
      setChildPath(g, 'void', geom.ringCore, {
        fill: 'url(#doomPortalVoid)',
        stroke: 'none',
      });
      setChildPath(g, 'outer', geom.ringOuter, {
        fill: 'none',
        stroke: '#16A34A',
        'stroke-width': '7.2',
        'stroke-linejoin': 'round',
        opacity: '0.58',
      });
      setChildPath(g, 'mid', geom.ringMid, {
        fill: 'none',
        stroke: '#4ADE80',
        'stroke-width': '3.6',
        'stroke-linejoin': 'round',
        opacity: '0.96',
      });
      setChildPath(g, 'core', geom.ringCore, {
        fill: 'none',
        stroke: '#DCFCE7',
        'stroke-width': '1.6',
        opacity: '0.9',
      });
      setChildPath(g, 'glyph', geom.glyphRing, {
        fill: 'none',
        stroke: '#86EFAC',
        'stroke-width': '1.5',
        'stroke-linecap': 'round',
        opacity: '0.82',
      });
      // Tangential flying emerald Sling-Ring sparks!
      let sparkG = g.querySelector<SVGGElement>('[data-part="sparks"]');
      if (!sparkG) {
        sparkG = document.createElementNS(svgNS, 'g');
        sparkG.setAttribute('data-part', 'sparks');
        g.appendChild(sparkG);
      }
      while (sparkG.childElementCount > geom.sparks.length) sparkG.lastElementChild?.remove();
      geom.sparks.forEach((sp, idx) => {
        let ln = sparkG!.children[idx] as SVGLineElement | undefined;
        if (!ln) {
          ln = document.createElementNS(svgNS, 'line');
          ln.setAttribute('stroke-linecap', 'round');
          sparkG!.appendChild(ln);
        }
        ln.setAttribute('x1', sp.tx.toFixed(1));
        ln.setAttribute('y1', sp.ty.toFixed(1));
        ln.setAttribute('x2', sp.x.toFixed(1));
        ln.setAttribute('y2', sp.y.toFixed(1));
        ln.setAttribute('stroke', idx % 3 === 0 ? '#DCFCE7' : '#4ADE80');
        ln.setAttribute('stroke-width', sp.r.toFixed(1));
        ln.setAttribute('opacity', sp.alpha.toFixed(2));
      });
    };

    const drawMandalaGroup = (cx: number, cy: number, rx: number, ry: number, alpha: number) => {
      if (alpha <= 0.02) {
        manG.setAttribute('opacity', '0');
        return;
      }
      const m = buildDoomMandala(cx, cy, rx, ry, s.animTime * 2.8);
      manG.setAttribute('opacity', alpha.toFixed(2));
      setChildPath(manG, 'outer', m.outer, {
        fill: 'rgba(34,197,94,0.14)',
        stroke: '#22C55E',
        'stroke-width': '2.4',
      });
      setChildPath(manG, 'star', m.star, {
        fill: 'none',
        stroke: '#4ADE80',
        'stroke-width': '1.6',
      });
      setChildPath(manG, 'inner', m.inner, {
        fill: 'rgba(220,252,231,0.22)',
        stroke: '#DCFCE7',
        'stroke-width': '1.3',
      });
      setChildPath(manG, 'ticks', m.ticks, {
        fill: 'none',
        stroke: '#86EFAC',
        'stroke-width': '1.4',
        'stroke-linecap': 'round',
      });
    };

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const getSize = () => (window.innerWidth < 640 ? { w: 66, h: 73 } : { w: 84, h: 93 });
    const POLE_GRIP_RATIO = 0.5 - 46 / 130; // Exact horizontal alignment to poleX=46 in slide_pole & climb!

    const elIdMap = new WeakMap<HTMLElement, string>();
    let nextId = 1;
    const getPlatformId = (el: HTMLElement) => {
      let id = elIdMap.get(el);
      if (!id) {
        id = `isl_${nextId++}`;
        elIdMap.set(el, id);
      }
      return id;
    };

    const getProjectTargetTop = (idx: number) =>
      window.innerWidth < 1024 ? 148 + idx * 8 : 194 + idx * 14;

    const scanPlatforms = (): Platform[] => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const minTop = vw < 640 ? 84 : 104;
      const maxTop = vh - 22;
      const nodes = document.querySelectorAll<HTMLElement>(
        'main .island-surface, [data-avatar-island="true"]'
      );
      const list: Platform[] = [];

      nodes.forEach((el) => {
        if (el.closest('header, footer, [data-avatar-ignore="true"]')) return;
        const isTicker = el.hasAttribute('data-avatar-ticker');
        const isBanner = el.hasAttribute('data-avatar-banner');
        const rect = el.getBoundingClientRect();

        if (!isTicker && !isBanner && (rect.width < 160 || rect.height < 80)) return;
        if (isTicker && (rect.width < 200 || rect.height < 24)) return;
        if (rect.top < minTop || rect.top > maxTop) return;
        if (rect.right < 80 || rect.left > vw - 80) return;

        const inset = Math.min(44, Math.max(24, rect.width * 0.1));
        list.push({
          id: getPlatformId(el),
          el,
          left: Math.max(24, rect.left + inset),
          right: Math.min(vw - 24, rect.right - inset),
          top: rect.top,
          bottom: rect.bottom,
          width: rect.width,
          height: rect.height,
          isProject: el.hasAttribute('data-avatar-project'),
          isTicker,
          isBanner,
          projectIdx: el.hasAttribute('data-avatar-project-idx')
            ? Number(el.getAttribute('data-avatar-project-idx'))
            : -1,
          projectTitle: el.getAttribute('data-avatar-project-title') || '',
        });
      });

      return list;
    };

    const getProjectCards = () =>
      Array.from(document.querySelectorAll<HTMLElement>('[data-avatar-project="true"]'))
        .map((el) => ({
          el,
          r: el.getBoundingClientRect(),
          idx: Number(el.getAttribute('data-avatar-project-idx') ?? -1),
          title: el.getAttribute('data-avatar-project-title') || 'Project',
        }))
        .sort((a, b) => a.idx - b.idx);

    const getTimelineRail = (): { x: number; top: number; bottom: number } | null => {
      const rail = document.querySelector<HTMLElement>('[data-avatar-rail="true"]');
      if (!rail) return null;
      const r = rail.getBoundingClientRect();
      if (r.bottom < 140 || r.top > window.innerHeight - 100) return null;
      return {
        x: r.left + r.width / 2,
        top: Math.max(130, r.top),
        bottom: Math.min(window.innerHeight - 60, r.bottom),
      };
    };

    const getNearestExperienceLabel = (y: number): string => {
      const expCards = Array.from(document.querySelectorAll<HTMLElement>('#experience .island-surface'));
      let bestLabel = 'Internship';
      let bestDist = Infinity;
      for (const el of expCards) {
        const r = el.getBoundingClientRect();
        const d = Math.abs(r.top + r.height * 0.45 - y);
        if (d < bestDist) {
          bestDist = d;
          const comp = el.querySelector('div.font-semibold')?.textContent?.trim();
          const role = el.querySelector('h3')?.textContent?.trim();
          if (comp && comp.length <= 22) bestLabel = comp;
          else if (role) bestLabel = role;
        }
      }
      return bestLabel;
    };

    /**
     * Reads the ACTUAL card underneath his feet so he ALWAYS talks specifically about
     * the exact certificate, degree, skill group, internship, GitHub repo, or contact island!
     */
    const getIslandBubble = (el: HTMLElement | null, section: string): string => {
      if (el) {
        const heading = el.querySelector('h3, h2')?.textContent?.trim();
        if (el.closest('#certifications') && heading) {
          const issuer = el.querySelector('span.font-medium, p')?.textContent?.trim();
          return issuer && issuer.length <= 20 ? `${heading} (${issuer})` : `Certificate: ${heading}!`;
        }
        if (el.closest('#education') && heading) {
          const short = heading.length > 26 ? `${heading.slice(0, 24)}…` : heading;
          return `Education: ${short}`;
        }
        if (el.closest('#skills') && heading) {
          return `Skills: ${heading}!`;
        }
        if (el.closest('#experience') && heading) {
          const comp = el.querySelector('div.font-semibold')?.textContent?.trim();
          return comp && comp.length <= 20 ? `${heading.replace(' Intern', '')} @ ${comp}` : heading;
        }
        if (el.closest('#projects') && heading && !el.hasAttribute('data-avatar-project')) {
          return heading.length > 24 ? `${heading.slice(0, 22)}…` : `GitHub: ${heading}!`;
        }
        if (el.closest('#contact')) {
          return el.textContent?.includes('Send a Message')
            ? 'Send me a message here!'
            : 'Email & socials right here!';
        }
        if (el.closest('#intro')) {
          return Math.random() < 0.5 ? 'Hi! I’m Gowreesh!' : 'B.Tech AI & ML @ Vidya';
        }
      }
      const list = SECTION_BUBBLES[section];
      if (list?.length) return list[Math.floor(Math.random() * list.length)];
      return 'Scroll to explore!';
    };

    const getActiveSection = (): string => {
      const projCards = getProjectCards();
      if (projCards.length > 0) {
        const first = projCards[0];
        const last = projCards[projCards.length - 1];
        const lastTarget = getProjectTargetTop(last.idx);
        if (first.r.top < window.innerHeight * 0.92 && last.r.top > lastTarget - 140 && last.r.bottom > 220) {
          return 'projects';
        }
      }
      const mid = window.innerHeight * 0.46;
      const order = ['contact', 'certifications', 'education', 'experience', 'skills', 'projects', 'intro'];
      for (const id of order) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= mid && r.bottom >= 90) {
          if (id === 'projects') return 'more';
          return id;
        }
      }
      return 'intro';
    };

    let { w: sw, h: sh } = getSize();
    const initialPlatforms = scanPlatforms();
    const startPlat =
      initialPlatforms.find((p) => p.el?.closest('#intro') && p.left > window.innerWidth * 0.4) ||
      initialPlatforms[0];

    const s = {
      x: startPlat
        ? startPlat.left + (startPlat.right - startPlat.left) * (window.innerWidth < 640 ? 0.84 : 0.52)
        : window.innerWidth * 0.72,
      y: startPlat ? startPlat.top : 180,
      facing: 1 as 1 | -1,
      scaleX: 1,
      scaleY: 1,
      pose: 'wave' as AnimePose,
      suit: 'default' as SuitMode,
      doomUpCount: 0,
      portalScale: 1,
      reachedBottom: false,
      stateTimer: 2.3,
      animTime: 0,
      climbPhase: 0,
      slidePhase: 0,
      blinkTimer: 2.6,
      isBlinking: false,
      glintProgress: -1,
      glintCooldown: 4.0,
      platformId: startPlat?.id || '',
      platformEl: startPlat?.el || null,
      targetX: 0,
      grounded: true,
      lastScrollY: window.scrollY,
      lastScrollDir: 1,
      scrollActiveTimer: 0,
      idleScrollTime: 0,
      lastSection: getActiveSection(),
      sectionCooldown: 0,
      bubbleText: 'Hi! I’m Gowreesh',
      bubbleTimer: 2.8,
      lastSpokenCardId: '',
      zzzTimer: 0,
      dustTimer: 0,
      silkTimer: 0,
      mouseX: window.innerWidth / 2,
      // Unified ZERO-teleport moving-target arc transition (pure jump OR upward Spider-Man swing!)
      arc: {
        active: false,
        mode: 'jump',
        fromX: 0,
        fromY: 0,
        targetEl: null,
        targetRatio: 0.5,
        targetIsBanner: false,
        targetIsPole: false,
        targetPoleY: 260,
        duration: 0.5,
        elapsed: 0,
        arcHeight: 80,
        webAnchorX: 0,
        webAnchorY: 0,
      } as ArcTransition,
      // Pull-web state strictly for hoisting banners in Projects & Live Interfaces!
      pullWebActive: false,
      pullTargetEl: null as HTMLElement | null,
      pullTargetIdx: -1,
      pullShootProgress: 0,
      celebratedAllFive: false,
      onPole: false,
      lastExpLabel: '',
      clickCycle: 0,
      lastPushTime: 0,
      lastReportedPose: 'wave' as AnimePose,
      lastReportedSuit: 'default' as SuitMode,
      lastReportedBlink: false,
      lastReportedPhase: 0,
    };

    const particles: Particle[] = [];
    const spawnParticle = (p: Omit<Particle, 'life'>) => {
      if (particles.length > 36) particles.shift();
      particles.push({ ...p, life: 0 });
    };

    const showBubble = (text: string, duration = 2.0) => {
      s.bubbleText = text;
      s.bubbleTimer = duration;
    };

    const setPose = (next: AnimePose, duration: number) => {
      s.pose = next;
      s.stateTimer = duration;
      if (next === 'adjust_glasses') s.glintProgress = 0;
    };

    const applySuit = (target: SuitMode) => {
      if (s.suit === target) return;
      s.suit = target;
      s.pullTargetIdx = -1;
      s.pullWebActive = false;
      s.pullTargetEl = null;
      s.portalScale = 1;
      setSuitUi(target);

      if (target === 'doom') {
        showBubble('DOOM rises! ◈', 2.4);
        for (let i = 0; i < 8; i++) {
          spawnParticle({
            x: s.x + (Math.random() - 0.5) * 48,
            y: s.y - sh * (0.2 + Math.random() * 0.7),
            vx: (Math.random() - 0.5) * 95,
            vy: -38 - Math.random() * 58,
            maxLife: 0.75,
            kind: 'doom',
            text: i % 2 === 0 ? '◈' : '✦',
            size: i % 2 === 0 ? 15 : 13,
          });
        }
      } else if (target === 'spiderman') {
        showBubble('Suit up! 🕷', 2.2);
        for (let i = 0; i < 6; i++) {
          spawnParticle({
            x: s.x + (Math.random() - 0.5) * 44,
            y: s.y - sh * (0.3 + Math.random() * 0.6),
            vx: (Math.random() - 0.5) * 90,
            vy: -30 - Math.random() * 55,
            maxLife: 0.65,
            kind: 'silk',
            text: i % 2 === 0 ? '✦' : 'THWIP!',
            size: i % 2 === 0 ? 14 : 10,
          });
        }
      } else if (target === 'default') {
        s.reachedBottom = false;
        showBubble('Back to business! 😎', 2.1);
        for (let i = 0; i < 5; i++) {
          spawnParticle({
            x: s.x + (Math.random() - 0.5) * 40,
            y: s.y - sh * 0.65,
            vx: (Math.random() - 0.5) * 75,
            vy: -32 - Math.random() * 40,
            maxLife: 0.7,
            kind: 'spark',
            text: '✦',
            size: 13,
          });
        }
      }
    };
    switchSuitRef.current = applySuit;

    const pickUpwardMode = (isGoingUp: boolean): 'jump' | 'swing' | 'doom_fly' | 'doom_portal' => {
      if (!isGoingUp) return 'jump';
      if (s.suit === 'doom') {
        // Most upward hops use green magic flight (75%); every 4th strictly upward hop opens a green portal (25%)!
        const usePortal = s.doomUpCount % 4 === 3;
        s.doomUpCount += 1;
        return usePortal ? 'doom_portal' : 'doom_fly';
      }
      return 'swing';
    };

    /**
     * Launch a smooth, ZERO-teleport arc transition directly onto a live target element!
     * - mode = 'jump': clean parabolic island-to-island jump (NO WEB!)
     * - mode = 'swing': Spider-Man web pendulum swing UP when scrolling UP from below!
     * - mode = 'doom_fly': Doctor Doom green eldritch flight upward with glowing rune mandalas!
     * - mode = 'doom_portal': Doctor Doom green Doctor Strange-style dual portal rift strictly UPWARD!
     */
    const startArcToElement = (
      el: HTMLElement | null,
      mode: 'jump' | 'swing' | 'doom_fly' | 'doom_portal',
      ratio: number,
      opts?: { isBanner?: boolean; isPole?: boolean; poleY?: number }
    ) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const destY = opts?.isPole
        ? opts.poleY ?? 260
        : opts?.isBanner
        ? Math.max(138, r.bottom)
        : r.top;
      const destX = opts?.isPole
        ? r.left + r.width / 2 + sw * POLE_GRIP_RATIO
        : r.left + Math.max(28, r.width * ratio);
      const dist = Math.hypot(destX - s.x, destY - s.y);

      // Strict upward-only guard: NEVER fire a portal downwards or sideways!
      let safeMode = mode;
      if (safeMode === 'doom_portal' && destY >= s.y - 50) {
        safeMode = destY < s.y - 20 ? 'doom_fly' : 'jump';
      } else if (safeMode === 'doom_fly' && destY >= s.y - 12) {
        safeMode = 'jump';
      }

      s.grounded = false;
      s.onPole = false;
      s.pullWebActive = false;
      s.pullTargetEl = null;
      s.facing = destX >= s.x - 4 ? 1 : -1;

      s.arc = {
        active: true,
        mode: safeMode,
        fromX: s.x,
        fromY: s.y,
        targetEl: el,
        targetRatio: ratio,
        targetIsBanner: Boolean(opts?.isBanner),
        targetIsPole: Boolean(opts?.isPole),
        targetPoleY: opts?.poleY ?? 260,
        duration:
          safeMode === 'doom_portal'
            ? 0.72
            : safeMode === 'doom_fly'
            ? Math.max(0.42, Math.min(0.75, dist / 580))
            : Math.max(0.32, Math.min(0.68, dist / 640)),
        elapsed: 0,
        arcHeight:
          safeMode === 'doom_portal'
            ? 0
            : safeMode === 'doom_fly'
            ? Math.max(20, Math.min(54, dist * 0.14))
            : safeMode === 'swing'
            ? Math.max(46, Math.min(110, dist * 0.25)) // pendulum dip downward then swoop UP!
            : Math.max(58, Math.min(125, dist * 0.3 + 24)), // high parabolic leap!
        webAnchorX: destX,
        webAnchorY: destY,
      };
      s.scaleX = 0.9;
      s.scaleY = 1.1;
      if (safeMode === 'doom_portal') {
        setPose('happy', s.arc.duration + 0.1);
        showBubble('Portal! ◈', 1.3);
      } else if (safeMode === 'doom_fly') {
        setPose('fly_magic', s.arc.duration + 0.18);
        showBubble('DOOM ascends! ✦', 1.4);
      } else if (safeMode === 'swing') {
        setPose('swing', s.arc.duration + 0.15);
        showBubble('THWIP! 🕸', 1.2);
      } else {
        setPose('jump', s.arc.duration + 0.15);
        for (let i = 0; i < 3; i++) {
          spawnParticle({
            x: s.x + (Math.random() - 0.5) * 18,
            y: s.y - 2,
            vx: (Math.random() - 0.5) * 50,
            vy: -16 - Math.random() * 20,
            maxLife: 0.35,
            kind: 'dust',
            size: 4,
          });
        }
      }
    };

    const pickCalmAction = (platforms: Platform[]) => {
      const activeSection = getActiveSection();
      if (reducedMotion) {
        setPose(Math.random() < 0.25 ? 'adjust_glasses' : 'idle', 3.5);
        return;
      }

      const current = platforms.find((p) => p.id === s.platformId);
      if (!current || current.isTicker || current.isBanner) {
        if (current?.isTicker) {
          setPose('surf', 3.0);
          return;
        }
        const realCard = platforms.find((p) => !p.isTicker && !p.isBanner);
        if (realCard?.el) {
          startArcToElement(realCard.el, 'jump', 0.3 + Math.random() * 0.4);
          return;
        }
      }

      const roll = Math.random();
      if (s.idleScrollTime > 9 && roll < 0.48) {
        setPose('sleep', 7.5 + Math.random() * 4.5);
        showBubble(s.suit === 'doom' ? 'DOOM rests... briefly.' : 'Zzz...', 1.9);
        return;
      }
      if (activeSection === 'skills' && roll < 0.45) {
        setPose('juggle', 3.0);
        return;
      }
      if (activeSection === 'education' && roll < 0.42) {
        setPose('salute', 2.4);
        return;
      }
      if (activeSection === 'certifications' && roll < 0.42) {
        setPose('happy', 1.9);
        return;
      }
      if (activeSection === 'contact' && roll < 0.4) {
        setPose('wave', 2.3);
        return;
      }
      if (roll < 0.28) {
        setPose('sit', 4.4 + Math.random() * 2.2);
        if (Math.random() < 0.65) {
          showBubble(s.suit === 'doom' ? 'Emperor DOOM reigns! 👑' : 'King mode 👑', 2.2);
        }
        return;
      }
      if (roll < 0.44) {
        setPose('adjust_glasses', 1.9);
        return;
      }
      if (current && current.right - current.left > 110 && roll < 0.74) {
        s.targetX = current.left + (current.right - current.left) * (0.14 + Math.random() * 0.72);
        s.facing = s.targetX >= s.x ? 1 : -1;
        setPose('walk', 3.0 + Math.random() * 1.8);
        return;
      }
      if (roll < 0.88) {
        setPose('point', 2.1);
        showBubble(getIslandBubble(current?.el || null, activeSection), 2.1);
        return;
      }
      // Rare calm parabolic JUMP (no web!) to a nearby visible card!
      const others = platforms.filter((p) => p.id !== s.platformId && !p.isBanner && !p.isTicker && p.el);
      if (others.length > 0 && roll < 0.94) {
        const closest = [...others].sort(
          (a, b) => Math.hypot((a.left + a.right) / 2 - s.x, a.top - s.y) - Math.hypot((b.left + b.right) / 2 - s.x, b.top - s.y)
        )[0];
        startArcToElement(closest.el, 'jump', 0.25 + Math.random() * 0.5);
        return;
      }
      setPose('wave', 2.0);
      showBubble(getIslandBubble(current?.el || null, activeSection), 2.0);
    };

    /**
     * Calm, rock-solid Spider-Man Web HOIST for ALL 5 flagship banners (1/5 -> 5/5)!
     * Jumps ONCE onto the right edge of the Projects section, then stays planted calmly!
     */
    const runProjectsWebHoist = (dy: number): boolean => {
      const cards = getProjectCards();
      if (cards.length === 0) return false;

      const banner = document.querySelector<HTMLElement>('[data-avatar-banner="true"]');
      const rising = cards.find((c) => {
        const targetTop = getProjectTargetTop(c.idx);
        return c.r.top > targetTop + 8 && c.r.top < window.innerHeight + 180;
      });
      const lastCard = cards[cards.length - 1];
      const lastTarget = getProjectTargetTop(lastCard.idx);
      const allStacked = lastCard.r.top <= lastTarget + 8 && lastCard.r.bottom > 220;

      if (rising) {
        s.celebratedAllFive = false;

        const prevPinned = cards.find((c) => c.idx === rising.idx - 1);
        const anchorEl =
          prevPinned && prevPinned.r.top >= 110 && prevPinned.r.top < rising.r.top - 10
            ? prevPinned.el
            : banner;
        if (!anchorEl) return false;
        const anchorIsBanner = anchorEl === banner;
        const anchorRect = anchorEl.getBoundingClientRect();
        const targetY = anchorIsBanner ? Math.max(138, anchorRect.bottom) : anchorRect.top;
        const targetX = Math.min(window.innerWidth - 64, Math.max(anchorRect.left + 140, anchorRect.right - 96));

        // Already standing cleanly on the RIGHT edge of any project card OR the sticky banner?
        // STAY PUT — DO NOT KEEP JUMPING on every scroll tick or card swap!
        const alreadyInDeck =
          Boolean(s.platformEl) &&
          (s.platformEl!.hasAttribute('data-avatar-project') || s.platformEl!.hasAttribute('data-avatar-banner')) &&
          s.x >= anchorRect.right - Math.min(190, anchorRect.width * 0.45);

        if (!alreadyInDeck) {
          if (s.arc.active) return true;
          const goUp = targetY < s.y - 70 && dy < 0;
          const ratio = Math.max(0.15, Math.min(0.92, (targetX - anchorRect.left) / Math.max(1, anchorRect.width)));
          // Land far right (safe from "Projects & Live Interfaces" heading text!)
          startArcToElement(
            anchorEl,
            goUp || s.suit === 'spiderman' || s.suit === 'doom'
              ? pickUpwardMode(true)
              : 'jump',
            ratio,
            {
              isBanner: anchorIsBanner,
            }
          );
          return true;
        }
        if (s.arc.active) return true;

        // Perched cleanly! Fire Marvel Spider-Man web onto rising card!
        s.grounded = true;
        s.onPole = false;
        s.pullWebActive = true;
        s.pullTargetEl = rising.el;
        s.facing = -1;

        const shortName = SHORT_TITLES[rising.title] || rising.title;
        if (s.pullTargetIdx !== rising.idx) {
          s.pullTargetIdx = rising.idx;
          s.pullShootProgress = 0;
          setPose('web_shoot', 0.28);
          showBubble(
            `${dy >= 0 ? (rising.idx === 4 ? 'Final THWIP! ' : 'THWIP! ') : 'Pulling back '}${shortName} (${rising.idx + 1}/5)`,
            2.1
          );
          spawnParticle({
            x: s.x - sw * 0.44,
            y: s.y - sh * 0.48,
            vx: -36,
            vy: -24,
            maxLife: 0.46,
            kind: 'silk',
            text: 'THWIP!',
            size: 11,
          });
        } else if (s.pose !== 'web_shoot') {
          const desired: AnimePose = dy >= 0 ? 'pull' : 'push';
          if (s.pose !== desired) setPose(desired, 0.9);
          else s.stateTimer = 0.85;
          if (s.bubbleTimer < 0.2) {
            showBubble(`${dy >= 0 ? 'Pulling!' : 'Easing!'} (${rising.idx + 1}/5)`, 1.2);
          }
        }
        return true;
      }

      if (allStacked && !s.celebratedAllFive) {
        s.celebratedAllFive = true;
        s.pullTargetIdx = -1;
        s.pullTargetEl = null;
        s.pullWebActive = false;
        setPose('happy', 1.8);
        showBubble('All 5 stacked! ✦', 2.2);
        for (let i = 0; i < 5; i++) {
          spawnParticle({
            x: s.x + (Math.random() - 0.5) * 44,
            y: s.y - sh * 0.72,
            vx: (Math.random() - 0.5) * 70,
            vy: -48 - Math.random() * 35,
            maxLife: 0.9,
            kind: 'spark',
            text: '✦',
            size: 13 + Math.random() * 4,
          });
        }
        return true;
      }

      return false;
    };

    const handleActorClick = (e: MouseEvent) => {
      e.stopPropagation();
      sound.playClick();
      s.idleScrollTime = 0;
      const step = s.clickCycle++ % 3;
      if (s.suit === 'doom') {
        if (step === 0) {
          showBubble('Bow before DOOM! ◈', 1.9);
          setPose('fly_magic', 1.4);
        } else if (step === 1) {
          showBubble('Latveria approves ✦', 1.9);
          setPose('wave', 1.5);
        } else {
          showBubble('Throne is DOOM’s 👑', 2.1);
          setPose('sit', 3.6);
        }
      } else if (step === 0) {
        showBubble('Hey there! 👋', 1.8);
        setPose('wave', 1.5);
      } else if (step === 1) {
        showBubble('Sharp shades 😎', 1.8);
        setPose('adjust_glasses', 1.7);
      } else {
        showBubble('King mode 👑', 2.0);
        setPose('sit', 3.6);
      }
      for (let i = 0; i < 3; i++) {
        spawnParticle({
          x: s.x + (Math.random() - 0.5) * 28,
          y: s.y - sh + 10,
          vx: (Math.random() - 0.5) * 50,
          vy: -54 - Math.random() * 34,
          maxLife: 0.9,
          kind: 'heart',
          text: i === 0 ? '♥' : '✦',
          size: 13 + Math.random() * 4,
        });
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      s.mouseX = e.clientX;
    };

    const handleScroll = () => {
      const curr = window.scrollY;
      const dy = curr - s.lastScrollY;
      s.lastScrollY = curr;
      if (Math.abs(dy) < 0.5) return;

      // ====== SPIDER-MAN (DEFAULT) & DOCTOR DOOM TRANSFORMATION ======
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const bottomBuffer = window.innerWidth < 640 ? 380 : 260;
      if (maxScroll > 260 && curr >= maxScroll - bottomBuffer) {
        s.reachedBottom = true;
      }
      // Reached bottom & scrolling UP -> SUIT UP as Spider-Man (default; keeps Doom if user switched!)
      if (s.reachedBottom && dy < -2 && s.suit === 'default') {
        applySuit('spiderman');
      }
      // Back at the top Hero section -> change back to signature blazer & sunglasses!
      if (curr < 160 && (s.suit === 'spiderman' || s.suit === 'doom')) {
        applySuit('default');
        s.reachedBottom = false;
      }

      s.lastScrollDir = dy > 0 ? 1 : -1;
      s.scrollActiveTimer = 0.58;
      s.idleScrollTime = 0;
      s.climbPhase = curr * 0.085;
      s.slidePhase += Math.abs(dy) * 0.04;

      if (reducedMotion) return;

      // Smooth zero-glitch wake from bed/throne
      if (s.pose === 'sleep' || s.pose === 'sit') {
        s.pose = 'idle';
        s.stateTimer = 0.5;
        s.scaleX = 1;
        s.scaleY = 1;
      }

      const activeSection = getActiveSection();

      // 1. PROJECTS: Hoist rising banners when scrolling DOWN (or normal mode).
      //    When suited up as Spider-Man OR Doctor Doom scrolling UP from the bottom ->
      //    DO NOT cling to receding cards; release immediately and ascend straight back to Hero!
      if (
        activeSection === 'projects' &&
        !((s.suit === 'spiderman' || s.suit === 'doom') && dy < 0) &&
        !(s.suit === 'doom') &&
        runProjectsWebHoist(dy)
      ) {
        return;
      }
      s.pullTargetIdx = -1;
      s.pullWebActive = false;
      s.pullTargetEl = null;

      const platforms = scanPlatforms();

      // 2. INTERNSHIP TIMELINE: Firefighter SLIDE DOWN / Slim CLIMB UP strictly ON the rendered vertical rail!
      if (activeSection === 'experience') {
        const railEl = document.querySelector<HTMLElement>('[data-avatar-rail="true"]');
        const rail = getTimelineRail();
        if (rail && railEl && rail.top <= window.innerHeight * 0.56 && rail.bottom >= rail.top + sh + 16) {
          const minPoleY = rail.top + sh * 0.88;
          const maxPoleY = rail.bottom - 16;
          const desiredY = Math.max(minPoleY, Math.min(maxPoleY, window.innerHeight * 0.52));
          if (!s.onPole && !s.arc.active) {
            startArcToElement(railEl, pickUpwardMode(dy < 0 && desiredY < s.y - 60), 0.5, {
              isPole: true,
              poleY: desiredY,
            });
            return;
          }
          if (s.onPole) {
            s.x = rail.x + sw * POLE_GRIP_RATIO;
            s.y = Math.max(minPoleY, Math.min(maxPoleY, s.y + (desiredY - s.y) * 0.3));
            s.facing = 1;
            const nextPose: AnimePose = dy > 0 ? 'slide_pole' : 'climb';
            if (s.pose !== nextPose) setPose(nextPose, 1.1);
            else s.stateTimer = 0.9;
            const lbl = getNearestExperienceLabel(s.y);
            if (lbl !== s.lastExpLabel) {
              s.lastExpLabel = lbl;
              showBubble(lbl, 1.7);
            }
            return;
          }
        }
      }

      // Leaving Internship pole -> smoothly JUMP (or swing UP) onto nearest real card!
      if (s.onPole) {
        s.onPole = false;
        const near = platforms.find((p) => !p.isTicker && !p.isBanner && p.el);
        if (near?.el) {
          startArcToElement(near.el, pickUpwardMode(dy < 0 && near.top < s.y - 70), 0.25);
          return;
        }
      }

      // If mid-arc already, let it finish cleanly without snapping or double-starting!
      if (s.arc.active) return;

      // 3. When scrolling UP in Spider-Man mode (or from below a higher island) -> SWING UP with web!
      if (dy < -10) {
        const currPlat = platforms.find((p) => p.id === s.platformId);
        const upperCard = platforms
          .filter((p) => !p.isBanner && !p.isTicker && p.el && p.id !== s.platformId && p.top < s.y - 75)
          .sort((a, b) => b.top - a.top)[0];
        if (
          upperCard?.el &&
          (s.suit === 'spiderman' ||
            s.suit === 'doom' ||
            !currPlat ||
            currPlat.top > window.innerHeight * 0.65 ||
            s.y > window.innerHeight * 0.72)
        ) {
          startArcToElement(upperCard.el, pickUpwardMode(true), 0.35 + Math.random() * 0.3);
          return;
        }
      }

      // 4. Section signature actions (zero webs!)
      if (activeSection === 'skills') {
        if (s.pose !== 'juggle') {
          setPose('juggle', 1.5);
          const lines = SECTION_BUBBLES.skills;
          showBubble(lines[Math.floor(Math.random() * lines.length)], 1.9);
        } else {
          s.stateTimer = 1.0;
        }
        return;
      }
      if (activeSection === 'education') {
        if (s.pose !== 'salute' && s.pose !== 'adjust_glasses') {
          setPose(Math.random() < 0.65 ? 'salute' : 'adjust_glasses', 1.3);
          const lines = SECTION_BUBBLES.education;
          showBubble(lines[Math.floor(Math.random() * lines.length)], 1.9);
        }
        return;
      }
      if (activeSection === 'certifications') {
        if (s.pose !== 'happy') {
          setPose('happy', 1.2);
          const lines = SECTION_BUBBLES.certifications;
          showBubble(lines[Math.floor(Math.random() * lines.length)], 1.9);
        }
        return;
      }
      const currPlat = platforms.find((p) => p.id === s.platformId);
      if (currPlat?.isTicker) {
        s.facing = dy > 0 ? 1 : -1;
        setPose('surf', 1.2);
        return;
      }
      if (activeSection === 'contact') {
        if (s.pose !== 'wave' && s.pose !== 'point') {
          setPose(Math.random() < 0.65 ? 'wave' : 'point', 1.4);
          const lines = SECTION_BUBBLES.contact;
          showBubble(lines[Math.floor(Math.random() * lines.length)], 2.0);
        }
        return;
      }

      // Pure parabolic jump down when scrolling down past current island!
      if (dy > 16 && currPlat && currPlat.top < 145) {
        const lowerCard = platforms
          .filter((p) => !p.isBanner && !p.isTicker && p.el && p.id !== s.platformId && p.top > currPlat.top + 80)
          .sort((a, b) => a.top - b.top)[0];
        if (lowerCard?.el) {
          startArcToElement(lowerCard.el, 'jump', 0.25 + Math.random() * 0.5);
          return;
        }
      }

      if (currPlat && !currPlat.isBanner && currPlat.right - currPlat.left > 100 && s.grounded) {
        s.targetX = dy > 0 ? Math.min(currPlat.right, s.x + 110) : Math.max(currPlat.left, s.x - 110);
        s.facing = s.targetX >= s.x ? 1 : -1;
        setPose(Math.abs(dy) > 28 ? 'sprint' : 'walk', 0.9);
      }
    };

    const handleResize = () => {
      const dims = getSize();
      sw = dims.w;
      sh = dims.h;
    };

    actor.addEventListener('click', handleActorClick);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    // Hide all comic web SVG layers cleanly
    const hideWeb = () => {
      wCoreSh.setAttribute('opacity', '0');
      wCore.setAttribute('opacity', '0');
      wTwistSh.setAttribute('opacity', '0');
      wTwist.setAttribute('opacity', '0');
      wLacesSh.setAttribute('opacity', '0');
      wLaces.setAttribute('opacity', '0');
      wSpokesSh.setAttribute('opacity', '0');
      wSpokes.setAttribute('opacity', '0');
      wRingsSh.setAttribute('opacity', '0');
      wRings.setAttribute('opacity', '0');
      wKnot.setAttribute('opacity', '0');
      while (wDrops.firstChild) wDrops.removeChild(wDrops.firstChild);
    };

    // Draw authentic Marvel-Comic Spider-Man Web + optional impact orb-web splat!
    const drawComicWeb = (
      fromX: number,
      fromY: number,
      toX: number,
      toY: number,
      sag: number,
      progress: number,
      showSplat: boolean,
      splatScale: number,
      vibrateAmp: number
    ) => {
      const cable = buildComicWebCable(fromX, fromY, toX, toY, sag, s.animTime, vibrateAmp, progress);
      if (!cable.main) {
        hideWeb();
        return;
      }
      wCoreSh.setAttribute('d', cable.main);
      wCoreSh.setAttribute('opacity', '0.78');
      wCore.setAttribute('d', cable.main);
      wCore.setAttribute('opacity', '1');

      wTwistSh.setAttribute('d', cable.twist);
      wTwistSh.setAttribute('opacity', '0.52');
      wTwist.setAttribute('d', cable.twist);
      wTwist.setAttribute('opacity', '0.96');

      wLacesSh.setAttribute('d', cable.laces);
      wLacesSh.setAttribute('opacity', '0.48');
      wLaces.setAttribute('d', cable.laces);
      wLaces.setAttribute('opacity', '0.95');

      if (showSplat && progress >= 0.9) {
        const splat = buildComicWebSplat(toX, toY, splatScale, 0.72);
        wSpokesSh.setAttribute('d', splat.spokes);
        wSpokesSh.setAttribute('opacity', '0.72');
        wSpokes.setAttribute('d', splat.spokes);
        wSpokes.setAttribute('opacity', '1');

        wRingsSh.setAttribute('d', splat.rings);
        wRingsSh.setAttribute('opacity', '0.6');
        wRings.setAttribute('d', splat.rings);
        wRings.setAttribute('opacity', '0.96');

        wKnot.setAttribute('cx', splat.knotX.toFixed(1));
        wKnot.setAttribute('cy', splat.knotY.toFixed(1));
        wKnot.setAttribute('opacity', '1');

        while (wDrops.childElementCount > splat.droplets.length) {
          wDrops.lastElementChild?.remove();
        }
        splat.droplets.forEach((d, idx) => {
          let c = wDrops.children[idx] as SVGCircleElement | undefined;
          if (!c) {
            c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            c.setAttribute('fill', '#FFFFFF');
            c.setAttribute('stroke', '#1E293B');
            c.setAttribute('stroke-width', '1');
            wDrops.appendChild(c);
          }
          c.setAttribute('cx', d.x.toFixed(1));
          c.setAttribute('cy', d.y.toFixed(1));
          c.setAttribute('r', d.r.toFixed(1));
        });
      } else {
        wSpokesSh.setAttribute('opacity', '0');
        wSpokes.setAttribute('opacity', '0');
        wRingsSh.setAttribute('opacity', '0');
        wRings.setAttribute('opacity', '0');
        wKnot.setAttribute('opacity', '0');
        while (wDrops.firstChild) wDrops.removeChild(wDrops.firstChild);
      }
    };

    let rafId = 0;
    let prevTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - prevTime) / 1000));
      prevTime = now;

      s.animTime += dt;
      s.stateTimer -= dt;
      s.scrollActiveTimer = Math.max(0, s.scrollActiveTimer - dt);
      s.idleScrollTime += dt;
      s.sectionCooldown = Math.max(0, s.sectionCooldown - dt);

      if (themeRef.current.react !== 0) {
        const toDark = themeRef.current.react > 0;
        themeRef.current.react = 0;
        if (s.pose !== 'sleep' && s.pose !== 'climb' && s.pose !== 'slide_pole') {
          setPose('adjust_glasses', 1.8);
          showBubble(toDark ? 'Dark mode 😎' : 'Light mode ✦', 1.9);
        }
      }

      s.scaleX += (1 - s.scaleX) * Math.min(1, dt * 12);
      s.scaleY += (1 - s.scaleY) * Math.min(1, dt * 12);

      s.glintCooldown -= dt;
      if (s.glintProgress >= 0) {
        s.glintProgress += dt * 1.9;
        if (s.glintProgress > 1.15) {
          s.glintProgress = -1;
          s.glintCooldown = 4.2 + Math.random() * 4.5;
        }
      } else if (
        s.glintCooldown <= 0 &&
        (s.pose === 'idle' || s.pose === 'surf' || s.pose === 'sit' || s.pose === 'slide_pole' || s.pose === 'salute')
      ) {
        s.glintProgress = 0;
      }

      s.blinkTimer -= dt;
      if (s.blinkTimer <= 0) {
        s.isBlinking = !s.isBlinking;
        s.blinkTimer = s.isBlinking ? 0.14 : 2.6 + Math.random() * 2.4;
      }

      const platforms = scanPlatforms();
      const activeSection = getActiveSection();

      if (statusDot) {
        statusDot.className = `w-1.5 h-1.5 rounded-full transition-colors ${
          s.suit === 'doom'
            ? 'bg-emerald-500 shadow-[0_0_8px_#22c55e]'
            : s.suit === 'spiderman'
            ? 'bg-red-500'
            : 'bg-emerald-500'
        }`;
      }
      if (statusTag) {
        statusTag.textContent =
          s.suit === 'doom'
            ? 'Doom Mode'
            : s.suit === 'spiderman'
            ? 'Spidey Mode'
            : activeSection === 'projects' && s.pullTargetIdx >= 0
            ? `Mini Me · ${s.pullTargetIdx + 1}/5`
            : 'Mini Me';
      }

      if (activeSection !== s.lastSection && s.sectionCooldown <= 0) {
        s.lastSection = activeSection;
        s.sectionCooldown = 2.0;
        if (activeSection !== 'projects' && activeSection !== 'experience') {
          showBubble(getIslandBubble(s.platformEl, activeSection), 2.2);
        }
      }

      // Advance project pull-web shoot speed rapidly
      if (s.pullWebActive) {
        s.pullShootProgress = Math.min(1, s.pullShootProgress + dt * 6.5);
      }
      if (s.pose === 'web_shoot' && s.stateTimer <= 0 && s.pullTargetIdx >= 0 && s.scrollActiveTimer > 0) {
        setPose('pull', 0.85);
      }

      // =========================================================================
      // STATE MACHINE: 1) Moving-target Arc (jump / swing), 2) Timeline Pole, 3) Grounded
      // ZERO instant teleports anywhere!
      // =========================================================================
      if (s.arc.active && s.arc.targetEl) {
        s.arc.elapsed += dt;
        const u = Math.min(1, s.arc.elapsed / s.arc.duration);
        const smoothU = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;

        const r = s.arc.targetEl.getBoundingClientRect();
        const liveDestY = s.arc.targetIsPole
          ? Math.max(r.top + sh * 0.88, Math.min(r.bottom - 16, s.arc.targetPoleY))
          : s.arc.targetIsBanner
          ? Math.max(138, r.bottom)
          : Math.max(106, Math.min(window.innerHeight - 24, r.top));
        const liveDestX = s.arc.targetIsPole
          ? r.left + r.width / 2 + sw * POLE_GRIP_RATIO
          : Math.max(32, Math.min(window.innerWidth - 32, r.left + r.width * s.arc.targetRatio));

        const baseX = s.arc.fromX + (liveDestX - s.arc.fromX) * smoothU;
        const baseY = s.arc.fromY + (liveDestY - s.arc.fromY) * smoothU;
        const arcOffset =
          s.arc.mode === 'doom_portal'
            ? 0
            : s.arc.mode === 'swing'
            ? Math.sin(u * Math.PI) * (s.arc.arcHeight * 0.55)
            : -Math.sin(u * Math.PI) * s.arc.arcHeight;

        if (s.arc.mode === 'doom_portal') {
          hideWeb();
          manG.setAttribute('opacity', '0');
          // Clamp portals cleanly inside viewport (mobile-safe!) and ensure arrival portal is strictly ABOVE departure!
          const prx = sw * 0.56;
          const pry = sh * 0.62;
          const clampPX = (v: number) => Math.max(prx + 16, Math.min(window.innerWidth - prx - 16, v));
          const clampPY = (v: number) => Math.max(pry + 86, Math.min(window.innerHeight - pry - 18, v));
          const p1x = clampPX(s.arc.fromX);
          const p1y = clampPY(s.arc.fromY - sh * 0.48);
          const p2x = clampPX(liveDestX);
          const p2y = clampPY(Math.min(p1y - 46, liveDestY - sh * 0.48));

          // Phase 1: open lower departure green Sling-Ring portal & draw Doom in!
          const p1Open = u < 0.22 ? u / 0.22 : u < 0.52 ? 1 : Math.max(0, 1 - (u - 0.52) / 0.22);
          // Phase 2: rip open UPPER arrival green Sling-Ring portal strictly ABOVE departure!
          const p2Open = u < 0.34 ? 0 : u < 0.58 ? (u - 0.34) / 0.24 : u < 0.86 ? 1 : Math.max(0, 1 - (u - 0.86) / 0.14);

          drawPortalGroup(p1G, p1x, p1y, prx, pry, p1Open);
          drawPortalGroup(p2G, p2x, p2y, prx, pry, p2Open);

          if (u < 0.48) {
            s.x = p1x;
            s.y = p1y + sh * 0.48;
            s.portalScale = Math.max(0.02, 1 - Math.max(0, (u - 0.14) / 0.34));
          } else {
            s.x = p2x;
            s.y = u > 0.84 ? liveDestY : p2y + sh * 0.48;
            s.portalScale = Math.min(1, Math.max(0.02, (u - 0.54) / 0.3));
            if (Math.random() < 0.32) {
              spawnParticle({
                x: p2x + (Math.random() - 0.5) * 44,
                y: p2y + (Math.random() - 0.5) * 40,
                vx: (Math.random() - 0.5) * 68,
                vy: -28 - Math.random() * 34,
                maxLife: 0.45,
                kind: 'doom',
                text: Math.random() < 0.5 ? '◈' : '✦',
                size: 12,
              });
            }
          }
          s.facing = liveDestX >= s.arc.fromX ? 1 : -1;
        } else if (s.arc.mode === 'doom_fly') {
          hideWeb();
          p1G.setAttribute('opacity', '0');
          p2G.setAttribute('opacity', '0');
          s.portalScale = 1;
          s.x = baseX;
          s.y = baseY + arcOffset;
          s.facing = liveDestX >= s.arc.fromX ? 1 : -1;
          // Rotating glowing emerald eldritch mandala floating directly under Doom's iron boots!
          drawMandalaGroup(s.x, s.y + 4, sw * 0.46, 13, 0.96);
          if (Math.random() < 0.55) {
            spawnParticle({
              x: s.x + (Math.random() - 0.5) * 32,
              y: s.y - 4,
              vx: (Math.random() - 0.5) * 46,
              vy: 28 + Math.random() * 44,
              maxLife: 0.48,
              kind: 'doom',
              text: Math.random() < 0.45 ? '✦' : '⟡',
              size: 11 + Math.random() * 3,
            });
          }
        } else {
          hideDoomMagic();
          s.portalScale = 1;
          s.x = baseX;
          s.y = baseY + arcOffset;
          s.facing = liveDestX >= s.arc.fromX ? 1 : -1;
          s.arc.webAnchorX = liveDestX;
          s.arc.webAnchorY = liveDestY;
          if (s.arc.mode === 'swing') {
            const handX = s.x + s.facing * (sw * 0.25);
            const handY = s.y - sh * 0.72;
            drawComicWeb(handX, handY, liveDestX, liveDestY, 10, Math.min(1, u * 4), true, 0.9, 1.2);
          } else {
            hideWeb();
          }
        }

        if (u >= 1) {
          s.arc.active = false;
          s.x = liveDestX;
          s.y = liveDestY;
          s.portalScale = 1;
          hideWeb();
          hideDoomMagic();
          s.scaleX = 1.12;
          s.scaleY = 0.89;

          if (s.arc.targetIsPole) {
            s.onPole = true;
            s.grounded = false;
            setPose(s.lastScrollDir > 0 ? 'slide_pole' : 'climb', 1.1);
          } else {
            s.grounded = true;
            s.platformEl = s.arc.targetEl;
            s.platformId = getPlatformId(s.arc.targetEl);
            if (s.arc.mode === 'doom_fly' || s.arc.mode === 'doom_portal') {
              for (let i = 0; i < 6; i++) {
                spawnParticle({
                  x: s.x + (Math.random() - 0.5) * 42,
                  y: s.y - 8,
                  vx: (Math.random() - 0.5) * 85,
                  vy: -24 - Math.random() * 34,
                  maxLife: 0.5,
                  kind: 'doom',
                  text: i % 2 === 0 ? '◈' : '✦',
                  size: 13,
                });
              }
            } else {
              for (let i = 0; i < 4; i++) {
                spawnParticle({
                  x: s.x + (Math.random() - 0.5) * 24,
                  y: s.y - 2,
                  vx: (Math.random() - 0.5) * 65,
                  vy: -12 - Math.random() * 18,
                  maxLife: 0.34,
                  kind: 'dust',
                  size: 4,
                });
              }
            }
            if (s.arc.targetEl.hasAttribute('data-avatar-ticker')) setPose('surf', 2.4);
            else if (s.suit === 'doom' && (s.arc.mode === 'doom_fly' || s.arc.mode === 'doom_portal')) setPose('fly_magic', 0.55);
            else if (s.suit === 'spiderman' && s.arc.mode === 'swing') setPose('web_shoot', 0.45);
            else setPose(Math.random() < 0.32 ? 'adjust_glasses' : 'idle', 1.6);

            // Immediately speak specifically about the exact island he landed on!
            const landedId = getPlatformId(s.arc.targetEl);
            if (landedId !== s.lastSpokenCardId && !s.arc.targetIsBanner && !s.arc.targetEl.hasAttribute('data-avatar-project')) {
              s.lastSpokenCardId = landedId;
              showBubble(getIslandBubble(s.arc.targetEl, getActiveSection()), 2.3);
            }
          }
        }
      } else if (s.onPole) {
        hideWeb();
        hideDoomMagic();
        s.portalScale = 1;
        const rail = getTimelineRail();
        if (!rail || (s.scrollActiveTimer <= 0 && s.stateTimer <= 0)) {
          s.onPole = false;
          const near = platforms.find((p) => !p.isTicker && !p.isBanner && p.el);
          if (near?.el) {
            startArcToElement(near.el, pickUpwardMode(s.lastScrollDir < 0 && near.top < s.y - 70), 0.28);
          }
        } else {
          s.x = rail.x + sw * POLE_GRIP_RATIO;
          s.y = Math.max(rail.top + sh * 0.88, Math.min(rail.bottom - 16, s.y));
          if (s.scrollActiveTimer <= 0 && s.pose === 'slide_pole') {
            setPose('climb', 0.6); // calmly holding pole when scroll pauses!
          }
        }
      } else if (s.grounded) {
        hideDoomMagic();
        s.portalScale = 1;
        const plat = platforms.find((p) => p.id === s.platformId);

        if (!plat) {
          // Island scrolled away! Smoothly JUMP (down), SWING (Spidey up), OR DOOM FLY/PORTAL (Doom up) — NEVER teleport!
          const candidates = platforms.filter((p) => !p.isBanner && p.el);
          if (candidates.length > 0 && !reducedMotion) {
            const closest = [...candidates].sort(
              (a, b) =>
                Math.hypot((a.left + a.right) / 2 - s.x, a.top - s.y) -
                Math.hypot((b.left + b.right) / 2 - s.x, b.top - s.y)
            )[0];
            if (closest?.el) {
              const goingUp = s.lastScrollDir < 0 && closest.top < s.y - 60;
              startArcToElement(closest.el, pickUpwardMode(goingUp), 0.3 + Math.random() * 0.4);
            }
          }
          hideWeb();
        } else {
          s.platformEl = plat.el;
          s.y = plat.isBanner ? Math.max(138, plat.bottom) : plat.top;
          s.x = Math.max(plat.left, Math.min(plat.right, s.x));

          // Active Spider-Man pull web strictly inside Projects & Live Interfaces!
          if (s.pullWebActive && s.pullTargetEl && (s.pose === 'web_shoot' || s.pose === 'pull' || s.pose === 'push')) {
            const tr = s.pullTargetEl.getBoundingClientRect();
            if (tr.top > 90 && tr.top < window.innerHeight + 180 && (s.scrollActiveTimer > 0 || s.stateTimer > 0)) {
              const handX = s.x + s.facing * (sw * (s.pose === 'web_shoot' ? 0.39 : 0.28));
              const handY = s.y - sh * (s.pose === 'web_shoot' ? 0.46 : 0.41);
              const span = s.facing * Math.min(290, Math.max(125, tr.width * 0.36));
              const toX = Math.max(tr.left + 38, Math.min(tr.right - 38, s.x + span));
              const toY = Math.min(window.innerHeight - 6, tr.top + 4);
              drawComicWeb(
                handX,
                handY,
                toX,
                toY,
                s.pose === 'pull' ? 8 : 14,
                s.pullShootProgress,
                true,
                1.08,
                s.pose === 'pull' ? 2.4 : 1.2
              );
              if (s.pullShootProgress >= 1) {
                s.silkTimer -= dt;
                if (s.silkTimer <= 0) {
                  s.silkTimer = 0.28;
                  spawnParticle({
                    x: toX + (Math.random() - 0.5) * 18,
                    y: toY,
                    vx: (Math.random() - 0.5) * 44,
                    vy: -16 - Math.random() * 20,
                    maxLife: 0.34,
                    kind: 'dust',
                    size: 3.5,
                  });
                }
              }
            } else {
              s.pullWebActive = false;
              s.pullTargetEl = null;
              hideWeb();
            }
          } else {
            hideWeb();
          }

          if (s.pose === 'walk' || s.pose === 'sprint') {
            const speed = s.pose === 'sprint' ? 148 : 74;
            const dx = s.targetX - s.x;
            if (Math.abs(dx) < 6) {
              pickCalmAction(platforms);
            } else {
              s.facing = dx >= 0 ? 1 : -1;
              s.x += Math.sign(dx) * Math.min(Math.abs(dx), speed * dt);
              s.dustTimer -= dt * (s.pose === 'sprint' ? 1.8 : 1);
              if (s.dustTimer <= 0) {
                s.dustTimer = 0.25;
                spawnParticle({
                  x: s.x - s.facing * 12,
                  y: s.y - 2,
                  vx: -s.facing * (20 + Math.random() * 18),
                  vy: -14 - Math.random() * 16,
                  maxLife: 0.36,
                  kind: 'dust',
                  size: 4,
                });
              }
            }
          } else if (s.pose === 'idle' || s.pose === 'wave' || s.pose === 'point' || s.pose === 'sit') {
            const mdx = s.mouseX - s.x;
            if (Math.abs(mdx) > 70 && Math.random() < 0.03) {
              s.facing = mdx > 0 ? 1 : -1;
            }
          } else if (s.pose === 'sleep') {
            s.zzzTimer -= dt;
            if (s.zzzTimer <= 0) {
              s.zzzTimer = 1.0;
              spawnParticle({
                x: s.x - 16,
                y: s.y - sh * 0.68,
                vx: (Math.random() - 0.5) * 14 - 8,
                vy: -24 - Math.random() * 12,
                maxLife: 1.85,
                kind: 'zzz',
                text: Math.random() < 0.45 ? 'Z' : 'z',
                size: 13 + Math.random() * 4,
              });
            }
          }

          if (s.stateTimer <= 0 && !s.pullWebActive) {
            pickCalmAction(platforms);
          }
        }
      }

      // GPU-composited container placement
      const leftPos = Math.round(s.x - sw / 2);
      const topPos = Math.round(s.y - sh + 3);
      actor.style.width = `${sw}px`;
      actor.style.height = `${sh}px`;
      actor.style.transform = `translate3d(${leftPos}px, ${topPos}px, 0)`;

      const inner = actor.firstElementChild as HTMLElement | null;
      if (inner) {
        const allowFlip = s.pose !== 'sleep' && s.pose !== 'climb' && s.pose !== 'slide_pole' && s.pose !== 'sit' && s.pose !== 'fly_magic';
        const pScale = s.portalScale;
        inner.style.transform = `scaleX(${(allowFlip ? s.facing : 1) * s.scaleX * pScale}) scaleY(${s.scaleY * pScale})`;
        actor.style.opacity = `${pScale < 0.12 ? 0 : Math.min(1, pScale * 1.6)}`;
      }

      // Grounding contact shadow ellipse
      const shadowScale = s.onPole || s.arc.active || s.pose === 'fly_magic' ? 0 : 1;
      const shadowAlpha = s.onPole || s.arc.active ? 0 : s.pose === 'sleep' || s.pose === 'sit' ? 0.28 : 0.22;
      const shadowW = s.pose === 'sleep' ? sw * 0.96 : s.pose === 'sit' ? sw * 0.88 : sw * 0.56;
      shadow.style.width = `${shadowW}px`;
      shadow.style.transform = `translate3d(${Math.round(s.x - shadowW / 2)}px, ${Math.round(s.y - 3)}px, 0) scale(${shadowScale})`;
      shadow.style.opacity = `${shadowAlpha}`;

      // Clean speech bubble positioning (never covers Navbar or Internship tags!)
      if (s.bubbleTimer > 0) {
        s.bubbleTimer -= dt;
        bubble.textContent = s.bubbleText;
        bubble.style.opacity = `${Math.min(1, s.bubbleTimer * 3.5)}`;
        if (s.onPole) {
          bubble.style.transform = `translate3d(${Math.round(Math.max(82, s.x + 12))}px, ${Math.round(
            Math.max(92, topPos - 6)
          )}px, 0) translate(-50%, -100%)`;
        } else if (topPos < 126) {
          const placeLeft = s.x > window.innerWidth * 0.62;
          const bx = placeLeft ? s.x - sw * 0.56 : s.x + sw * 0.56;
          const by = Math.max(94, topPos + sh * 0.34);
          bubble.style.transform = `translate3d(${Math.round(bx)}px, ${Math.round(by)}px, 0) translate(${
            placeLeft ? '-100%' : '0%'
          }, -50%)`;
        } else {
          bubble.style.transform = `translate3d(${Math.round(s.x)}px, ${Math.round(
            topPos + (s.pose === 'sleep' ? 20 : s.pose === 'sit' ? -14 : -6)
          )}px, 0) translate(-50%, -100%)`;
        }
      } else {
        bubble.style.opacity = '0';
      }

      // Particles update
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.kind === 'dust') p.vy += 40 * dt;
      }

      while (pLayer.childElementCount > particles.length) {
        pLayer.lastElementChild?.remove();
      }
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        let node = pLayer.children[i] as HTMLElement | undefined;
        if (!node) {
          node = document.createElement('span');
          pLayer.appendChild(node);
        }
        const t = p.life / p.maxLife;
        const opacity = Math.max(0, 1 - t * t);
        if (p.kind === 'dust') {
          node.textContent = '';
          node.className = 'absolute top-0 left-0 rounded-full bg-slate-400/70 dark:bg-slate-300/60 pointer-events-none';
          node.style.width = `${p.size}px`;
          node.style.height = `${p.size}px`;
          node.style.opacity = `${opacity * 0.75}`;
          node.style.transform = `translate3d(${p.x - p.size / 2}px, ${p.y - p.size / 2}px, 0) scale(${1 - t * 0.4})`;
        } else {
          node.textContent = p.text || '';
          node.style.width = 'auto';
          node.style.height = 'auto';
          node.style.fontSize = `${p.size}px`;
          node.style.opacity = `${opacity}`;
          node.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%) scale(${0.88 + Math.sin(t * Math.PI) * 0.24})`;
          node.className =
            p.kind === 'zzz'
              ? 'absolute top-0 left-0 font-mono font-bold text-indigo-500 dark:text-indigo-300 pointer-events-none select-none'
              : p.kind === 'heart'
              ? 'absolute top-0 left-0 font-bold text-rose-500 pointer-events-none select-none'
              : p.kind === 'silk'
              ? 'absolute top-0 left-0 font-display font-black italic tracking-tight text-slate-900 dark:text-white pointer-events-none select-none'
              : p.kind === 'doom'
              ? 'absolute top-0 left-0 font-mono font-extrabold text-emerald-500 dark:text-emerald-400 drop-shadow-[0_0_6px_rgba(34,197,94,0.85)] pointer-events-none select-none'
              : 'absolute top-0 left-0 font-mono font-extrabold text-amber-500 pointer-events-none select-none';
        }
      }

      const activePhase = s.pose === 'climb' ? s.climbPhase : s.pose === 'slide_pole' ? s.slidePhase : s.animTime;
      if (
        now - s.lastPushTime > 42 ||
        s.pose !== s.lastReportedPose ||
        s.suit !== s.lastReportedSuit ||
        s.isBlinking !== s.lastReportedBlink ||
        ((s.pose === 'climb' || s.pose === 'slide_pole') && Math.abs(activePhase - s.lastReportedPhase) > 0.05)
      ) {
        s.lastPushTime = now;
        s.lastReportedPose = s.pose;
        s.lastReportedSuit = s.suit;
        s.lastReportedBlink = s.isBlinking;
        s.lastReportedPhase = activePhase;
        setRenderState({
          pose: s.pose,
          suit: s.suit,
          phase: activePhase,
          isBlinking: s.isBlinking,
          glintProgress: s.glintProgress,
        });
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      actor.removeEventListener('click', handleActorClick);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [visible]);

  const inkStroke = isDark ? 'rgba(15,23,42,0.82)' : 'rgba(15,23,42,0.62)';

  return (
    <>
      {visible && (
        <div className="fixed inset-0 z-[45] pointer-events-none overflow-hidden">
          {/* Authentic Marvel-Comic Spider-Man Web + Doctor Doom Emerald Magic Portal Layer */}
          <svg
            aria-hidden="true"
            className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
          >
            <defs>
              <radialGradient id="doomPortalVoid" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#022C22" stopOpacity="0.92" />
                <stop offset="68%" stopColor="#052E16" stopOpacity="0.82" />
                <stop offset="92%" stopColor="#16A34A" stopOpacity="0.58" />
                <stop offset="100%" stopColor="#4ADE80" stopOpacity="0.2" />
              </radialGradient>
            </defs>
            {/* Doctor Doom Green Eldritch Flight Mandala & Dual Sling-Ring Portals */}
            <g ref={mandalaRef} opacity="0" />
            <g ref={portal1Ref} opacity="0" />
            <g ref={portal2Ref} opacity="0" />
            {/* Braided double-helix main cable */}
            <path ref={webCoreShadowRef} d="" fill="none" stroke={inkStroke} strokeWidth="5.2" strokeLinecap="round" opacity="0" />
            <path ref={webCoreRef} d="" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0" />
            <path ref={webTwistShadowRef} d="" fill="none" stroke={inkStroke} strokeWidth="3.2" strokeLinecap="round" opacity="0" />
            <path ref={webTwistRef} d="" fill="none" stroke="#F8FAFC" strokeWidth="1.6" strokeLinecap="round" opacity="0" />
            {/* McFarlane / Spider-Verse cross-lace silk loops */}
            <path ref={webLacesShadowRef} d="" fill="none" stroke={inkStroke} strokeWidth="2.6" strokeLinecap="round" opacity="0" />
            <path ref={webLacesRef} d="" fill="none" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" opacity="0" />
            {/* Asymmetric scalloped orb-web anchor splat */}
            <path ref={webSpokesShadowRef} d="" fill="none" stroke={inkStroke} strokeWidth="3.2" strokeLinecap="round" opacity="0" />
            <path ref={webSpokesRef} d="" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity="0" />
            <path ref={webRingsShadowRef} d="" fill="none" stroke={inkStroke} strokeWidth="2.4" opacity="0" />
            <path ref={webRingsRef} d="" fill="none" stroke="#FFFFFF" strokeWidth="1.2" opacity="0" />
            <g ref={webDropsRef} />
            <circle ref={webKnotRef} cx="0" cy="0" r="4" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.6" opacity="0" />
          </svg>

          {/* Grounded Contact Shadow */}
          <div
            ref={shadowRef}
            aria-hidden="true"
            className="absolute top-0 left-0 h-[7px] rounded-full bg-slate-900/70 dark:bg-black/80 blur-[2.5px] will-change-transform pointer-events-none"
          />

          {/* Particles */}
          <div ref={particlesLayerRef} aria-hidden="true" className="absolute inset-0 pointer-events-none" />

          {/* Speech Bubble */}
          <div
            ref={bubbleRef}
            aria-live="off"
            className="absolute top-0 left-0 px-2.5 py-0.5 rounded-full bg-white/95 dark:bg-slate-900/95 border border-slate-300/80 dark:border-white/20 text-[10.5px] font-mono font-semibold text-slate-800 dark:text-slate-100 shadow-sm whitespace-nowrap opacity-0 transition-opacity duration-150 pointer-events-none will-change-transform"
          />

          {/* Interactive Anime Chibi Character */}
          <div
            ref={actorRef}
            role="button"
            tabIndex={-1}
            aria-label="Interact with mini Gowreesh avatar"
            title="Mini Gowreesh — click me!"
            className="absolute top-0 left-0 pointer-events-auto cursor-pointer select-none will-change-transform"
          >
            <div className="w-full h-full origin-bottom">
              <AnimeAvatarSvg
                pose={renderState.pose}
                suit={renderState.suit}
                phase={renderState.phase}
                isDark={isDark}
                isBlinking={renderState.isBlinking}
                glintProgress={renderState.glintProgress}
                className="w-full h-full block"
              />
            </div>
          </div>
        </div>
      )}

      {/* Single Corner Toggle Button (Exact Cycle):
          - Top: Mini Me -> Show Avatar -> Mini Me
          - After scrolling UP from bottom: Spidey Mode -> Doom Mode -> Mini Me -> Show Avatar -> Mini Me */}
      <button
        type="button"
        onClick={() => {
          sound.playClick();
          if (!visible) {
            setSuitUi('default');
            setVisible(true);
            return;
          }
          if (suitUi === 'spiderman') {
            switchSuitRef.current?.('doom');
            return;
          }
          if (suitUi === 'doom') {
            switchSuitRef.current?.('default');
            return;
          }
          setVisible(false);
        }}
        title={
          !visible
            ? 'Show avatar'
            : suitUi === 'spiderman'
            ? 'Switch to Doctor Doom Mode'
            : suitUi === 'doom'
            ? 'Switch back to Mini Me'
            : 'Hide avatar'
        }
        aria-label={
          !visible
            ? 'Show avatar'
            : suitUi === 'spiderman'
            ? 'Switch to Doctor Doom Mode'
            : suitUi === 'doom'
            ? 'Switch back to Mini Me'
            : 'Hide avatar'
        }
        className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-[46] min-h-[34px] px-3 py-1.5 rounded-xl backdrop-blur-md shadow-sm flex items-center gap-1.5 text-[10.5px] font-mono font-semibold transition-all active:scale-95 touch-manipulation border ${
          suitUi === 'doom' && visible
            ? 'bg-emerald-950/90 hover:bg-emerald-900/95 border-emerald-500/60 text-emerald-200 shadow-[0_0_16px_rgba(34,197,94,0.3)]'
            : 'bg-white/90 dark:bg-[#0e131e]/90 hover:bg-white dark:hover:bg-[#171f30] border-slate-200/90 dark:border-white/15 text-slate-700 dark:text-slate-200'
        }`}
      >
        <span
          ref={statusDotRef}
          className={`w-1.5 h-1.5 rounded-full transition-colors ${
            visible
              ? suitUi === 'doom'
                ? 'bg-emerald-400 shadow-[0_0_8px_#4ade80]'
                : suitUi === 'spiderman'
                ? 'bg-red-500'
                : 'bg-emerald-500'
              : 'bg-slate-400'
          }`}
        />
        <span ref={statusTagRef} className="hidden sm:inline">
          {!visible ? 'Show Avatar' : suitUi === 'doom' ? 'Doom Mode' : suitUi === 'spiderman' ? 'Spidey Mode' : 'Mini Me'}
        </span>
        <span className="sm:hidden">
          {!visible ? '+GM' : suitUi === 'doom' ? 'DM' : suitUi === 'spiderman' ? 'SP' : 'GM'}
        </span>
      </button>
    </>
  );
};
