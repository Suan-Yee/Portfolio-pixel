export type Cell = { col: number; row: number };
export type GridLayout = Record<string, Cell>;
export const GRID = { width: 112, height: 112, padding: 16 };
export const sameCell = (a: Cell, b: Cell) => a.col === b.col && a.row === b.row;
export function gridSize(width: number, height: number) {
  return { cols: Math.max(1, Math.floor((width - GRID.padding * 2) / GRID.width)), rows: Math.max(1, Math.floor((height - GRID.padding * 2) / GRID.height)) };
}
export function clampCell(cell: Cell, cols: number, rows: number): Cell {
  return { col: Math.max(0, Math.min(cols - 1, Math.round(cell.col))), row: Math.max(0, Math.min(rows - 1, Math.round(cell.row))) };
}
export function arrangeGrid(ids: string[], saved: GridLayout, cols: number, rows: number): GridLayout {
  const result: GridLayout = {};
  const cells = Array.from({ length: cols * rows }, (_, i) => ({ col: Math.floor(i / rows), row: i % rows }));
  for (const [index, id] of ids.entries()) {
    const desired = clampCell(saved[id] || { col: Math.floor(index / rows), row: index % rows }, cols, rows);
    const available = cells.filter(c => !Object.values(result).some(p => sameCell(p, c)));
    available.sort((a, b) => (a.col - desired.col) ** 2 + (a.row - desired.row) ** 2 - ((b.col - desired.col) ** 2 + (b.row - desired.row) ** 2));
    if (available[0]) result[id] = available[0];
  }
  return result;
}
export function placeInGrid(layout: GridLayout, id: string, target: Cell): GridLayout {
  const next = { ...layout };
  const occupied = Object.keys(layout).find(key => key !== id && sameCell(layout[key], target));
  if (occupied) next[occupied] = layout[id];
  next[id] = target;
  return next;
}
