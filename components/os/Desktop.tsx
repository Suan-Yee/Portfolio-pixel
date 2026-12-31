"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import {
  Volume2,
  VolumeX,
  Wifi,
  Sun,
  Moon,
  ChevronRight,
  ArrowUpRight,
  X,
} from "lucide-react";
import { apps, profile, type AppId } from "@/lib/portfolio";
import PixelWorld from "./PixelWorld";
import { useLakeAudio } from "@/hooks/useLakeAudio";
import PixelIcon from "./PixelIcon";
import PixelWindow, { type WindowState } from "./PixelWindow";
import { Application } from "./Apps";
import DesktopIcons from "./DesktopIcons";
import { applyTheme, readTheme, type ThemeId } from "@/lib/theme";
import { readScene, saveScene, type SceneId } from "@/lib/scenes";
import { isPhoneLayout } from "@/lib/phone-layout";
const phoneHomeApps: AppId[] = ["about", "projects", "resume", "skills", "experience", "education", "github", "contact", "browser", "snake", "canopy", "settings"];
const phoneDockApps: AppId[] = ["about", "projects", "resume", "contact"];
const appName = (id: AppId) => apps.find((a) => a.id === id)!.name;
export default function Desktop() {
  const [resetIcons, setResetIcons] = useState(0);
  const [booted, setBooted] = useState(false);
  const [loaded, setLoaded] = useState(false),
    [windows, setWindows] = useState<WindowState[]>([
      {
        id: "about",
        x: 290,
        y: 24,
        z: 11,
        minimized: false,
        maximized: false,
      },
    ]);
  const [selected, setSelected] = useState<AppId | null>(null),
    [menu, setMenu] = useState(false),
    [calendar, setCalendar] = useState(false),
    [time, setTime] = useState<Date | null>(null),
    [toast, setToast] = useState(""),
    [night, setNight] = useState(true),
    [motion, setMotion] = useState(true),
    [motionOverride, setMotionOverride] = useState(false),
    [sound, setSound] = useState(false),
    [context, setContext] = useState<{ x: number; y: number } | null>(null),
    [theme, setTheme] = useState<ThemeId>("classic"),
    [scene, setScene] = useState<SceneId>("lake");
  const ambience = useLakeAudio(night);
  const topZ = useRef(11),
    toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null),
    audio = useRef<AudioContext | null>(null);
  useEffect(() => {
    setLoaded(true);
    setBooted(true);
    // Phones open on the home screen instead of inside About me.
    if (isPhoneLayout()) setWindows([]);
    setTime(new Date());
    const t = setInterval(() => setTime(new Date()), 1000);
    try {
      const p = JSON.parse(localStorage.getItem("pixel-prefs") || "{}");
      // Apply the new defaults once, then keep the visitor's later choices.
      const currentDefaults = p.defaultsVersion === 2;
      setNight(currentDefaults ? p.night ?? true : true);
      setMotion(currentDefaults ? p.motion ?? true : true);
      setMotionOverride(currentDefaults ? p.motionOverride ?? false : false);
      setSound(p.sound ?? false);
    } catch {}
    const savedTheme = readTheme();
    setTheme(savedTheme);
    applyTheme(savedTheme);
    setScene(readScene());
    setWindows((ws) =>
      ws.map((w) => ({
        ...w,
        x: Math.max(160, Math.round((innerWidth - 720) / 2)),
        y: 24,
      })),
    );
    return () => {
      clearInterval(t);
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, []);
  useEffect(() => {
    if (loaded)
      try {
        localStorage.setItem(
          "pixel-prefs",
          JSON.stringify({ defaultsVersion: 2, night, motion, sound, motionOverride }),
        );
      } catch {}
  }, [night, motion, sound, motionOverride, loaded]);
  const notify = useCallback((s: string) => {
    setToast(s);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 5000);
  }, []);
  const chime = () => {
    if (!sound) return;
    try {
      audio.current ??= new AudioContext();
      void audio.current.resume();
      const o = audio.current.createOscillator(),
        g = audio.current.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(660, audio.current.currentTime);
      o.frequency.exponentialRampToValueAtTime(
        880,
        audio.current.currentTime + 0.09,
      );
      g.gain.setValueAtTime(0.04, audio.current.currentTime);
      g.gain.exponentialRampToValueAtTime(
        0.001,
        audio.current.currentTime + 0.16,
      );
      o.connect(g);
      g.connect(audio.current.destination);
      o.start();
      o.stop(audio.current.currentTime + 0.17);
    } catch {}
  };
  const open = (id: AppId) => {
    chime();
    setSelected(null);
    setMenu(false);
    setContext(null);
    setWindows((ws) => {
      const current = ws.find((w) => w.id === id);
      return current
        ? ws.map((w) =>
            w.id === id
              ? { ...w, minimized: false, closing: false, z: ++topZ.current }
              : w,
          )
        : [
            ...ws,
            {
              id,
              x: Math.min(
                Math.max(160, (innerWidth - 720) / 2) + (ws.length % 4) * 24,
                Math.max(0, innerWidth - 670),
              ),
              y: 24 + (ws.length % 4) * 18,
              z: ++topZ.current,
              minimized: false,
              maximized: false,
            },
          ];
    });
  };
  const goHome = () => {
    setMenu(false);
    setCalendar(false);
    setContext(null);
    setSelected(null);
    setWindows((ws) => ws.map((w) => ({ ...w, minimized: true })));
  };
  const patch = (id: AppId, p: Partial<WindowState>) =>
    setWindows((ws) => ws.map((w) => (w.id === id ? { ...w, ...p } : w)));
  const close = (id: AppId) => {
    patch(id, { closing: true });
    setTimeout(() => {
      setWindows((ws) => ws.filter((w) => w.id !== id || !w.closing));
      document.querySelector<HTMLButtonElement>(`[data-app="${id}"]`)?.focus();
    }, 170);
  };
  const focus = (id: AppId) => patch(id, { z: ++topZ.current });
  const active = windows
    .filter((w) => !w.minimized && !w.closing)
    .sort((a, b) => b.z - a.z)[0]?.id;
  useEffect(() => {
    if (innerWidth <= 700 && active) {
      document.querySelector<HTMLButtonElement>('.taskbar-app[aria-pressed="true"]')?.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  }, [active]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelected(null);
        setMenu(false);
        setCalendar(false);
        setContext(null);
      }
      if (e.key === "F2") {
        e.preventDefault();
        setMenu((v) => !v);
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  const day = time?.getDate() ?? 26,
    month =
      time?.toLocaleDateString("en-US", { month: "long", year: "numeric" }) ??
      "September 2026",
    firstDay = time
      ? new Date(time.getFullYear(), time.getMonth(), 1).getDay()
      : 2,
    days = time
      ? new Date(time.getFullYear(), time.getMonth() + 1, 0).getDate()
      : 30;
  return (
    <main
      className={`desktop ${booted ? "booted" : ""} ${active ? "phone-app-open" : ""} ${night ? "night" : ""} ${!motion ? "still" : ""} ${windows.some(w => w.id === active && w.maximized) ? "fullscreen-app" : ""}`}
      onContextMenu={(e) => {
        if ((e.target as HTMLElement).closest(".pixel-window,.taskbar")) return;
        e.preventDefault();
        setContext({
          x: Math.max(
            innerWidth > 700 ? 94 : 8,
            Math.min(e.clientX, innerWidth - 235),
          ),
          y: Math.min(e.clientY, innerHeight - 245),
        });
      }}
      onPointerDown={(e) => {
        if (!(e.target as HTMLElement).closest(".desktop-icon")) setSelected(null);
        if (!(e.target as HTMLElement).closest(".start-menu,.start-button"))
          setMenu(false);
        if (!(e.target as HTMLElement).closest(".calendar-popover,.clock"))
          setCalendar(false);
        if (!(e.target as HTMLElement).closest(".desktop-context"))
          setContext(null);
      }}
      onFocusCapture={(e) => {
        if (!(e.target as HTMLElement).closest(".desktop-icon")) setSelected(null);
      }}
    >
      <div className="os-shell">
        <PixelWorld night={night} animate={motion} motionOverride={motionOverride} scene={scene} />
        <div className="world-grain" />
        <DesktopIcons selected={selected} select={setSelected} open={open} opened={windows.map(w => w.id)} resetSignal={resetIcons}/>
        <div className="desktop-sticker">
          <span>STATUS UPDATE / 001</span>
          <p>
            Building good things.
            <br />
            With good people.
          </p>
          <button onClick={() => open("contact")}>
            <i />
            Open to opportunities
            <ArrowUpRight size={14} />
          </button>
        </div>
        <button
          className="desktop-icon recycle-icon"
          data-app="trash"
          onClick={() => {
            setSelected("trash");
            if (matchMedia("(pointer: coarse)").matches) open("trash");
          }}
          onDoubleClick={() => open("trash")}
          onKeyDown={(e) => {
            if (e.key === "Enter") open("trash");
          }}
        >
          <PixelIcon id="trash" size={38} />
          <span>Recycle bin</span>
        </button>
        <div className="desktop-hint">
          <span>↖</span> Double-click to explore.
          <br />
          <small>Go on. Make yourself at home.</small>
        </div>
        <div className="phone-status" aria-label="Status bar">
          <button
            className="phone-status-time"
            onClick={() => setCalendar(!calendar)}
            aria-label="Open calendar"
            aria-expanded={calendar}
          >
            {time?.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false }) ?? "--:--"}
          </button>
          <div className="phone-status-controls">
            <button
              aria-label={night ? "Switch to daytime" : "Switch to night"}
              aria-pressed={night}
              onClick={() => setNight(!night)}
            >
              {night ? <Moon size={16} /> : <Sun size={16} />}
            </button>
            <button
              aria-label={sound ? "Mute interface sounds" : "Enable interface sounds"}
              aria-pressed={sound}
              onClick={() => setSound(!sound)}
            >
              {sound ? <Volume2 size={16} /> : <VolumeX size={16} />}
            </button>
          </div>
        </div>
        <nav className="phone-home" aria-label="Home screen apps">
          {phoneHomeApps.map((id) => (
            <button key={id} className="phone-app" data-app={id} onClick={() => open(id)}>
              <span className="phone-app-art"><PixelIcon id={id} size={60} /></span>
              <span className="phone-app-label">{appName(id)}</span>
            </button>
          ))}
        </nav>
        <nav className="phone-dock" aria-label="Dock">
          {phoneDockApps.map((id) => (
            <button key={id} className="phone-dock-app" data-dock-app={id} aria-label={appName(id)} onClick={() => open(id)}>
              <PixelIcon id={id} size={40} />
            </button>
          ))}
        </nav>
        <div className="phone-home-indicator-zone">
          <button className="phone-home-indicator" aria-label="Back to home screen" onClick={goHome} />
        </div>
        <div className="window-manager">
          {windows.map((w) => (
            <PixelWindow
              key={w.id}
              window={w}
              active={w.id === active}
              onFocus={() => {
                if (w.id !== active) focus(w.id);
              }}
              onMove={(x, y) => patch(w.id, { x, y })}
              onClose={() => close(w.id)}
              onMinimize={() => patch(w.id, { minimized: true })}
              onHome={goHome}
              onMaximize={() => patch(w.id, { maximized: !w.maximized })}
            >
              <Application
                id={w.id}
                open={open}
                notify={notify}
                night={night}
                setNight={setNight}
                motion={motion}
                motionOverride={motionOverride}
                setMotion={(value) => { setMotion(value); setMotionOverride(value); }}
                ambience={ambience}
                sound={sound}
                setSound={setSound}
                theme={theme}
                setTheme={(value) => {
                  setTheme(value);
                  applyTheme(value);
                }}
                scene={scene}
                setScene={(value) => {
                  setScene(value);
                  saveScene(value);
                }}
              />
            </PixelWindow>
          ))}
        </div>
        {menu && (
          <nav className="start-menu" aria-label="Start menu">
            <div className="start-profile">
              <PixelIcon id="about" size={38} />
              <div>
                <strong>{profile.name}</strong>
                <span>{profile.role}</span>
              </div>
            </div>
            {apps.map((a) => (
                <button key={a.id} onClick={() => open(a.id)}>
                  <PixelIcon id={a.id} size={24} />
                  <span>{a.name}</span>
                </button>
              ))}
            <div className="start-footer">
              <span>{profile.name} / portfolio</span>
            </div>
          </nav>
        )}
        {calendar && (
          <div className="calendar-popover">
            <span className="eyebrow">A GOOD DAY TO CREATE</span>
            <h3>{month}</h3>
            <div className="calendar-grid">
              {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
                <strong key={"d" + i}>{d}</strong>
              ))}
              {Array.from({ length: firstDay }, (_, i) => (
                <span key={"blank" + i} />
              ))}
              {Array.from({ length: days }, (_, i) => (
                <span key={i} className={i + 1 === day ? "today" : ""}>
                  {i + 1}
                </span>
              ))}
            </div>
            <p>
              Local time · {Intl.DateTimeFormat().resolvedOptions().timeZone}
            </p>
          </div>
        )}
        {context && (
          <div
            className="desktop-context"
            style={{ left: context.x, top: context.y }}
          >
            <span className="eyebrow">DESKTOP</span>
            <button onClick={() => open("about")}>About this developer</button>
            <button onClick={() => open("projects")}>Explore projects</button>
            <button
              onClick={() => {
                setWindows((ws) => ws.map((w) => ({ ...w, minimized: true })));
                setContext(null);
              }}
            >
              Show desktop
            </button>
            <button onClick={() => { setResetIcons(value => value + 1); setContext(null); notify('Desktop icons reset to their original positions.'); }}>Reset icon positions</button>
            <button onClick={() => open("settings")}>Personalize…</button>
          </div>
        )}
        {toast && (
          <div className="notification" role="status">
            <PixelIcon id="logo" size={24} />
            <span>{toast}</span>
            <button
              aria-label="Dismiss notification"
              onClick={() => setToast("")}
            >
              <X size={16} />
            </button>
          </div>
        )}
        <footer className="taskbar">
          <button
            className={`start-button ${menu ? "pressed" : ""}`}
            onClick={() => setMenu(!menu)}
            aria-expanded={menu}
            aria-label="Open start menu"
          >
            <PixelIcon id="logo" size={24} />
            <span>Start</span>
            <ChevronRight size={12} />
          </button>
          <div className="taskbar-divider" />
          <div className="taskbar-apps">
            {windows
              .filter((w) => !w.closing)
              .map((w) => (
                <button
                  key={w.id}
                  className={`taskbar-app ${active === w.id ? "current" : ""} ${w.minimized ? "is-minimized" : ""}`}
                  onClick={() => {
                    if (active === w.id) patch(w.id, { minimized: true });
                    else patch(w.id, { minimized: false, z: ++topZ.current });
                  }}
                  aria-label={`${w.minimized ? "Restore" : "Switch to"} ${appName(w.id)}`}
                  title={appName(w.id)}
                  aria-pressed={active === w.id}
                >
                  <PixelIcon id={w.id} size={22} />
                  <span>{appName(w.id)}</span>
                  {active === w.id && <i />}
                </button>
              ))}
          </div>
          <div className="taskbar-note">
            crafted with curiosity <span>✦</span>
          </div>
          <div className="system-tray">
            <button
              aria-label={night ? "Switch to daytime" : "Switch to night"}
              title={night ? "Switch to daytime" : "Switch to night"}
              aria-pressed={night}
              onClick={() => setNight(!night)}
            >
              {night ? <Moon size={17} /> : <Sun size={18} />}
            </button>
            <button
              aria-label={
                sound ? "Mute interface sounds" : "Enable interface sounds"
              }
              onClick={() => setSound(!sound)}
              title={sound ? "Mute interface sounds" : "Enable interface sounds"}
              aria-pressed={sound}
            >
              {sound ? <Volume2 size={17} /> : <VolumeX size={17} />}
            </button>
            <Wifi size={17} aria-label="Local portfolio" />
            <button
              className="clock"
              onClick={() => setCalendar(!calendar)}
              aria-label="Open calendar"
              aria-expanded={calendar}
            >
              <strong>
                {time?.toLocaleTimeString("en-US", {
                  hour: "2-digit",
                  minute: "2-digit",
                  hour12: false,
                }) ?? "--:--"}
              </strong>
              <span>
                {time?.toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                }) ?? "…"}
              </span>
            </button>
            <button
              className="show-desktop"
              aria-label="Show desktop"
              title="Show desktop"
              onClick={() =>
                setWindows((ws) => ws.map((w) => ({ ...w, minimized: true })))
              }
            />
          </div>
        </footer>
      </div>
    </main>
  );
}
