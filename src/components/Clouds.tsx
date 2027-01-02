import { CLOUD_SHAPES } from './cloudShapes';

type Shape = 'a' | 'b' | 'c';
type Tone = 'blue' | 'deep' | 'gold';

const TONES: Record<Tone, { body: string; shade: string }> = {
  blue: { body: '#3C8FE0', shade: '#0E4C8E' },
  deep: { body: '#0E5AA8', shade: '#06284F' },
  gold: { body: '#E2BE52', shade: '#9A7410' },
};

/** A cloud with curling spirals and a trailing tail, after the Mongolian cloud ornament (үүлэн хээ). */
export function Cloud({ shape = 'a', tone = 'blue', className = '' }: { shape?: Shape; tone?: Tone; className?: string }) {
  const { circles, ellipse, tails, dashes, spirals } = CLOUD_SHAPES[shape];
  return (
    <svg viewBox="0 20 300 136" className={className} aria-hidden="true">
      <g fill={TONES[tone].body}>
        {circles.map(([cx, cy, r]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} />)}
        <ellipse cx={ellipse[0]} cy={ellipse[1]} rx={ellipse[2]} ry={ellipse[3]} />
        {tails.map((d) => <path key={d} d={d} />)}
      </g>
      <path d={dashes} fill="none" stroke={TONES[tone].shade} strokeOpacity="0.55" strokeWidth="3" strokeLinecap="round" />
      <g fill="none" stroke="#F6EEDC" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round">
        {spirals.map((d) => <path key={d} d={d} />)}
      </g>
    </svg>
  );
}

/** Three clouds beside a page title. They drift slowly; the parent sets the size. */
export function CloudGroup({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none ${className}`}>
      <Cloud shape="b" tone="deep" className="cloud-drift absolute top-0 right-0 w-[64%]" />
      <Cloud shape="a" tone="blue" className="cloud-drift cloud-drift--slow absolute bottom-0 left-0 w-[44%]" />
      <Cloud shape="c" tone="gold" className="cloud-drift cloud-drift--late absolute right-[8%] bottom-0 w-[31%]" />
    </div>
  );
}

const SKY: { shape: Shape; tone: Tone; width: number; top: number }[] = [
  { shape: 'a', tone: 'blue', width: 168, top: 10 },
  { shape: 'c', tone: 'gold', width: 116, top: 42 },
  { shape: 'b', tone: 'deep', width: 176, top: 4 },
  { shape: 'c', tone: 'blue', width: 132, top: 34 },
  { shape: 'a', tone: 'deep', width: 140, top: 22 },
  { shape: 'b', tone: 'gold', width: 124, top: 38 },
];

/** A row of clouds that crosses the page slowly, over and over. */
export function CloudSky({ className = '' }: { className?: string }) {
  const row = (
    <div className="flex shrink-0 items-start gap-20 pr-20">
      {SKY.map(({ shape, tone, width, top }, i) => (
        <div key={i} className="shrink-0" style={{ width, marginTop: top }}><Cloud shape={shape} tone={tone} className="w-full" /></div>
      ))}
    </div>
  );
  return (
    <div aria-hidden="true" className={`pointer-events-none h-[104px] overflow-hidden ${className}`}>
      <div className="cloud-sky flex w-max">{row}{row}{row}</div>
    </div>
  );
}
