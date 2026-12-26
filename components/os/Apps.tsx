"use client";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ArrowLeft,
  Download,
  Send,
  ExternalLink,
  MapPin,
  Code2,
  Heart,
} from "lucide-react";
import {
  profile,
  projects,
  skillGroups,
  experience,
  education,
  type AppId,
} from "@/lib/portfolio";
import PixelIcon from "./PixelIcon";
import { Switch } from "@/components/ui/switch";
import SourceSummary from "./SourceSummary";
import { themes, type ThemeId } from "@/lib/theme";
import { scenes, type SceneId } from "@/lib/scenes";
type Props = {
  open: (id: AppId) => void;
  notify: (text: string) => void;
  night: boolean;
  setNight: (v: boolean) => void;
  motion: boolean;
  motionOverride: boolean;
  setMotion: (v: boolean) => void;
  ambience: { enabled: boolean; toggle: (v: boolean) => void; volume: number; setVolume: (v: number) => void };
  sound: boolean;
  setSound: (v: boolean) => void;
  theme: ThemeId;
  setTheme: (v: ThemeId) => void;
  scene: SceneId;
  setScene: (v: SceneId) => void;
};
export function AboutApp({ open }: Pick<Props, "open">) {
  return (
    <div className="about-app">
      <div className="intro-top">
        <span className="availability">
          <i />
          {profile.availability}
        </span>
      </div>
      <div className="about-hero">
        <div>
          <h1>
            I'm {profile.firstName}
            <span className="lime-dot">.</span>
            <br />
            <span className="role">{profile.role}</span>
          </h1>
          <div className="intro-text">
            {profile.introductionParts.map((part) => (
              <p key={part}>{part}</p>
            ))}
          </div>
        </div>
        <div className="avatar-wrap">
          <div className="avatar">
            <PixelIcon id="about" size={116} />
          </div>
          <span className="avatar-caption">SUAN YEE AUNG</span>
          <div className="avatar-spark">✦</div>
        </div>
      </div>
      <div className="about-meta">
        {profile.location && <span>
          <MapPin size={14} />
          {profile.location}
        </span>}
        <span>
          <Code2 size={14} />
          {profile.focus}
        </span>
      </div>
      <div className="about-actions">
        <button className="primary-btn" onClick={() => open("projects")}>
          Explore my work <ArrowUpRight size={17} />
        </button>
        <button className="secondary-btn" onClick={() => open("contact")}>
          Let’s talk <Send size={15} />
        </button>
      </div>
      <div className="about-bottom">
        <span>
          <Heart size={13} /> Java applications & backend projects
        </span>
      </div>
    </div>
  );
}
export function ProjectApp({ open }: Pick<Props, "open">) {
  const [selected, setSelected] = useState<string | null>(null);
  const p = projects.find((p) => p.id === selected);
  return (
    <div className="app-padding projects-app">
      {p ? (
        <>
          <button className="text-button" onClick={() => setSelected(null)}>
            <ArrowLeft size={14} /> All applications
          </button>
          <div className="project-detail-head">
            <div className="project-mark" style={{ background: p.color }}>
              {p.logo ? (
                <img
                  className="project-art"
                  src={p.logo}
                  alt={p.name + " logo"}
                />
              ) : (
                p.icon
              )}
            </div>
            <div>
              <span className="eyebrow">
                {p.category} / {p.year}
              </span>
              <h2>{p.name}</h2>
            </div>
          </div>
          <p>{p.description}</p>
          {p.screenshot && (
            <img
              className="project-screenshot"
              src={p.screenshot}
              alt={p.name + " application screenshot"}
            />
          )}
          <div className="tags">
            {p.tech.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <ul className="project-highlights">{p.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
          <div className="about-actions">
            {p.live && (
              <a
                className="primary-btn"
                href={p.live}
                target="_blank"
                rel="noreferrer"
              >
                Live website <ExternalLink size={15} />
              </a>
            )}
            {p.github ? (
              <a
                className="secondary-btn"
                href={p.github}
                target="_blank"
                rel="noreferrer"
              >
                Source code
              </a>
            ) : (
              <a className="secondary-btn" href={profile.github} target="_blank" rel="noreferrer">Browse my GitHub</a>
            )}
          </div>
        </>
      ) : (
        <>
          <div className="app-heading">
            <div>
              <h2>
                Selected work<span className="lime-dot">.</span>
              </h2>
            </div>
            <span className="count-badge">{String(projects.length).padStart(2, '0')} APPS</span>
          </div>
          <p className="subtext">
            A few things I’ve built, explored, and brought to life.
          </p>
          <div className="project-list">
            {projects.map((p) => (
              <button
                className="project-row"
                key={p.id}
                onClick={() => setSelected(p.id)}
              >
                <div className="project-cartridge">
                  <div style={{ background: p.color }}>
                    {p.logo ? (
                      <img
                        className="project-art"
                        src={p.logo}
                        alt={p.name + " logo"}
                      />
                    ) : (
                      p.icon
                    )}
                  </div>
                  <span>{p.year}</span>
                </div>
                <div className="project-info">
                  <span className="eyebrow">
                    {p.category}
                  </span>
                  <h3>{p.name}</h3>
                  <p>{p.description.split(".")[0]}.</p>
                  <div className="tags">
                    {p.tech.slice(0, 2).map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>
                <ArrowUpRight size={19} />
              </button>
            ))}
          </div>
          <div className="app-footnote">
            {projects.length} installed applications · Select an app to explore
          </div>
        </>
      )}
    </div>
  );
}
export function SkillsApp() {
  return (
    <div className="app-padding">
      <h2>My developer toolkit.</h2>
      <p className="subtext">
        The modules I reach for to turn ideas into working software.
      </p>
      {skillGroups.map((g, i) => (
        <section className="skill-group" key={g.name}>
          <div className="section-line">
            <h3>
              0{i + 1} / {g.name}
            </h3>
            <span>{g.label}</span>
          </div>
          <div className="skill-grid">
            {g.items.map((s) => (
              <div className="skill-package" key={s}>
                <span className="package-symbol">{["{ }", "</>", "⌘", "+"][i % 4]}</span>
                <div>
                  <strong>{s}</strong>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
      <p className="app-footnote">
        Skills from my professional work, training, and personal projects.
      </p>
    </div>
  );
}
function Timeline({ items }: { items: typeof experience }) {
  return (
    <div className="timeline">
      {items.map((e) => (
        <section key={e.title}>
          <span className="eyebrow">{e.date}</span>
          <h3>{e.title}</h3>
          <strong>{e.place}</strong>
          <p>{e.description}</p>
        </section>
      ))}
    </div>
  );
}
export function ResumeApp({
  section = "resume",
}: {
  section?: "resume" | "education" | "experience";
}) {
  const download = () => {
    const a = document.createElement("a");
    a.href = profile.cv;
    a.download = "Suan_Yee_Aung_CV.docx";
    a.click();
  };
  return (
    <div className="app-padding resume-app">
      <div className="app-heading">
        <div>
          <h2>
            {section === "resume"
              ? "Curriculum vitae."
              : section === "education"
                ? "Always a student."
                : "Learning by building."}
          </h2>
        </div>
        {section === "resume" && (
          <button
            className="icon-button download-btn"
            onClick={download}
            title="Download CV as Word document"
            aria-label="Download CV"
          >
            <Download size={18} />
          </button>
        )}
      </div>
      {section === "resume" && (
        <div className="resume-profile">
          <h3>{profile.name}</h3>
          <p>
            {profile.role} · {profile.focus}
          </p>
          <div className="resume-intro">
            {profile.introductionParts.map((part) => (
              <p key={part}>{part}</p>
            ))}
          </div>
          <button className="secondary-btn" onClick={download}>
            <Download size={15} /> Download CV (.docx)
          </button>
        </div>
      )}
      {section !== "education" && (
        <>
          <h3 className="resume-heading">Work experience</h3>
          <Timeline items={experience} />
        </>
      )}
      {section !== "experience" && (
        <>
          <h3 className="resume-heading">Education & examinations</h3>
          <Timeline items={education} />
        </>
      )}
      {section === "resume" && (
        <>
          <h3 className="resume-heading">Technical skills</h3>
          {skillGroups.map(g => <p key={g.name}><strong>{g.name}:</strong> {g.items.join(" · ")}</p>)}
          <h3 className="resume-heading">Selected projects</h3>
          {projects.map(p => <section key={p.id} className="resume-project"><h4>{p.name}</h4><p>{p.description}</p><ul className="project-highlights">{p.details.map(d => <li key={d}>{d}</li>)}</ul></section>)}
          <h3 className="resume-heading">Contact</h3>
          <div className="resume-contact"><a href={`mailto:${profile.email}`}>{profile.email}</a><a href="tel:+959442502737">{profile.phone}</a><a href={profile.github} target="_blank" rel="noreferrer">GitHub / Suan-Yee</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn / Suan Yee Aung</a></div>
        </>
      )}
    </div>
  );
}
export function GithubApp({ open, notify }: Pick<Props, "open" | "notify">) {
  const [history, setHistory] = useState<string[]>([
    "Suan Yee Aung — source terminal",
    "Type “help” to see what you can do.",
  ]);
  const [command, setCommand] = useState("");
  const run = (e: React.FormEvent) => {
    e.preventDefault();
    const c = command.trim().toLowerCase();
    let result = "";
    if (c === "clear") {
      setHistory([]);
      setCommand("");
      return;
    }
    if (c === "help")
      result =
        "Available commands: whoami, projects, skills, github, coffee, clear";
    else if (c === "whoami")
      result = `${profile.name} — ${profile.role}. Curious by default.`;
    else if (c === "projects" || c === "skills") {
      open(c);
      result = `Launching ${c}…`;
    } else if (c === "github")
      result =
        profile.github ||
        "GitHub profile has not been connected yet. Add your URL in lib/portfolio.ts.";
    else if (c === "coffee") {
      result = "☕ Coffee compiled successfully. Creativity +10.";
      notify("Achievement unlocked: caffeinated developer ☕");
    } else result = `Command not found: ${c}. Try “help”.`;
    setHistory((h) => [...h, `visitor@suan-yee:~ $ ${command}`, result]);
    setCommand("");
  };
  return (
    <div className="terminal-app">
      <div className="terminal-status">
        <span>● source control</span>
        <span>LOCAL SESSION</span>
      </div>
      <h2>Let’s look under the hood.</h2>
      <p>Open source. Open possibilities.</p>
      {profile.github ? (
        <a href={profile.github} target="_blank" rel="noreferrer">
          View GitHub profile ↗
        </a>
      ) : (
        <div className="terminal-note">
          GitHub is not connected. Add your profile URL to connect visitors to
          your repositories and contributions.
        </div>
      )}
      <SourceSummary />
      <div className="terminal-history" aria-live="polite">
        {history.map((l, i) => (
          <div key={i}>{l}</div>
        ))}
      </div>
      <form onSubmit={run} className="terminal-input">
        <label htmlFor="terminal-command">visitor@suan-yee:~ $</label>
        <input
          id="terminal-command"
          autoComplete="off"
          spellCheck={false}
          value={command}
          onChange={(e) => setCommand(e.target.value)}
          placeholder="help"
        />
        <button type="submit" aria-label="Run command">
          ↵
        </button>
      </form>
    </div>
  );
}
export function ContactApp({ notify }: Pick<Props, "notify">) {
  const [sent, setSent] = useState(false);
  return (
    <div className="app-padding contact-app">
      <h2>
        Let’s make something
        <br />
        worth making.
      </h2>
      <p className="subtext">
        A project, an opportunity, or just a hello — I’d love to hear from you.
      </p>
      <div className="contact-links">
        {[
          ["Email", profile.email ? `mailto:${profile.email}` : ""],
          ["LinkedIn", profile.linkedin],
          ["GitHub", profile.github],
        ].map(([name, link]) =>
          link ? (
            <a key={name} href={link} target="_blank" rel="noreferrer">
              {name}
              <ArrowUpRight size={15} />
            </a>
          ) : (
            <span key={name}>
              {name}
              <small>Not configured</small>
            </span>
          ),
        )}
      </div>
      <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a>
      {!profile.email && <p className="contact-unavailable" id="contact-unavailable">Contact is not connected yet. Message drafts will be available once an email address is added.</p>}
      <form
        aria-describedby={!profile.email ? "contact-unavailable" : undefined}
        onSubmit={(e) => {
          e.preventDefault();
          if (!profile.email) {
            notify(
              "Add your email address in the portfolio data to enable contact.",
            );
            return;
          }
          const d = new FormData(e.currentTarget);
          location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Portfolio message from ${d.get("name")}`)}&body=${encodeURIComponent(`${d.get("message")}\n\nFrom: ${d.get("name")} <${d.get("email")}>`)}`;
          setSent(true);
        }}
      >
        <div className="form-row">
          <label>
            Your name
            <input name="name" autoComplete="name" disabled={!profile.email} required placeholder="Ada Lovelace" />
          </label>
          <label>
            Email address
            <input
              name="email"
              autoComplete="email"
              disabled={!profile.email}
              type="email"
              required
              placeholder="ada@example.com"
            />
          </label>
        </div>
        <label>
          Your message
          <textarea
            name="message"
            disabled={!profile.email}
            required
            rows={4}
            placeholder={`Hello ${profile.firstName}, I have an idea…`}
          />
        </label>
        <button className="primary-btn" type="submit" disabled={!profile.email}>
          Open email draft <Send size={15} />
        </button>
        <p className="form-help">
          {sent
            ? "Your email app was requested. Send your message there."
            : profile.email
              ? "Opens your email app with a draft."
              : "Demo mode · Add your email to enable message drafts."}
        </p>
      </form>
    </div>
  );
}
export function SettingsApp(p: Props) {
  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);
  return (
    <div className="app-padding">
      <h2>System preferences.</h2>
      <p className="subtext">A little desktop, just the way you like it.</p>
      <div className="theme-setting scene-setting">
        <h3>Background scene</h3>
        <p>Choose the living wallpaper. Night sky still switches the selected scene between day and night.</p>
        <div className="scene-picker" role="group" aria-label="Background scene">
          {scenes.map((item) => (
            <button
              key={item.id}
              type="button"
              className="scene-choice"
              aria-pressed={p.scene === item.id}
              onClick={() => p.setScene(item.id)}
            >
              <img
                src={p.night ? item.thumbNight : item.thumbDay}
                alt=""
                width={320}
                height={180}
              />
              <strong>{item.name}</strong>
            </button>
          ))}
        </div>
      </div>
      <div className="theme-setting">
        <h3>Color theme</h3>
        <p>Choose Classic, A · Cool, or B · Neutral. This stays on this device.</p>
        <div className="theme-picker" role="group" aria-label="Color theme">
          {themes.map((item) => (
            <button
              key={item.id}
              type="button"
              className="theme-choice"
              aria-pressed={p.theme === item.id}
              onClick={() => p.setTheme(item.id)}
            >
              <span className="theme-swatches" aria-hidden="true">
                {item.swatch.map((color) => (
                  <i key={color} style={{ background: color }} />
                ))}
              </span>
              <strong>{item.name}</strong>
            </button>
          ))}
        </div>
      </div>
      {[
        {
          label: "Night sky",
          desc: "Switch the selected background between its night and daytime version.",
          v: p.night,
          set: p.setNight,
        },
        {
          label: "Living wallpaper",
          desc: reducedMotion && !p.motionOverride ? "Reduced motion is enabled on your device. Turn on to animate this wallpaper." : "Water, birds, clouds, lights, and other small motion on the selected scene.",
          v: p.motion && (!reducedMotion || p.motionOverride),
          set: p.setMotion,
        },
        {
          label: "Lakeside ambience",
          desc: "Soft water and breeze, with daytime birds or nighttime crickets.",
          v: p.ambience.enabled,
          set: p.ambience.toggle,
        },
        {
          label: "Interface sounds",
          desc: "A soft chime when you open an application.",
          v: p.sound,
          set: p.setSound,
        },
      ].map((s) => (
        <div className="setting-row" key={s.label}>
          <div>
            <h3>{s.label}</h3>
            <p>{s.desc}</p>
          </div>
          <Switch
            checked={s.v}
            onCheckedChange={s.set}
            aria-label={s.label}
            className="os-switch"
          />
        </div>
      ))}
      <div className="setting-row">
        <div><h3><label htmlFor="ambient-volume">Ambience volume</label></h3><p>{p.ambience.volume}% · Sound starts only when you switch it on.</p></div>
        <input id="ambient-volume" type="range" min="0" max="100" step="1" value={p.ambience.volume} onChange={e => p.ambience.setVolume(Number(e.target.value))} style={{ width: "120px", maxWidth: "40%", accentColor: "#567955" }} />
      </div>
      <div className="system-info">
        <PixelIcon id="logo" size={34} />
        <div>
          <strong>{profile.name}</strong>
          <p>Personal portfolio</p>
        </div>
      </div>
      <p className="app-footnote">
        Preferences stay on this device. Wallpaper motion is reduced by default when your device requests it; turning it on here overrides that preference for this wallpaper only.
      </p>
    </div>
  );
}
import BrowserApp from "./BrowserApp";
import SnakeApp from "./SnakeApp";
export function Application({ id, ...p }: Props & { id: AppId }) {
  switch (id) {
    case "browser": return <BrowserApp />;
    case "snake": return <SnakeApp />;
    case "about":
      return <AboutApp open={p.open} />;
    case "projects":
      return <ProjectApp open={p.open} />;
    case "skills":
      return <SkillsApp />;
    case "resume":
    case "experience":
    case "education":
      return <ResumeApp section={id} />;
    case "github":
      return <GithubApp open={p.open} notify={p.notify} />;
    case "contact":
      return <ContactApp notify={p.notify} />;
    case "settings":
      return <SettingsApp {...p} />;
    case "trash":
      return (
        <div className="empty-bin">
          <PixelIcon id="trash" size={64} />
          <h2>A fresh start.</h2>
          <p>
            No abandoned ideas here.
            <br />
            Just a suspicious number of untitled files.
          </p>
          <button
            className="secondary-btn"
            onClick={() =>
              p.notify("You found it: final_final_v7_REAL_final.zip ✨")
            }
          >
            Look a little closer
          </button>
        </div>
      );
  }
}
