"use client";
import { useEffect, useRef, useState } from "react";
import { apps, type AppId } from "@/lib/portfolio";
import { GRID, arrangeGrid, clampCell, gridSize, placeInGrid, type Cell, type GridLayout } from "@/lib/desktop-grid";
import PixelIcon from "./PixelIcon";
import { isPhoneLayout } from "@/lib/phone-layout";

const STORAGE_KEY = "pixel-desktop-grid-v2";
const desktopApps = apps.filter(a => ["about", "projects", "resume", "skills", "github", "contact", "browser", "snake", "canopy"].includes(a.id));
const ids = desktopApps.map(a => a.id);
const point = (cell: Cell) => ({ x: GRID.padding + cell.col * GRID.width, y: GRID.padding + cell.row * GRID.height });

export default function DesktopIcons({ selected, select, open, opened, resetSignal }: {
  selected: AppId | null; select: (id: AppId) => void; open: (id: AppId) => void; opened: AppId[]; resetSignal: number;
}) {
  const area = useRef<HTMLElement>(null);
  const [size, setSize] = useState({ width: 1440, height: 800, compact: false });
  const [saved, setSaved] = useState<GridLayout>({});
  const [preview, setPreview] = useState<{ id: AppId; x: number; y: number; cell: Cell } | null>(null);
  const drag = useRef<{ id: AppId; startX: number; startY: number; origin: { x: number; y: number }; target: Cell; moved: boolean } | null>(null);
  const lastDrop = useRef(-1000);
  const grid = gridSize(size.width, size.height);
  const compact = size.compact || grid.cols * grid.rows < ids.length;
  const layout = arrangeGrid(ids, saved, grid.cols, grid.rows);
  useEffect(() => {
    const measure = () => {
      const rect = area.current!.getBoundingClientRect();
      setSize({ width: rect.width, height: rect.height, compact: isPhoneLayout() });
    };
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      const old = raw ? null : JSON.parse(localStorage.getItem("pixel-desktop-layout-v1") || "{}");
      const rect = area.current!.getBoundingClientRect();
      const limits = gridSize(rect.width, rect.height);
      const valid: GridLayout = {};
      for (const id of ids) {
        const cell = raw?.[id];
        if (cell && Number.isFinite(cell.col) && Number.isFinite(cell.row)) valid[id] = { col: Math.max(0, Math.round(cell.col)), row: Math.max(0, Math.round(cell.row)) };
        else if (old?.[id] && Number.isFinite(old[id].x) && Number.isFinite(old[id].y)) valid[id] = clampCell({ col: old[id].x * (limits.cols - 1), row: old[id].y * (limits.rows - 1) }, limits.cols, limits.rows);
      }
      setSaved(valid);
    } catch { /* Storage is optional. */ }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(area.current!);
    window.addEventListener("resize", measure);
    return () => { observer.disconnect(); window.removeEventListener("resize", measure); };
  }, []);
  useEffect(() => {
    if (!resetSignal) return;
    setSaved({}); setPreview(null); drag.current = null;
    try { localStorage.removeItem(STORAGE_KEY); localStorage.removeItem("pixel-desktop-layout-v1"); } catch {}
  }, [resetSignal]);
  const place = (id: AppId, cell: Cell) => {
    const next = placeInGrid(layout, id, clampCell(cell, grid.cols, grid.rows));
    setSaved(next);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch {}
  };
  const finish = (cancel = false) => {
    const d = drag.current;
    if (d?.moved) { lastDrop.current = performance.now(); if (!cancel) place(d.id, d.target); }
    drag.current = null; setPreview(null);
  };
  return <nav ref={area} className={`desktop-icons free-desktop-icons ${compact ? "compact-icon-grid" : ""}`} aria-label="Portfolio applications">
    <p id="desktop-icon-help" className="sr-only">{compact ? "Tap an application to open it." : "Double-click or press Enter to open. Drag to a grid cell. Drop on an occupied cell to swap icons. Alt and arrow keys move one cell. Positions are saved on this device."}</p>
    {preview && !compact && <div className="icon-drop-cell" style={{ left: point(preview.cell).x, top: point(preview.cell).y }} aria-hidden="true"/>}
    {desktopApps.map(app => {
      const cell = layout[app.id] || { col: 0, row: 0 };
      const p = preview?.id === app.id ? preview : point(cell);
      return <button key={app.id} data-app={app.id} aria-describedby="desktop-icon-help"
        className={`desktop-icon ${selected === app.id ? "selected" : ""} ${preview?.id === app.id ? "dragging" : ""}`}
        style={compact ? undefined : { left: p.x, top: p.y }}
        onPointerDown={e => {
          if (e.button !== 0 || compact) return;
          select(app.id);
          drag.current = { id: app.id, startX: e.clientX, startY: e.clientY, origin: point(cell), target: cell, moved: false };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={e => {
          const d = drag.current;
          if (!d || d.id !== app.id) return;
          const dx = e.clientX - d.startX, dy = e.clientY - d.startY;
          if (!d.moved && Math.hypot(dx, dy) < 5) return;
          d.moved = true;
          const x = Math.max(0, Math.min(size.width - 96, d.origin.x + dx));
          const y = Math.max(0, Math.min(size.height - 99, d.origin.y + dy));
          d.target = clampCell({ col: (x - GRID.padding) / GRID.width, row: (y - GRID.padding) / GRID.height }, grid.cols, grid.rows);
          setPreview({ id: app.id, x, y, cell: d.target });
        }}
        onPointerUp={() => finish()} onPointerCancel={() => finish(true)} onLostPointerCapture={() => finish(true)}
        onDragStart={e => e.preventDefault()}
        onClick={() => {
          if (performance.now() - lastDrop.current < 350) return;
          select(app.id);
          if (compact || matchMedia('(pointer: coarse)').matches) open(app.id);
        }}
        onDoubleClick={() => { if (performance.now() - lastDrop.current > 350) open(app.id); }}
        onKeyDown={e => {
          if (e.key === "Escape" && drag.current) { e.preventDefault(); finish(true); }
          else if (e.altKey && e.key.startsWith("Arrow") && !compact) {
            e.preventDefault();
            place(app.id, { col: cell.col + (e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0), row: cell.row + (e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0) });
          } else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(app.id); }
        }} title={compact ? app.name : `${app.name} — drag to arrange, double-click to open`}>
        <div className="icon-art"><PixelIcon id={app.id} size={46}/></div><span>{app.name}</span>
        {opened.includes(app.id) && <i className="app-open-dot"/>}
      </button>;
    })}
  </nav>;
}
