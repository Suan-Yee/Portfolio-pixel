export const BOARD = 20;
export type Point = { x: number; y: number };
export type Direction = "up" | "down" | "left" | "right";
export type SnakeState = { body: Point[]; direction: Direction; pending: Direction; apple: Point | null; score: number; status: "ready" | "playing" | "paused" | "over" | "won" };
const vectors: Record<Direction, Point> = { up: { x: 0, y: -1 }, down: { x: 0, y: 1 }, left: { x: -1, y: 0 }, right: { x: 1, y: 0 } };
export const same = (a: Point, b: Point) => a.x === b.x && a.y === b.y;
export function spawnApple(body: Point[], random = Math.random): Point | null {
  const free = Array.from({ length: BOARD * BOARD }, (_, i) => ({ x: i % BOARD, y: Math.floor(i / BOARD) })).filter(p => !body.some(b => same(b, p)));
  return free.length ? free[Math.min(free.length - 1, Math.floor(random() * free.length))] : null;
}
export function newGame(): SnakeState {
  return { body: [{ x: 8, y: 10 }, { x: 7, y: 10 }, { x: 6, y: 10 }], direction: "right", pending: "right", apple: { x: 14, y: 10 }, score: 0, status: "ready" };
}
export function turn(state: SnakeState, direction: Direction): SnakeState {
  const a = vectors[state.direction], b = vectors[direction];
  // Accept one turn per tick; rapid key presses cannot reverse the head.
  if (state.status !== "playing" || state.pending !== state.direction || (a.x + b.x === 0 && a.y + b.y === 0)) return state;
  return { ...state, pending: direction };
}
export function step(state: SnakeState, random = Math.random): SnakeState {
  if (state.status !== "playing") return state;
  const v = vectors[state.pending], head = { x: state.body[0].x + v.x, y: state.body[0].y + v.y };
  const eating = !!state.apple && same(head, state.apple);
  const occupied = eating ? state.body : state.body.slice(0, -1);
  if (head.x < 0 || head.y < 0 || head.x >= BOARD || head.y >= BOARD || occupied.some(p => same(p, head))) return { ...state, status: "over" };
  const body = [head, ...state.body]; if (!eating) body.pop();
  const apple = eating ? spawnApple(body, random) : state.apple;
  return { ...state, body, apple, direction: state.pending, score: state.score + (eating ? 10 : 0), status: apple ? "playing" : "won" };
}
