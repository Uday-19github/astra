import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import type { PillarKey } from '@/components/tv/content';
import { useInView, useReducedMotion, useTween } from '@/components/tv/motion';
import { cn } from '@/lib/utils';
import './home-art.css';

const v = (name: string, value: string | number) => ({ [name]: value }) as CSSProperties;

/** A looping dot that travels along an SVG path (SMIL; omitted under reduced motion). */
export function Traveller({ path, dur, begin, r = 3.5, className }: { path: string; dur: number; begin: number; r?: number; className?: string }) {
  return (
    <circle r={r} className={className} opacity="0">
      <animateMotion dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" path={path} />
      <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.08;0.86;1" dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" />
    </circle>
  );
}

/* ================================================================
   02 — The growth equation: four strands converge into one line.
   ================================================================ */
const STRANDS = ['Strategy', 'Technology', 'Positioning', 'Execution'];
const SY = [60, 132, 204, 276];
const CX = 300;
const CY = 176;
const strandPath = (y: number) => `M24 ${y} H96 C196 ${y} 214 ${CY} ${CX} ${CY}`;

export function GrowthEquation({ active }: { active: number | null }) {
  const reduce = useReducedMotion();
  const [ref, inView] = useInView<SVGSVGElement>(0.35);
  return (
    <svg
      ref={ref}
      className={cn('ge', inView && 'is-in', active != null && 'ge--focus')}
      viewBox="0 0 520 320"
      role="img"
      aria-labelledby="ge-title"
    >
      <title id="ge-title">Strategy, technology, positioning and execution converge into a single line of growth.</title>
      <g className="ge-grid" aria-hidden>
        {Array.from({ length: 13 }, (_, i) => <line key={i} x1={24 + i * 40} x2={24 + i * 40} y1="0" y2="320" />)}
      </g>
      {STRANDS.map((s, i) => (
        <g key={s} className={cn('ge-strand', `ge-strand--${i}`, active === i && 'is-on')} style={v('--i', i)}>
          <path className="ge-path" d={strandPath(SY[i])} pathLength={1} />
          <circle className="ge-start" cx="24" cy={SY[i]} r="4.5" />
          <text x="24" y={SY[i] - 14}>{`0${i + 1} — ${s.toUpperCase()}`}</text>
          {!reduce && inView ? (
            <Traveller className="ge-flow" path={`${strandPath(SY[i])} L468 8`} dur={3.4} begin={2.8 + i * 0.85} />
          ) : null}
        </g>
      ))}
      <path className="ge-growth" d={`M${CX} ${CY} L468 8`} pathLength={1} />
      <path className="ge-arrow" d="M440 8 H468 V36" />
      <circle className="ge-halo" cx={CX} cy={CY} r="18" />
      <circle className="ge-node" cx={CX} cy={CY} r="9" />
      <text className="ge-glabel" transform="translate(372 82) rotate(-45)">GROWTH</text>
    </svg>
  );
}

/* ================================================================
   03 — Pillar scenes: a short story for each pillar.
   ================================================================ */
const BUILD_BLOCKS: Array<[number, number, 'f' | 'l' | 'a']> = [
  [0, 0, 'f'], [1, 0, 'f'], [2, 0, 'f'], [3, 0, 'f'], [4, 0, 'l'],
  [0, 1, 'f'], [1, 1, 'f'], [2, 1, 'l'],
  [0, 2, 'a'],
];
const bx = (c: number) => 64 + c * 30;
const by = (r: number) => 148 - (r + 1) * 30 + 2;

const SCALE_BARS = [22, 34, 50, 72, 100];
const SCALE_LINE = 'M72 122 L114 110 L156 94 L198 72 L240 44 L274 12';

