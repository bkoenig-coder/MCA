export const dataUri = (svg: string) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

/**
 * The woven band of lozenges: black diamonds on white, with beads between them.
 * The tile is square; the vertical version puts the beads top and bottom.
 */
const lozengeTile = (vertical: boolean) => {
  const beads = vertical
    ? `<circle cx="13" cy="0" r="2" fill="#000"/><circle cx="13" cy="26" r="2" fill="#000"/>`
    : `<circle cx="0" cy="13" r="2" fill="#000"/><circle cx="26" cy="13" r="2" fill="#000"/>`;
  return dataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 26 26"><rect width="26" height="26" fill="#fff"/><path d="M13 2L24 13L13 24L2 13Z" fill="none" stroke="#000" stroke-width="2.2"/><path d="M13 8L18 13L13 18L8 13Z" fill="#000"/>${beads}</svg>`
  );
};

// ---- The border: stripes from the outer edge inwards, with the lozenge band in the middle ----
type Stripe = { w: number; color?: string; band?: boolean };
const STRIPES: Stripe[] = [
  { w: 5, color: '#fff' },
  { w: 7, color: '#000' },
  { w: 2, color: '#fff' },
  { w: 3, color: '#000' },
  { w: 26, band: true },
  { w: 3, color: '#000' },
  { w: 5, color: '#fff' },
];

/** Corner stone where the two lozenge bands meet: a white diamond with a black heart on black. */
const CornerStone = ({ size, className = '' }: { size: number; className?: string }) => {
  const m = size / 2;
  const r = Math.max(2, size / 2 - 4);
  const h = r / 2;
  return (
    <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} className={className} aria-hidden="true">
      <rect width={size} height={size} fill="#000" />
      <rect x="1.5" y="1.5" width={size - 3} height={size - 3} fill="none" stroke="#fff" strokeWidth="1.3" />
      <path d={`M${m} ${m - r}L${m + r} ${m}L${m} ${m + r}L${m - r} ${m}Z`} fill="#fff" />
      <path d={`M${m} ${m - h}L${m + h} ${m}L${m} ${m + h}L${m - h} ${m}Z`} fill="#000" />
    </svg>
  );
};

/** The woven border of the opening carpet. `u` scales every stripe, `inset` is the distance from the screen edge. */
export const WovenFrame = ({ u, inset }: { u: number; inset: number }) => {
  let off = 0;
  const rings = STRIPES.map((s, i) => {
    const w = Math.max(2, Math.round(s.w * u));
    const ring = (() => {
      if (!s.band) {
        // plain stripe: a border drawn all the way round (the corners join diagonally)
        return <div key={i} className="absolute" style={{ inset: off, border: `${w}px solid ${s.color}` }} />;
      }
      const common = { backgroundColor: '#fff', backgroundSize: `${w}px ${w}px` } as const;
      const horizontal = { ...common, backgroundImage: lozengeTile(false), backgroundRepeat: 'round no-repeat' } as const;
      const vertical = { ...common, backgroundImage: lozengeTile(true), backgroundRepeat: 'no-repeat round' } as const;
      return (
        <div key={i} className="absolute" style={{ inset: off }}>
          <div className="absolute top-0" style={{ left: w, right: w, height: w, ...horizontal }} />
          <div className="absolute bottom-0" style={{ left: w, right: w, height: w, ...horizontal }} />
          <div className="absolute left-0" style={{ top: w, bottom: w, width: w, ...vertical }} />
          <div className="absolute right-0" style={{ top: w, bottom: w, width: w, ...vertical }} />
          {['left-0 top-0', 'right-0 top-0', 'left-0 bottom-0', 'right-0 bottom-0'].map((pos) => (
            <CornerStone key={pos} size={w} className={`absolute ${pos}`} />
          ))}
        </div>
      );
    })();
    off += w;
    return ring;
  });
  return (
    <div className="absolute" style={{ inset }}>
      {rings}
    </div>
  );
};
