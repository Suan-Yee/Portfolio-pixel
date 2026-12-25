"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, RotateCw, House, Star, Globe, ExternalLink, Search, Clock } from "lucide-react";
import { showcaseSites, resolveDestination, routeUrl, searchSites, type ShowcaseSite } from "@/lib/showcase";

type Page = { url: string; query: string };
const HOME: Page = { url: "", query: "" };
export default function BrowserApp() {
  const root = useRef<HTMLDivElement>(null);
  const [history, setHistory] = useState<Page[]>([HOME]);
  const [index, setIndex] = useState(0);
  const [address, setAddress] = useState("");
  const [notice, setNotice] = useState("");
  const [reload, setReload] = useState(0);
  const [frameState, setFrameState] = useState<"loading" | "loaded" | "slow">("loading");
  const [tab, setTab] = useState<"all" | "saved" | "recent">("all");
  const [saved, setSaved] = useState<string[]>(["github", "linkedin"]);
  const [recent, setRecent] = useState<string[]>([]);
  const page = history[index];
  const current = resolveDestination(page.url);
  useEffect(() => { const body = root.current?.closest(".window-body"); if (body) body.scrollTop = 0; }, [index]);
  useEffect(() => {
    setFrameState("loading");
    if (!page.url) return;
    const timeout = setTimeout(() => setFrameState(s => s === "loading" ? "slow" : s), 12000);
    return () => clearTimeout(timeout);
  }, [page.url, reload]);
  function showCollection() { setTab("all"); visit(HOME); }

  useEffect(() => {
    try {
      const data = JSON.parse(localStorage.getItem("pixel-browser-v1") || "null");
      if (data && Array.isArray(data.saved)) setSaved(data.saved.filter((id: unknown) => showcaseSites.some(s => s.id === id)));
      if (data && Array.isArray(data.recent)) setRecent(data.recent.filter((url: unknown) => typeof url === "string" && resolveDestination(url)).slice(0, 12));
    } catch { /* Optional local history. */ }
  }, []);
  function persist(nextSaved: string[], nextRecent: string[]) {
    try { localStorage.setItem("pixel-browser-v1", JSON.stringify({ saved: nextSaved, recent: nextRecent })); } catch {}
  }
  function visit(next: Page) {
    if (next.url && !resolveDestination(next.url)) { setNotice("Choose a listed project or one of its declared routes."); return; }
    setHistory([...history.slice(0, index + 1), next]); setIndex(index + 1);
    setAddress(next.url || next.query); setNotice("");
    if (next.url) { const items = [next.url, ...recent.filter(u => u !== next.url)].slice(0, 12); setRecent(items); persist(saved, items); }
  }
  function move(delta: number) { const i = index + delta; setIndex(i); setAddress(history[i].url || history[i].query); setNotice(""); }
  function toggleSaved(id: string) { const items = saved.includes(id) ? saved.filter(s => s !== id) : [...saved, id]; setSaved(items); persist(items, recent); }
  function openSite(site: ShowcaseSite) { const url = routeUrl(site, site.routes[0]?.path || site.url); if (url) visit({ url, query: "" }); }
  const matches = searchSites(page.query).filter(s => tab !== "saved" || saved.includes(s.id));
  return <div className="showcase-browser" ref={root}>
    <div className="browser-toolbar">
      <button title="Back" aria-label="Back" disabled={!index} onClick={() => move(-1)}><ArrowLeft size={16}/></button>
      <button title="Forward" aria-label="Forward" disabled={index === history.length - 1} onClick={() => move(1)}><ArrowRight size={16}/></button>
      <button title="Reload selected route" aria-label="Reload selected route" onClick={() => { setReload(r => r + 1); setNotice(current ? "" : "Collection refreshed."); }}><RotateCw size={15}/></button>
      <button title="Browser home" aria-label="Browser home" onClick={() => { setTab("all"); visit(HOME); }}><House size={16}/></button>
      <form onSubmit={e => {
        e.preventDefault(); const value = address.trim();
        if (!value) { visit(HOME); return; }
        const candidate = /^[\w.-]+\.[a-z]{2,}(?:[/:?#]|$)/i.test(value) ? `https://${value}` : value;
        if (/^[a-z][a-z\d+.-]*:/i.test(candidate) || candidate.startsWith("//")) {
          const result = resolveDestination(candidate);
          if (result) visit({ url: result.url, query: "" });
          else setNotice("This address is outside the collection. Search a project name or use a listed route.");
        } else { setTab("all"); visit({ url: "", query: value }); }
      }}>
        <Search size={14}/><input aria-label="Search collection or enter a listed address" placeholder="Search sites or enter a listed address" value={address} onChange={e => setAddress(e.target.value)}/>
      </form>
      {current && <button aria-label={saved.includes(current.site.id) ? "Unsave site" : "Save site"} onClick={() => toggleSaved(current.site.id)}><Star size={16} fill={saved.includes(current.site.id) ? "currentColor" : "none"}/></button>}
    </div>
    {notice && <p className="browser-notice" role="status">{notice}</p>}
    {current ? <div className="browser-site">
      <div className="browser-routebar"><strong>{current.site.name}</strong>
        <select aria-label="Project route" value={current.url} onChange={e => visit({ url: e.target.value, query: "" })}>
          {current.site.routes.map(r => { const url = routeUrl(current.site, r.path); return url && <option key={url} value={url}>{r.name}</option>; })}
        </select>
        <a href={current.url} target="_blank" rel="noopener noreferrer">Open externally <ExternalLink size={14}/></a>
      </div>
      {current.site.mode === "external" ? <div className="browser-external"><Globe size={44}/><span className="eyebrow">{current.site.example ? "EXAMPLE WEBSITE" : "LINKED WEBSITE"}</span><h2>{current.site.name}</h2><p>This website opens in a separate tab. Its regular pages cannot be shown reliably inside this window.</p><a className="primary-btn" href={current.url} target="_blank" rel="noopener noreferrer">Open {current.site.name} <ExternalLink size={15}/></a><small>Once opened externally, the website controls its own navigation.</small></div>
      : <><p className="browser-embed-note">Some websites limit embedded browsing. You can open this page externally at any time.</p>{frameState !== "loaded" && <p className="browser-load-state" role="status">{frameState === "loading" ? "Loading website…" : "Taking longer than expected. Try Reload or Open externally."}</p>}<iframe onLoad={() => setFrameState("loaded")} onError={() => setFrameState("slow")} key={`${current.url}-${reload}`} src={current.url} title={`${current.site.name} — ${current.route.name}`} sandbox="allow-scripts allow-same-origin allow-forms" referrerPolicy="no-referrer"/></>}
    </div> : <div className="browser-home">
      <div className="browser-heading"><div><span className="eyebrow">A LITTLE CORNER OF THE INTERNET</span><h2>Discover the collection<span>.</span></h2></div><Globe size={33}/></div>
      <p>Projects, favorite views, and places worth revisiting. Search stays within this collection.</p>
      <nav className="browser-tabs" aria-label="Collection views">{([["all", "Collection", Globe], ["saved", "Saved sites", Star], ["recent", "Recent visits", Clock]] as const).map(([id, label, Icon]) => <button key={id} aria-pressed={tab === id} onClick={() => setTab(id)}><Icon size={14}/>{label}</button>)}</nav>
      {tab === "recent" ? <div className="browser-recents">{recent.length ? <><button className="browser-clear" onClick={() => { setRecent([]); persist(saved, []); }}>Clear recent visits</button>{recent.map(url => { const item = resolveDestination(url)!; return <button key={url} onClick={() => visit({ url, query: "" })}><Clock size={17}/><span><strong>{item.site.name} / {item.route.name}</strong><small>{url}</small></span><ArrowRight size={15}/></button>; })}</> : <div className="browser-empty"><strong>No recent visits</strong><p>Sites you open will appear here.</p><button className="secondary-btn" onClick={showCollection}>Browse collection</button></div>}</div>
      : <>{page.query && <p className="browser-results">{matches.length} results for “{page.query}”</p>}<div className="browser-cards">{matches.map(site => <article key={site.id}><div className="browser-card-top"><span className="browser-site-icon">↗</span><button aria-pressed={saved.includes(site.id)} aria-label={`${saved.includes(site.id) ? "Unsave" : "Save"} ${site.name}`} onClick={() => toggleSaved(site.id)}><Star size={17} fill={saved.includes(site.id) ? "currentColor" : "none"}/></button></div><span className="eyebrow">{site.example ? "TEST LINK" : "PROJECT"}</span><h3>{site.name}</h3><p>{site.description}</p><button className="browser-card-open" onClick={() => openSite(site)}>Explore site <ArrowRight size={15}/></button></article>)}</div>{!matches.length && <div className="browser-empty"><strong>{tab === "saved" && !page.query ? "No saved sites yet" : "No matching sites"}</strong><p>{tab === "saved" && !page.query ? "Use the star on a site to keep it here." : "Try a different name or browse the collection."}</p><button className="secondary-btn" onClick={showCollection}>{page.query ? "Clear search" : "Browse collection"}</button></div>}</>}
      <p className="browser-footnote">Saved sites and recent visits stay on this device. Search is limited to my listed websites.</p>
    </div>}
  </div>;
}
