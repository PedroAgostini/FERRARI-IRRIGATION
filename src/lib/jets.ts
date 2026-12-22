export type Point = [number, number];
export type Jet = { pts: [Point, Point, Point, Point]; w: number; fill: string; open?: boolean };

/* Builds a tapered stroke around a cubic curve, like the water strokes in the logo. `open` jets keep their width and run off the edge. */
export const stroke = ({ pts, w, open }: Jet) => {
  const left: string[] = [], right: string[] = [];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40, u = 1 - t;
    const at = (k: 0 | 1) => u ** 3 * pts[0][k] + 3 * u * u * t * pts[1][k] + 3 * u * t * t * pts[2][k] + t ** 3 * pts[3][k];
    const d = (k: 0 | 1) => 3 * u * u * (pts[1][k] - pts[0][k]) + 6 * u * t * (pts[2][k] - pts[1][k]) + 3 * t * t * (pts[3][k] - pts[2][k]);
    const len = Math.hypot(d(0), d(1));
    const half = (w / 2) * (open ? 0.08 + 0.92 * t ** 0.8 : Math.sin(Math.PI * t ** 1.35) ** 0.8 + 0.06 * u);
    const nx = (-d(1) / len) * half, ny = (d(0) / len) * half;
    left.push(`${(at(0) + nx).toFixed(1)} ${(at(1) + ny).toFixed(1)}`);
    right.unshift(`${(at(0) - nx).toFixed(1)} ${(at(1) - ny).toFixed(1)}`);
  }
  return `M${left.join('L')}L${right.join('L')}Z`;
};

/* The area above a jet, used to cut the photo along the water. */
export const field = ([a, b, c, d]: Jet['pts'], h: number) => `M0 0H${d[0]}V${d[1]}C${c} ${b} ${a}V${h}H0Z`;