export function PillarScene({ kind }: { kind: PillarKey }) {
  const reduce = useReducedMotion();
  return (
    <svg className={`ps ps--${kind}`} viewBox="0 0 320 160" aria-hidden>
      <g className="ps-grid">
        {Array.from({ length: 15 }, (_, i) => <line key={i} x1={20 + i * 20} x2={20 + i * 20} y1="6" y2="150" />)}
      </g>
      <line className="ps-ground" x1="16" x2="304" y1="150" y2="150" />

      {kind === 'build' && (
        <>
          {BUILD_BLOCKS.map(([c, r, k], i) => (
            <rect key={`${c}${r}`} className={`ps-block ps-block--${k}`} x={bx(c)} y={by(r)} width="28" height="28" style={v('--i', i)} />
          ))}
          {/* The next block, always on its way: a business is never finished being built. */}
          <rect className="ps-slot" x={bx(3)} y={by(1)} width="28" height="28" />
          <line className="ps-guide" x1={bx(3) + 14} x2={bx(3) + 14} y1="8" y2={by(1)} />
          <rect className="ps-next" x={bx(3)} y={by(1)} width="28" height="28" />
          <g className="ps-dim">
            <line x1={bx(0)} x2={bx(4) + 28} y1="156" y2="156" />
            <text x="304" y="112" textAnchor="end">FOUNDATION</text>
          </g>
        </>
      )}

      {kind === 'position' && (
        <>
          <defs>
            <linearGradient id="ps-sweep" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="currentColor" stopOpacity="0" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0.32" />
            </linearGradient>
          </defs>
          <line className="ps-axis" x1="70" x2="250" y1="80" y2="80" />
          <line className="ps-axis" x1="160" x2="160" y1="6" y2="150" />
          {[24, 46, 68].map((r, i) => <circle key={r} className={cn('ps-ring', i === 2 && 'ps-ring--outer')} cx="160" cy="80" r={r} style={v('--i', i)} />)}
          <path className="ps-sweep" d="M160 80 L160 12 A68 68 0 0 1 218.9 46 Z" fill="url(#ps-sweep)" />
          {[[112, 54], [210, 114], [128, 120], [232, 74], [98, 92], [176, 132]].map(([x, y], i) => (
            <circle key={i} className="ps-dot" cx={x} cy={y} r="3" style={v('--i', i)} />
          ))}
          <circle className="ps-pulse" cx="194" cy="46" r="8" />
          <circle className="ps-target" cx="194" cy="46" r="5" />
          <path className="ps-lock" d="M182 40 V34 H188 M200 34 H206 V40 M206 52 V58 H200 M188 58 H182 V52" />
          <text className="ps-tag" x="212" y="64">YOUR POSITION</text>
        </>
      )}

      {kind === 'scale' && (
        <>
          {SCALE_BARS.map((h, i) => (
            <rect key={h} className={cn('ps-bar', i === SCALE_BARS.length - 1 && 'ps-bar--top')} x={60 + i * 42} y={150 - h} width="24" height={h} style={v('--i', i)} />
          ))}
          <path className="ps-line" d={SCALE_LINE} pathLength={1} />
          <path className="ps-arrowhead" d="M252 12 H274 V34" />
          {!reduce ? <Traveller className="ps-runner" path={SCALE_LINE} dur={2.8} begin={2.4} r={4} /> : null}
        </>
      )}
    </svg>
  );
}

/* ================================================================
   04 — Approach morph: the same nine points re-organise at each stage.
   ================================================================ */
type Pt = [number, number, number?];
const GROWTH_Y = [225, 220, 213, 203, 188, 167, 137, 94, 32];
const MORPH: Array<{ word: string; pts: Pt[]; accent: number; square?: boolean }> = [
  {
    word: 'Explore',
    pts: [[110, 80], [230, 190], [350, 70], [450, 180], [540, 95], [640, 200], [730, 60], [830, 170], [910, 100]],
    accent: -1,
  },
  {
    word: 'Prioritise',
    pts: [[100, 200], [200, 150], [300, 170], [400, 120], [500, 135], [600, 95], [700, 105], [800, 70], [900, 52]],
    accent: 8,
  },
  {
    word: 'Construct',
    pts: [[454, 84], [500, 84], [546, 84], [454, 130], [500, 130], [546, 130], [454, 176], [500, 176], [546, 176]].map(([x, y]) => [x, y, 1.9] as Pt),
    accent: 4,
    square: true,
  },
  {
    word: 'Deliver',
    pts: [[440, 40], [495, 62], [550, 85], [605, 108], [660, 130], [605, 152], [550, 175], [495, 198], [440, 220]],
    accent: 4,
  },
  {
    word: 'Compound',
    pts: GROWTH_Y.map((y, i) => [120 + i * 95, y, 0.7 + i * 0.14] as Pt),
    accent: 8,
  },
];
const ROUTE = MORPH[1].pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ');
const CURVE = MORPH[4].pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ');

