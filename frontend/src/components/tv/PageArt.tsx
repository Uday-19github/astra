import { useEffect, useState, type CSSProperties } from 'react';
import { ApproachMorph, Traveller } from '@/components/home/HomeArt';
import { useInView, useReducedMotion } from './motion';
import { cn } from '@/lib/utils';
import './page-art.css';

const v = (name: string, value: string | number) => ({ [name]: value }) as CSSProperties;

/** Cycles 0..count-1 while `on`, pausing when `paused`. */
function useCycle(count: number, on: boolean, paused: boolean, ms = 2600) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!on || paused || count < 2) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % count), ms);
    return () => window.clearInterval(id);
  }, [count, on, paused, ms]);
  return [i, setI] as const;
}

/* ================================================================
   What We Do — three capabilities drift together into one overlap.
   ================================================================ */
export function ServicesArt() {
  const [ref, inView] = useInView<SVGSVGElement>(0.3);
  const circles = [
    { key: 'build', cx: 190, cy: 148, label: 'BUILD', lx: 150, ly: 118 },
    { key: 'position', cx: 290, cy: 148, label: 'POSITION', lx: 330, ly: 118 },
    { key: 'scale', cx: 240, cy: 232, label: 'SCALE', lx: 240, ly: 292 },
  ];
  return (
    <svg ref={ref} className={cn('pa sa', inView && 'is-in')} viewBox="0 0 480 360" role="img" aria-labelledby="sa-title">
      <title id="sa-title">Build, position and scale overlap; growth sits where all three meet.</title>
      <circle className="sa-orbit" cx="240" cy="178" r="168" />
      {circles.map((c, i) => (
        <g key={c.key} className={`sa-c sa-c--${c.key}`} style={v('--i', i)}>
          <circle cx={c.cx} cy={c.cy} r="86" />
          <text x={c.lx} y={c.ly} textAnchor="middle">{c.label}</text>
        </g>
      ))}
      <circle className="sa-halo" cx="240" cy="176" r="14" />
      <circle className="sa-core" cx="240" cy="176" r="7" />
      <text className="sa-core-label" x="240" y="204" textAnchor="middle">GROWTH</text>
    </svg>
  );
}

/* ================================================================
   Industries — one method at the centre, adapted to each sector.
   ================================================================ */
export function IndustryOrbit({ names }: { names: string[] }) {
  const reduce = useReducedMotion();
  const [ref, inView] = useInView<SVGSVGElement>(0.3);
  const [hover, setHover] = useState(false);
  const list = names.slice(0, 8);
  const [active] = useCycle(list.length, inView && !reduce, hover, 2200);
  const cx = 260;
  const cy = 190;
  const R = 122;
  const nodes = list.map((name, i) => {
    const a = -Math.PI / 2 + (i / list.length) * Math.PI * 2;
    const x = cx + R * Math.cos(a);
    const y = cy + R * Math.sin(a);
    const c = Math.cos(a);
    const anchor = Math.abs(c) < 0.25 ? 'middle' : c > 0 ? 'start' : 'end';
    const lx = x + (anchor === 'middle' ? 0 : c > 0 ? 14 : -14);
    const ly = y + (anchor === 'middle' ? (Math.sin(a) < 0 ? -14 : 24) : 4);
    return { name, x, y, lx, ly, anchor };
  });
  const on = nodes[active];
  return (
    <svg
      ref={ref}
      className={cn('pa io', inView && 'is-in')}
      viewBox="0 0 520 380"
      role="img"
      aria-labelledby="io-title"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <title id="io-title">One method at the centre, adapted to each sector: {list.join(', ')}.</title>
      <circle className="io-ring" cx={cx} cy={cy} r={R} />
      <circle className="io-ring io-ring--inner" cx={cx} cy={cy} r="58" />
      {on ? <line key={active} className="io-spoke" x1={cx} y1={cy} x2={on.x} y2={on.y} pathLength={1} /> : null}
      <g className="io-trio">
        {['build', 'position', 'scale'].map((k, i) => {
          const a = -Math.PI / 2 + (i / 3) * Math.PI * 2;
          return <circle key={k} className={`io-p io-p--${k}`} cx={cx + 58 * Math.cos(a)} cy={cy + 58 * Math.sin(a)} r="6" />;
        })}
      </g>
      <circle className="io-core" cx={cx} cy={cy} r="30" />
      <text className="io-core-label" x={cx} y={cy - 2} textAnchor="middle">ONE</text>
      <text className="io-core-label" x={cx} y={cy + 10} textAnchor="middle">METHOD</text>
      {nodes.map((n, i) => (
        <g key={n.name} className={cn('io-node', i === active && 'is-on')} style={v('--i', i)}>
          <circle cx={n.x} cy={n.y} r="7" />
          <text x={n.lx} y={n.ly} textAnchor={n.anchor}>{n.name}</text>
        </g>
      ))}
    </svg>
  );
}

