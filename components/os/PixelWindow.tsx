"use client";
import { useRef, useEffect, useState } from "react";
import { apps, type AppId } from "@/lib/portfolio";
import PixelIcon from "./PixelIcon";
import { isPhoneLayout } from "@/lib/phone-layout";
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
  onHome?: () => void;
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
  onHome,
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
      if (innerWidth <= 700 || isPhoneLayout() || w.maximized || w.minimized || !ref.current) return;
      // Use layout position, not getBoundingClientRect. The open animation
      // translates the window downward, and reading that visual top pushed it lower.
      const left = ref.current.offsetLeft;
      const top = ref.current.offsetTop;
      const width = ref.current.offsetWidth;
      const height = ref.current.offsetHeight;
      const x = Math.max(88 - width + 180, Math.min(left, innerWidth - 180));
      // Keep the whole window on screen. Tall windows were opening too low,
      // with their bottoms cut off, because only the title bar was kept visible.
      const margin = 16;
      const maxTop = Math.max(12, innerHeight - height - margin);
      const y = Math.max(12, Math.min(top, maxTop));
      if (Math.abs(x - left) > 1 || Math.abs(y - top) > 1) moveRef.current(x, y);
    };
    const frame = requestAnimationFrame(fit);
    const settled = window.setTimeout(fit, 420);
    window.addEventListener("resize", fit);
    return () => { cancelAnimationFrame(frame); window.clearTimeout(settled); window.removeEventListener("resize", fit); };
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
            innerWidth < 701 ||
            isPhoneLayout()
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
        <button type="button" className="phone-back" onClick={() => (onHome ?? onMinimize)()} aria-label="Back to home screen">
          <span aria-hidden="true">‹</span> Home
        </button>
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
    </section>
  );
}
