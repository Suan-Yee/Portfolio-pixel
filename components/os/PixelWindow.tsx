"use client";
import { useRef, useEffect, useState } from "react";
import { apps, type AppId } from "@/lib/portfolio";
import PixelIcon from "./PixelIcon";
export type WindowState = {
  id: AppId;
  x: number;
  y: number;
  z: number;
  minimized: boolean;
  maximized: boolean;
  closing?: boolean;
};
type Props = {
  window: WindowState;
  active: boolean;
  onFocus: () => void;
  onMove: (x: number, y: number) => void;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  children: React.ReactNode;
};
export default function PixelWindow({
  window: w,
  active,
  onFocus,
  onMove,
  onClose,
  onMinimize,
  onMaximize,
  children,
}: Props) {
  const app = apps.find((a) => a.id === w.id)!;
  const ref = useRef<HTMLElement>(null);
  const [dragging, setDragging] = useState(false);
  const drag = useRef<{ x: number; y: number; ox: number; oy: number } | null>(
    null,
  );
  const moveRef = useRef(onMove);
  moveRef.current = onMove;
  useEffect(() => {
    const fit = () => {
      if (innerWidth <= 700 || w.maximized || w.minimized || !ref.current) return;
      const bounds = ref.current.getBoundingClientRect();
      const x = Math.max(88 - bounds.width + 180, Math.min(bounds.left, innerWidth - 180));
      const y = Math.max(12, Math.min(bounds.top, innerHeight - 60));
      if (Math.abs(x - bounds.left) > 1 || Math.abs(y - bounds.top) > 1) moveRef.current(x, y);
    };
    const frame = requestAnimationFrame(fit);
    window.addEventListener("resize", fit);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("resize", fit); };
  }, [w.maximized, w.minimized]);
  useEffect(() => {
    if (active && !w.minimized) ref.current?.focus({ preventScroll: true });
  }, [w.minimized]);
  return (
    <section
      ref={ref}
      tabIndex={-1}
      role="dialog"
      aria-label={app.name}
      onPointerDown={onFocus}
      onFocusCapture={onFocus}
      className={`pixel-window ${active ? "active" : ""} ${dragging ? "is-dragging" : ""} ${w.maximized ? "maximized" : ""} ${w.minimized ? "minimized" : ""} ${w.closing ? "closing" : ""} window-${w.id}`}
      style={{ left: w.x, top: w.y, zIndex: w.z, "--window-top": `${w.y}px` } as React.CSSProperties}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          if (w.maximized) onMaximize();
          else onClose();
        }
      }}
    >
      <header
        className="window-titlebar"
        onDoubleClick={(e) => { if (!(e.target as HTMLElement).closest('button')) onMaximize(); }}
        onPointerDown={(e) => {
          if (
            (e.target as HTMLElement).closest("button") ||
            e.button !== 0 ||
            w.maximized ||
            innerWidth < 701
          )
            return;
          drag.current = { x: e.clientX, y: e.clientY, ox: w.x, oy: w.y };
          setDragging(true);
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!drag.current) return;
          onMove(
            Math.max(
              88 - (ref.current?.offsetWidth ?? 720) + 180,
              Math.min(
                innerWidth - 180,
                drag.current.ox + e.clientX - drag.current.x,
              ),
            ),
            Math.max(
              12,
              Math.min(
                innerHeight - 60,
                drag.current.oy + e.clientY - drag.current.y,
              ),
            ),
          );
        }}
        onPointerUp={() => {
          drag.current = null;
          setDragging(false);
        }}
        onPointerCancel={() => {
          drag.current = null;
          setDragging(false);
        }}
        onLostPointerCapture={() => { drag.current = null; setDragging(false); }}
      >
        <div className="titlebar-label">
          <PixelIcon id={w.id} size={20} />
          <span className="window-file-name">{app.file}</span>
          <span className="window-app-name">{app.name}</span>
        </div>
        <div className="titlebar-grip" />
        <div className="window-controls">
          <button aria-label={`Minimize ${app.name}`} onClick={onMinimize}>
            <span className="min-symbol" />
          </button>
          <button
            aria-label={`${w.maximized ? "Restore" : "Maximize"} ${app.name}`}
            onClick={onMaximize}
          >
            <span className={w.maximized ? "restore-symbol" : "max-symbol"} />
          </button>
          <button
            className="close-control"
            aria-label={`Close ${app.name}`}
            onClick={onClose}
          >
            ×
          </button>
        </div>
      </header>
      <div className="window-body">{children}</div>
      <footer className="window-status">
        <span>
          <i />
          {active ? "Ready" : "Idle"}
        </span>
        <span>
          {w.id === "about"
            ? "a human, not a chatbot"
            : `portfolio://applications/${w.id}`}
          <b>◢</b>
        </span>
      </footer>
    </section>
  );
}