/* ================================================================
   Our Work — challenge, approach, outcome.
   ================================================================ */
const TRAIL = 'M70 150 L240 150 L410 150';
export function WorkTrail() {
  const reduce = useReducedMotion();
  const [ref, inView] = useInView<SVGSVGElement>(0.3);
  return (
    <svg ref={ref} className={cn('pa wt', inView && 'is-in')} viewBox="0 0 480 280" role="img" aria-labelledby="wt-title">
      <title id="wt-title">Each engagement moves from a challenge, through a structured approach, to an outcome.</title>
      <path className="wt-line" d={TRAIL} pathLength={1} />
      {!reduce && inView ? (
        <>
          <Traveller className="wt-dot" path={TRAIL} dur={3.2} begin={2.2} r={4} />
          <Traveller className="wt-dot" path={TRAIL} dur={3.2} begin={3.8} r={4} />
        </>
      ) : null}
      <g className="wt-node" style={v('--i', 0)}>
        <circle cx="70" cy="150" r="46" />
        <path className="wt-scribble" d="M42 152 C52 120 78 128 70 146 S50 176 76 170 S100 140 88 132 S56 150 98 156" pathLength={1} />
        <text x="70" y="228" textAnchor="middle">01 — CHALLENGE</text>
      </g>
      <g className="wt-node" style={v('--i', 1)}>
        <circle cx="240" cy="150" r="46" />
        {[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => (
          <rect key={`${r}${c}`} className="wt-cell" x={222 + c * 13} y={132 + r * 13} width="10" height="10" style={v('--j', r * 3 + c)} />
        )))}
        <text x="240" y="228" textAnchor="middle">02 — APPROACH</text>
      </g>
      <g className="wt-node wt-node--out" style={v('--i', 2)}>
        <circle cx="410" cy="150" r="46" />
        {[12, 20, 30].map((h, i) => <rect key={h} className="wt-bar" x={392 + i * 12} y={170 - h} width="8" height={h} style={v('--j', i)} />)}
        <path className="wt-up" d="M390 150 L428 118 M416 118 H428 V130" />
        <text x="410" y="228" textAnchor="middle">03 — OUTCOME</text>
      </g>
    </svg>
  );
}

/* ================================================================
   Insights — a clear signal emerging from noise, topics marked on it.
   ================================================================ */
const NOISE = [
  'M20 150 L60 132 L100 168 L140 120 L180 176 L220 128 L260 170 L300 136 L340 180 L380 124 L420 164 L460 140',
  'M20 120 L60 160 L100 110 L140 172 L180 118 L220 166 L260 112 L300 174 L340 120 L380 168 L420 116 L460 158',
  'M20 176 L60 140 L100 186 L140 150 L180 196 L220 146 L260 190 L300 152 L340 198 L380 150 L420 192 L460 160',
];
const SIGNAL = 'M20 210 C100 208 140 196 190 172 S280 120 330 96 S420 52 460 40';
const SIG_PTS: Array<[number, number]> = [[70, 208], [160, 186], [250, 140], [340, 92], [430, 50]];
// Label offset and anchor per point, placed so neighbours never collide.
const SIG_LABELS: Array<[number, number, 'start' | 'middle' | 'end']> = [
  // Rising curve: below-right is clear for the early points, above-left for the late ones.
  [12, 22, 'start'], [12, 22, 'start'], [12, 22, 'start'], [-12, -12, 'end'], [-12, -12, 'end'],
];

