"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Pause, Play, RotateCw, Trophy } from "lucide-react";
import { BOARD, newGame, step, turn, type Direction } from "@/lib/snake";

export default function SnakeApp() {
  const [game, setGame] = useState(newGame);
  const [best, setBest] = useState(0);
  const area = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [run, setRun] = useState(0);
  const grace = useRef(false);
  useEffect(() => { try { const n = Number(localStorage.getItem("pixel-snake-best")); if (Number.isFinite(n) && n >= 0 && n <= 4000) setBest(n); } catch {} }, []);
  useEffect(() => { if (game.score > best) { setBest(game.score); try { localStorage.setItem("pixel-snake-best", String(game.score)); } catch {} } }, [game.score, best]);
  useEffect(() => {
    if (game.status !== "playing") return;
    const tick = () => setGame(g => step(g));
    const speed = Math.max(75, 165 - game.score * .65);
    const delay = grace.current ? 850 : speed;
    grace.current = false;
    const timer = setTimeout(() => {
      tick();
      interval = setInterval(tick, speed);
    }, delay);
    let interval: ReturnType<typeof setInterval> | undefined;
    return () => { clearTimeout(timer); if (interval) clearInterval(interval); };
  }, [game.status, game.score, run]);
  useEffect(() => {
    const pause = () => setGame(g => g.status === "playing" ? { ...g, status: "paused" } : g);
    const hidden = () => { if (document.hidden) pause(); };
    document.addEventListener("visibilitychange", hidden); window.addEventListener("blur", pause);
    return () => { document.removeEventListener("visibilitychange", hidden); window.removeEventListener("blur", pause); };
  }, []);
  function start() { if (game.status !== "paused") { grace.current = true; setRun(n => n + 1); } setGame(g => ({ ...(g.status === "paused" ? g : newGame()), status: "playing" })); area.current?.focus(); }
  function steer(d: Direction) { setGame(g => turn(g, d)); area.current?.focus(); }
  return <div className="snake-app" ref={area} tabIndex={0} aria-label="Snake game. Arrow keys or WASD to move. Space to pause."
    onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setGame(g => g.status === "playing" ? { ...g, status: "paused" } : g); }}
    onKeyDown={e => {
      const keys: Record<string, Direction> = { ArrowUp: "up", w: "up", ArrowDown: "down", s: "down", ArrowLeft: "left", a: "left", ArrowRight: "right", d: "right" };
      const d = keys[e.key] || keys[e.key.toLowerCase()];
      if (d) { e.preventDefault(); steer(d); }
      if (e.code === "Space" && !(e.target instanceof HTMLButtonElement)) { e.preventDefault(); if (game.status === "playing") setGame(g => ({ ...g, status: "paused" })); else start(); }
    }}>
    <header className="snake-heading"><div><span className="eyebrow">SNAKE / 01</span><h2>Snake<span> club.</span></h2></div><span className="snake-status">{game.status === "playing" ? "IN PLAY" : game.status === "paused" ? "PAUSED" : "APPLE RUN"}</span></header>
    <div className="snake-layout"><section className="snake-playfield">
    <div className="snake-board" onTouchStart={e => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }} onTouchEnd={e => { if (!touch.current) return; const dx = e.changedTouches[0].clientX - touch.current.x, dy = e.changedTouches[0].clientY - touch.current.y; touch.current = null; if (Math.max(Math.abs(dx), Math.abs(dy)) > 12) steer(Math.abs(dx) > Math.abs(dy) ? dx > 0 ? "right" : "left" : dy > 0 ? "down" : "up"); }}>
      <svg viewBox={`0 0 ${BOARD * 20} ${BOARD * 20}`} role="img" aria-label={`Snake board. Score ${game.score}. ${game.status}`}>
        <defs><pattern id="snake-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#243528" strokeWidth="1"/></pattern></defs><rect width="400" height="400" fill="url(#snake-grid)"/>
        {game.apple && <g transform={`translate(${game.apple.x * 20} ${game.apple.y * 20})`}><path fill="#f07d70" d="M4 6h12v10H4zM6 4h8v14H6z"/><path fill="#c2dd85" d="M10 1h5v3h-5z"/><path fill="#ffc4a2" d="M5 6h3v4H5z"/></g>}
        {game.body.map((p, i) => <g key={`${p.x}-${p.y}`}><rect x={p.x * 20 + 1} y={p.y * 20 + 1} width="18" height="18" rx="2" fill={i ? "#89b96b" : "#d5eba2"}/>{!i && <rect x={p.x * 20 + 7} y={p.y * 20 + 6} width="4" height="4" fill="#243528"/>}</g>)}
      </svg>
      {game.status !== "playing" && <div className="snake-overlay"><span className="eyebrow">{game.status === "ready" ? "ONE MORE APPLE" : "PIXEL ARCADE"}</span><h3>{({ ready: "Ready to roll?", paused: "Take a breather.", over: "Game over.", won: "Garden complete!" } as Record<string, string>)[game.status]}</h3><p>{game.status === "ready" ? "Chase apples. Grow longer. Mind the walls." : `Score ${game.score} · Best ${best}`}</p><button className="primary-btn" onClick={start}><Play size={14}/>{game.status === "paused" ? "Resume game" : game.status === "ready" ? "Start game" : "Play again"}</button></div>}
    </div>
    </section><aside className="snake-sidebar">
    <div className="snake-scores"><span>YOUR SCORE<strong>{String(game.score).padStart(3, "0")}</strong></span><span><Trophy size={14}/> PERSONAL BEST<strong>{String(best).padStart(3, "0")}</strong></span></div>
    <p className="snake-mission">One apple at a time.<small>Grow your snake. Keep clear of the walls and your tail.</small></p>
    <div className="snake-controls"><div><button aria-label={game.status === "playing" ? "Pause game" : "Resume or start game"} onClick={() => game.status === "playing" ? setGame(g => ({ ...g, status: "paused" })) : start()}>{game.status === "playing" ? <Pause size={17}/> : <Play size={17}/>}</button><button aria-label="Restart game" onClick={() => { grace.current = true; setRun(n => n + 1); setGame({ ...newGame(), status: "playing" }); area.current?.focus(); }}><RotateCw size={17}/></button></div><div className="snake-dpad">{([["left", ArrowLeft], ["up", ArrowUp], ["down", ArrowDown], ["right", ArrowRight]] as const).map(([d, Icon]) => <button key={d} aria-label={`Move ${d}`} onClick={() => steer(d)}><Icon size={18}/></button>)}</div></div>
    <p className="snake-help"><kbd>↑ ↓ ← →</kbd> or <kbd>W A S D</kbd><br/>Space to pause · Swipe to steer</p></aside></div><span className="sr-only" role="status">{game.status === "over" || game.status === "won" ? `${game.status}. Final score ${game.score}.` : ""}</span>
  </div>;
}