export function ApproachMorph({ stage, label }: { stage: number; label: string }) {
  const s = MORPH[stage];
  return (
    <div className={`am am--s${stage}`}>
      <div className="am-caption" aria-hidden>
        <span className="tv-index">0{stage + 1}</span>
        <strong>{label}</strong>
        <span className="am-word">{s.word}</span>
      </div>
      <svg className="am-svg" viewBox="0 0 1000 260" aria-hidden>
        <g className="am-grid">
          {Array.from({ length: 21 }, (_, i) => <line key={i} x1={i * 50} x2={i * 50} y1="0" y2="260" />)}
        </g>

        {/* Stage furniture: each set fades in once its points have arrived. */}
        <g className="am-layer am-layer--0">
          <circle className="am-lens" cx="0" cy="0" r="52" />
        </g>
        <g className="am-layer am-layer--1">
          <path className="am-alt" d="M300 170 L360 238 M600 95 L650 200 M400 120 L470 40" />
          <path className="am-route" d={ROUTE} pathLength={1} />
        </g>
        <g className="am-layer am-layer--2">
          <line className="am-base" x1="420" x2="580" y1="212" y2="212" />
          <rect className="am-plan" x="577" y="69" width="30" height="122" />
        </g>
        <g className="am-layer am-layer--3">
          {[60, 100, 140, 180, 220].map((y, i) => <line key={y} className="am-streak" x1={250 + (i % 2) * 40} x2={400} y1={y} y2={y} style={v('--i', i)} />)}
        </g>
        <g className="am-layer am-layer--4">
          <path className="am-axis" d="M90 64 V240 H940" />
          <path className="am-curve" d={CURVE} pathLength={1} />
        </g>

        <g className="am-nodes">
          {s.pts.map(([x, y, k = 1], i) => (
            <g
              key={i}
              className={cn('am-node', i === s.accent && 'is-accent')}
              style={{ transform: `translate(${x}px, ${y}px) scale(${k})`, transitionDelay: `${i * 45}ms` }}
            >
              <rect x="-8" y="-8" width="16" height="16" rx={s.square ? 2 : 8} />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}

/* ================================================================
   05 — Maturity curve with a "you are here" marker.
   ================================================================ */
const MC_PATH = 'M0 136 C260 136 380 130 560 94 S880 46 1200 42';
const MC_T = [0.1, 0.36, 0.62, 0.88];

export function MaturityCurve({ names, active }: { names: string[]; active: number }) {
  const reduce = useReducedMotion();
  const [wrapRef, inView] = useInView<HTMLDivElement>(0.4);
  const pathRef = useRef<SVGPathElement>(null);
  const [geo, setGeo] = useState<{ total: number; pts: Array<{ x: number; y: number }> } | null>(null);
  const t = useTween(MC_T[active] ?? MC_T[0], 1000, reduce);

  useLayoutEffect(() => {
    const p = pathRef.current;
    if (!p || typeof p.getTotalLength !== 'function') return;
    const total = p.getTotalLength();
    setGeo({ total, pts: MC_T.map((k) => { const q = p.getPointAtLength(total * k); return { x: q.x, y: q.y }; }) });
  }, []);

  const marker = geo && pathRef.current ? pathRef.current.getPointAtLength(geo.total * t) : null;

  return (
    <div ref={wrapRef} className={cn('mc', inView && 'is-in')}>
      <svg className="mc-svg" viewBox="0 -8 1200 178" aria-hidden>
        <defs>
          <linearGradient id="mc-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--tv-blue)" stopOpacity="0.12" />
            <stop offset="1" stopColor="var(--tv-blue)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path className="mc-area" d={`${MC_PATH} V146 H0 Z`} fill="url(#mc-fill)" />
        <line className="mc-axis" x1="0" x2="1200" y1="146" y2="146" />
        <path ref={pathRef} d={MC_PATH} fill="none" stroke="none" />
        <path className="mc-path" d={MC_PATH} pathLength={1} />
        {geo?.pts.map((pt, i) => (
          <g key={i} className={cn('mc-stop', i === active && 'is-on', i < active && 'is-past')} style={v('--i', i)}>
            <line className="mc-drop" x1={pt.x} x2={pt.x} y1={pt.y} y2="146" />
            <circle className="mc-dot" cx={pt.x} cy={pt.y} r="6" />
            <text className="mc-num" x={pt.x} y={pt.y - 44} textAnchor="middle">{`0${i + 1}`}</text>
            <text className="mc-label" x={pt.x} y={pt.y - 24} textAnchor="middle">{names[i]}</text>
          </g>
        ))}
        {marker ? (
          <g className="mc-marker" transform={`translate(${marker.x} ${marker.y})`}>
            <circle className="mc-halo" r="16" />
            <circle className="mc-core" r="9" />
          </g>
        ) : null}
        <text className="mc-axis-label" x="1200" y="164" textAnchor="end">BUSINESS MATURITY →</text>
      </svg>
    </div>
  );
}

/* ================================================================
   07 — Many providers vs one partner.
   ================================================================ */
const PROVIDERS = ['Strategy', 'Technology', 'Brand', 'Marketing'];
const SCATTER: Array<[number, number]> = [[72, 72], [404, 104], [96, 352], [392, 366]];
const ORBIT: Array<[number, number]> = [[240, 86], [364, 210], [240, 334], [116, 210]];
const LABEL_SCATTER: Array<[number, number, 'start' | 'middle' | 'end']> = [[0, -16, 'middle'], [0, -16, 'middle'], [0, 26, 'middle'], [0, 26, 'middle']];
const LABEL_ORBIT: Array<[number, number, 'start' | 'middle' | 'end']> = [[0, -18, 'middle'], [16, 4, 'start'], [0, 28, 'middle'], [-16, 4, 'end']];
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

export function OnePartner({ integrated, onChange }: { integrated: boolean; onChange: (next: boolean) => void }) {
  const reduce = useReducedMotion();
  const k = useTween(integrated ? 1 : 0, 1300, reduce);
  const pos = SCATTER.map(([x, y], i) => [lerp(x, ORBIT[i][0], k), lerp(y, ORBIT[i][1], k)] as [number, number]);
  const ring = 2 * Math.PI * 124;

  return (
    <figure className={cn('op', integrated && 'is-one')}>
      <svg viewBox="0 0 480 420" role="img" aria-labelledby="op-title">
        <title id="op-title">
          {integrated
            ? 'One partner: strategy, technology, brand and marketing joined in a single ring around your business.'
            : 'Many providers: strategy, technology, brand and marketing working separately with crossed lines.'}
        </title>
        <defs>
          <path id="op-arc" d="M116 210 A124 124 0 0 1 240 86" />
        </defs>
        {/* Crossed briefs between separate providers */}
        <g className="op-tangle" style={{ opacity: 1 - k }}>
          <line x1={pos[0][0]} y1={pos[0][1]} x2={pos[3][0]} y2={pos[3][1]} />
          <line x1={pos[1][0]} y1={pos[1][1]} x2={pos[2][0]} y2={pos[2][1]} />
          <line x1={pos[0][0]} y1={pos[0][1]} x2={pos[1][0]} y2={pos[1][1]} />
        </g>
        <circle
          className="op-ring"
          cx="240"
          cy="210"
          r="124"
          transform="rotate(-90 240 210)"
          style={{ strokeDasharray: ring, strokeDashoffset: ring * (1 - k) }}
        />
        <text className="op-ring-label" style={{ opacity: Math.max(0, k * 1.6 - 0.6) }} dy="-9">
          <textPath href="#op-arc" startOffset="50%" textAnchor="middle">TECHVISTAR</textPath>
        </text>
        {pos.map(([x, y], i) => (
          <line
            key={`s${i}`}
            className="op-spoke"
            x1={x}
            y1={y}
            x2="240"
            y2="210"
            style={{ strokeDasharray: k > 0.98 ? 'none' : `${lerp(4, 40, k)} ${lerp(7, 0.1, k)}`, opacity: lerp(0.45, 1, k) }}
          />
        ))}
        <circle className="op-halo" cx="240" cy="210" r="34" />
        <circle className="op-core" cx="240" cy="210" r="28" />
        <text className="op-core-label" x="240" y="206" textAnchor="middle">YOUR</text>
        <text className="op-core-label" x="240" y="220" textAnchor="middle">BUSINESS</text>
        {pos.map(([x, y], i) => {
          const [dx0, dy0, a0] = LABEL_SCATTER[i];
          const [dx1, dy1, a1] = LABEL_ORBIT[i];
          return (
            <g key={PROVIDERS[i]} className="op-node">
              <circle cx={x} cy={y} r="8" />
              <text x={x + lerp(dx0, dx1, k)} y={y + lerp(dy0, dy1, k)} textAnchor={k > 0.5 ? a1 : a0}>
                {PROVIDERS[i].toUpperCase()}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption>
        <div className="op-toggle" role="group" aria-label="Compare working models">
          <button type="button" aria-pressed={!integrated} onClick={() => onChange(false)}>Many providers</button>
          <button type="button" aria-pressed={integrated} onClick={() => onChange(true)}>One partner</button>
        </div>
        <p className="op-note">
          {integrated ? 'One strategy, one team and one line of accountability.' : 'Separate briefs, separate timelines and gaps in between.'}
        </p>
      </figcaption>
    </figure>
  );
}