export function InsightSignal({ topics }: { topics: string[] }) {
  const [ref, inView] = useInView<SVGSVGElement>(0.3);
  return (
    <svg ref={ref} className={cn('pa is', inView && 'is-in')} viewBox="0 0 480 260" role="img" aria-labelledby="is-title">
      <title id="is-title">A clear signal rising out of noise, marked with the subjects we write about: {topics.join(', ')}.</title>
      <g className="is-noise">{NOISE.map((d) => <path key={d} d={d} />)}</g>
      <path className="is-signal" d={SIGNAL} pathLength={1} />
      <line className="is-scan" x1="0" x2="0" y1="20" y2="236" />
      {SIG_PTS.map(([x, y], i) => (
        <g key={i} className="is-pt" style={v('--i', i)}>
          <circle cx={x} cy={y} r="5" />
          <text x={x + SIG_LABELS[i][0]} y={y + SIG_LABELS[i][1]} textAnchor={SIG_LABELS[i][2]}>{topics[i]?.toUpperCase()}</text>
        </g>
      ))}
      <line className="is-base" x1="20" x2="460" y1="240" y2="240" />
    </svg>
  );
}

/* ================================================================
   Contact — a message goes out, a reply comes back.
   ================================================================ */
const ARC = 'M80 200 C160 70 320 70 400 200';
const ARC_BACK = 'M400 200 C320 70 160 70 80 200';
export function ConnectArt() {
  const reduce = useReducedMotion();
  const [ref, inView] = useInView<SVGSVGElement>(0.3);
  return (
    <svg ref={ref} className={cn('pa ca', inView && 'is-in')} viewBox="0 0 480 270" role="img" aria-labelledby="ca-title">
      <title id="ca-title">A conversation between your business and TechVistar.</title>
      <path className="ca-arc" d={ARC} pathLength={1} />
      <path className="ca-arc ca-arc--inner" d="M110 200 C180 110 300 110 370 200" />
      {!reduce && inView ? (
        <>
          <Traveller className="ca-out" path={ARC} dur={2.6} begin={1.6} r={5} />
          <Traveller className="ca-back" path={ARC_BACK} dur={2.6} begin={3.0} r={5} />
        </>
      ) : null}
      <line className="ca-ground" x1="30" x2="450" y1="200" y2="200" />
      <g className="ca-node" style={v('--i', 0)}>
        <circle className="ca-halo" cx="80" cy="200" r="20" />
        <circle cx="80" cy="200" r="12" />
        <text x="80" y="236" textAnchor="middle">YOUR BUSINESS</text>
      </g>
      <g className="ca-node ca-node--tv" style={v('--i', 1)}>
        <circle className="ca-halo" cx="400" cy="200" r="20" />
        <circle cx="400" cy="200" r="12" />
        <text x="400" y="236" textAnchor="middle">TECHVISTAR</text>
      </g>
      <text className="ca-label" x="240" y="86" textAnchor="middle">CONVERSATION</text>
    </svg>
  );
}

/* ================================================================
   Our Approach — the nine-point morph, cycling through the method.
   ================================================================ */
export function MethodMorph({ labels }: { labels: string[] }) {
  const reduce = useReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  const [hover, setHover] = useState(false);
  const [stage, setStage] = useCycle(labels.length, inView && !reduce, hover, 2800);
  const [picked, setPicked] = useState<number | null>(null);
  const shown = picked ?? (reduce ? labels.length - 1 : stage);
  const pick = (i: number) => {
    setStage(i);
    setPicked(reduce ? i : null);
  };
  return (
    <div ref={ref} className="pa-morph" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <ApproachMorph stage={shown} label={labels[shown]} />
      <div className="pa-morph__dots" role="group" aria-label="Show a stage">
        {labels.map((l, i) => (
          <button key={l} type="button" aria-pressed={i === shown} aria-label={`Stage ${i + 1}: ${l}`} onClick={() => pick(i)}>
            <span />
          </button>
        ))}
      </div>
    </div>
  );
}
