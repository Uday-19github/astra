import type { PillarKey } from './content';
import { useReducedMotion } from './motion';
import './art.css';

/**
 * Hero composition: three zones on one construction grid.
 * BUILD — a foundation of stacked blocks. POSITION — a fixed point with rings of reach.
 * SCALE — ascending columns. One growth line connects all three and exits at the
 * 45° angle of the TechVistar mark.
 */
const GROWTH_PATH = 'M75 400 L75 350 L250 350 L325 300 L560 65';

export function HeroArt({ className, focus }: { className?: string; focus?: PillarKey | null }) {
  const reduce = useReducedMotion();
  const grid = Array.from({ length: 11 }, (_, i) => 50 + i * 50);
  const base: Array<[number, number, 'fill' | 'line' | 'accent']> = [
    [50, 500, 'fill'], [100, 500, 'fill'], [150, 500, 'fill'], [200, 500, 'line'],
    [50, 450, 'fill'], [100, 450, 'fill'], [150, 450, 'line'],
    [50, 400, 'accent'],
  ];
  const bars: Array<[number, number]> = [[425, 60], [465, 95], [505, 135], [545, 185]];
  return (
    <svg className={`ha ${focus ? `ha--focus ha--focus-${focus}` : ''} ${className || ''}`} viewBox="0 0 600 600" role="img" aria-labelledby="ha-title">
      <title id="ha-title">Build, position and scale: foundation blocks, a fixed market position and ascending growth, joined by one line.</title>
      <g className="ha-grid">
        {grid.map((v) => <line key={`v${v}`} x1={v} x2={v} y1="40" y2="560" />)}
        {grid.map((v) => <line key={`h${v}`} y1={v} y2={v} x1="40" x2="560" />)}
      </g>
      <line className="ha-ground" x1="30" x2="570" y1="550" y2="550" />
      {Array.from({ length: 11 }, (_, i) => <line key={i} className="ha-tick" x1={50 + i * 50} x2={50 + i * 50} y1="550" y2="558" />)}

      {/* BUILD */}
      <g className="ha-build">
        {base.map(([x, y, kind], i) => (
          <rect key={`${x}-${y}`} className={`ha-block ha-block--${kind}`} x={x} y={y} width="50" height="50" style={{ ['--i' as string]: i }} />
        ))}
      </g>

      {/* POSITION */}
      <g className="ha-position">
        <circle className="ha-ring ha-ring--outer" cx="325" cy="300" r="100" />
        <circle className="ha-ring" cx="325" cy="300" r="56" />
        {[[325, 188, 325, 208], [325, 392, 325, 412], [213, 300, 233, 300], [417, 300, 437, 300]].map(([x1, y1, x2, y2]) => (
          <line key={`${x1}${y1}`} className="ha-cross" x1={x1} y1={y1} x2={x2} y2={y2} />
        ))}
        <circle className="ha-core" cx="325" cy="300" r="8" />
      </g>

      {/* SCALE */}
      <g className="ha-scale">
        {bars.map(([x, h], i) => (
          <rect key={x} className={`ha-bar ${i === bars.length - 1 ? 'ha-bar--top' : ''}`} x={x} y={250 - h} width="26" height={h} style={{ ['--i' as string]: i }} />
        ))}
      </g>

      {/* Growth line */}
      <path className="ha-path" d={GROWTH_PATH} pathLength={1} />
      {!reduce ? (
        <g className="ha-pulses" aria-hidden>
          {[0, 1.6].map((offset) => (
            <circle key={offset} r="5" className="ha-pulse" opacity="0">
              <animateMotion dur="3.2s" begin={`${3.2 + offset}s`} repeatCount="indefinite" path={GROWTH_PATH} />
              <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.06;0.88;1" dur="3.2s" begin={`${3.2 + offset}s`} repeatCount="indefinite" />
            </circle>
          ))}
        </g>
      ) : null}
      <path className="ha-arrow" d="M532 65 H560 V93" />

      <g className="ha-labels">
        <text className="ha-label--build" x="112" y="432">01 — BUILD</text>
        <text className="ha-label--position" x="225" y="176">02 — POSITION</text>
        <text className="ha-label--scale" x="452" y="276">03 — SCALE</text>
      </g>
    </svg>
  );
}

export function PillarGlyph({ kind, className }: { kind: PillarKey; className?: string }) {
  return (
    <svg className={`pg pg--${kind} ${className || ''}`} viewBox="0 0 48 48" aria-hidden>
      {kind === 'build' && (
        <>
          <rect x="6" y="28" width="14" height="14" className="pg-fill" />
          <rect x="21" y="28" width="14" height="14" className="pg-fill" />
          <rect x="6" y="13" width="14" height="14" className="pg-fill" />
          <rect x="21" y="13" width="14" height="14" className="pg-line" />
          <rect x="36" y="28" width="6" height="14" className="pg-line" />
        </>
      )}
      {kind === 'position' && (
        <>
          <circle cx="24" cy="24" r="18" className="pg-line" />
          <circle cx="24" cy="24" r="10" className="pg-line" />
          <circle cx="24" cy="24" r="3.5" className="pg-fill" />
          <path d="M24 2v6M24 40v6M2 24h6M40 24h6" className="pg-line" />
        </>
      )}
      {kind === 'scale' && (
        <>
          <rect x="6" y="32" width="8" height="10" className="pg-line" />
          <rect x="17" y="24" width="8" height="18" className="pg-line" />
          <rect x="28" y="14" width="8" height="28" className="pg-fill" />
          <path d="M8 22 L30 4 M22 4 H30 V12" className="pg-line" />
        </>
      )}
    </svg>
  );
}

/** Quiet line field used behind dark call-to-action bands. */
export function LineField({ className }: { className?: string }) {
  return (
    <svg className={`lf ${className || ''}`} viewBox="0 0 800 800" aria-hidden>
      <circle className="lf-pulse" cx="560" cy="560" r="120" />
      <circle className="lf-pulse lf-pulse--late" cx="560" cy="560" r="120" />
      {[120, 200, 280, 360, 440, 520, 600].map((r, i) => (
        <circle key={r} cx="560" cy="560" r={r} className={i === 3 ? 'lf-accent' : 'lf-ring'} />
      ))}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line key={i} x1={160 + i * 80} y1="800" x2={800} y2={160 + i * 80} className="lf-diag" />
      ))}
    </svg>
  );
}
