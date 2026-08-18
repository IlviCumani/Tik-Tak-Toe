export type Point = {
  readonly x: number;
  readonly y: number;
};

export type SketchOptions = {
  readonly wobble?: number;
  readonly wobbleX?: number;
  readonly wobbleY?: number;
  readonly seed?: number;
};

const DEFAULT_WOBBLE = 1.6;
const DEFAULT_SEED = 1;

function createSeededRandom(seed: number): () => number {
  let state = Math.floor(seed) || 1;

  return (): number => {
    state = (state + 0x6d2b79f3) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function round(value: number): number {
  return Math.round(value * 100) / 100;
}

export function smoothPath(points: readonly Point[]): string {
  if (points.length === 0) {
    return '';
  }

  const first = points[0];

  if (points.length < 3) {
    const last = points[points.length - 1];
    return `M ${round(first.x)} ${round(first.y)} L ${round(last.x)} ${round(last.y)}`;
  }

  let path = `M ${round(first.x)} ${round(first.y)}`;

  for (let index = 0; index < points.length - 1; index += 1) {
    const previous = points[Math.max(0, index - 1)];
    const current = points[index];
    const next = points[index + 1];
    const after = points[Math.min(points.length - 1, index + 2)];

    const controlOneX = current.x + (next.x - previous.x) / 6;
    const controlOneY = current.y + (next.y - previous.y) / 6;
    const controlTwoX = next.x - (after.x - current.x) / 6;
    const controlTwoY = next.y - (after.y - current.y) / 6;

    path +=
      ` C ${round(controlOneX)} ${round(controlOneY)}, ` +
      `${round(controlTwoX)} ${round(controlTwoY)}, ` +
      `${round(next.x)} ${round(next.y)}`;
  }

  return path;
}

export function headingUnderline(width: number, seed: number): string {
  const random = createSeededRandom(seed);

  const steps = Math.max(4, Math.round(width / 20));

  const points: Point[] = [];

  for (let step = 0; step <= steps; step += 1) {
    points.push({
      x: (width * step) / steps,
      y: 5 + (random() * 2 - 1) * 2.6,
    });
  }

  return smoothPath(points);
}

export function handLine(from: Point, to: Point, options: SketchOptions = {}): string {
  const wobble = options.wobble ?? DEFAULT_WOBBLE;
  const wobbleX = options.wobbleX ?? wobble;
  const wobbleY = options.wobbleY ?? wobble;
  const random = createSeededRandom(options.seed ?? DEFAULT_SEED);
  const deviationX = (scale: number): number => (random() * 2 - 1) * wobbleX * scale;
  const deviationY = (scale: number): number => (random() * 2 - 1) * wobbleY * scale;

  const deltaX = to.x - from.x;
  const deltaY = to.y - from.y;

  const startX = from.x + deviationX(0.6);
  const startY = from.y + deviationY(0.6);
  const endX = to.x + deviationX(0.6);
  const endY = to.y + deviationY(0.6);

  const controlOneX = from.x + deltaX * 0.32 + deviationX(1.5);
  const controlOneY = from.y + deltaY * 0.32 + deviationY(1.5);
  const controlTwoX = from.x + deltaX * 0.68 + deviationX(1.5);
  const controlTwoY = from.y + deltaY * 0.68 + deviationY(1.5);

  return (
    `M ${round(startX)} ${round(startY)} ` +
    `C ${round(controlOneX)} ${round(controlOneY)}, ` +
    `${round(controlTwoX)} ${round(controlTwoY)}, ` +
    `${round(endX)} ${round(endY)}`
  );
}

export function handRect(
  x: number,
  y: number,
  width: number,
  height: number,
  options: SketchOptions = {},
): string {
  const wobble = options.wobble ?? DEFAULT_WOBBLE;
  const wobbleX = options.wobbleX ?? wobble;
  const wobbleY = options.wobbleY ?? wobble;
  const seed = options.seed ?? DEFAULT_SEED;
  const random = createSeededRandom(seed);
  const overshootX = (): number => (random() * 2 - 1) * wobbleX;
  const overshootY = (): number => (random() * 2 - 1) * wobbleY;

  const left = x;
  const right = x + width;
  const top = y;
  const bottom = y + height;

  const sides: readonly [Point, Point][] = [
    [
      { x: left + overshootX(), y: top },
      { x: right + overshootX(), y: top },
    ],
    [
      { x: right, y: top + overshootY() },
      { x: right, y: bottom + overshootY() },
    ],
    [
      { x: right + overshootX(), y: bottom },
      { x: left + overshootX(), y: bottom },
    ],
    [
      { x: left, y: bottom + overshootY() },
      { x: left, y: top + overshootY() },
    ],
  ];

  return sides
    .map(([from, to], index) =>
      handLine(from, to, { seed: seed + index * 149, wobble, wobbleX, wobbleY }),
    )
    .join(' ');
}

export function handEllipse(
  center: Point,
  radiusX: number,
  radiusY: number,
  options: SketchOptions = {},
): string {
  const wobble = options.wobble ?? DEFAULT_WOBBLE;
  const random = createSeededRandom(options.seed ?? DEFAULT_SEED);

  const steps = 13;
  const startAngle = -0.35 - random() * 0.2;
  const sweep = Math.PI * 2 + 0.45 + random() * 0.3;
  const points: Point[] = [];

  for (let step = 0; step <= steps; step += 1) {
    const angle = startAngle + (sweep * step) / steps;
    const jitterX = (random() * 2 - 1) * wobble;
    const jitterY = (random() * 2 - 1) * wobble;

    points.push({
      x: center.x + Math.cos(angle) * (radiusX + jitterX),
      y: center.y + Math.sin(angle) * (radiusY + jitterY),
    });
  }

  return smoothPath(points);
}

export function handCross(size: number, inset: number, seed: number): readonly [string, string] {
  const near = inset;
  const far = size - inset;

  return [
    handLine({ x: near, y: near }, { x: far, y: far }, { seed, wobble: 2.1 }),
    handLine({ x: far, y: near }, { x: near, y: far }, { seed: seed + 977, wobble: 2.1 }),
  ];
}

export function handCheck(size: number, seed: number): readonly [string, string] {
  return [
    handLine(
      { x: size * 0.2, y: size * 0.55 },
      { x: size * 0.42, y: size * 0.78 },
      { seed, wobble: 0.7 },
    ),
    handLine(
      { x: size * 0.42, y: size * 0.78 },
      { x: size * 0.82, y: size * 0.24 },
      { seed: seed + 131, wobble: 0.9 },
    ),
  ];
}

export function handHatch(
  width: number,
  height: number,
  gap: number,
  options: SketchOptions = {},
): readonly string[] {
  const seed = options.seed ?? DEFAULT_SEED;
  const wobble = options.wobble ?? 1;
  const span = width + height;
  const strokes: string[] = [];

  for (let offset = gap; offset < span; offset += gap) {
    const startX = Math.max(0, offset - height);
    const startY = Math.min(height, offset);
    const endX = Math.min(width, offset);
    const endY = Math.max(0, offset - width);

    strokes.push(
      handLine(
        { x: startX, y: startY },
        { x: endX, y: endY },
        {
          seed: seed + strokes.length * 97,
          wobble,
        },
      ),
    );
  }

  return strokes;
}

export function handStrike(from: Point, to: Point, seed: number): readonly [string, string] {
  return [
    handLine(from, to, { seed, wobble: 6 }),
    handLine(from, to, { seed: seed + 313, wobble: 8 }),
  ];
}

export function handStar(center: Point, radius: number, seed: number): string {
  const random = createSeededRandom(seed);
  const points: Point[] = [];
  const innerRadius = radius * 0.42;

  for (let index = 0; index < 10; index += 1) {
    const angle = -Math.PI / 2 + (index * Math.PI) / 5;
    const distance = (index % 2 === 0 ? radius : innerRadius) + (random() * 2 - 1) * radius * 0.06;

    points.push({
      x: center.x + Math.cos(angle) * distance,
      y: center.y + Math.sin(angle) * distance,
    });
  }

  const [first, ...rest] = points;
  const body = rest.map((point) => `L ${round(point.x)} ${round(point.y)}`).join(' ');

  return `M ${round(first.x)} ${round(first.y)} ${body} Z`;
}
