import { sourceProfile } from "@/lib/source-profile";
export default function SourceSummary() {
  return (
    <div className="source-summary">
      <div>
        <span>LANGUAGES</span>
        <p>{sourceProfile.languages.join(" / ") || "Awaiting profile"}</p>
      </div>
      {sourceProfile.contributions && <div>
        <span>CONTRIBUTIONS</span>
        <p>
          {sourceProfile.contributions
            ? `${sourceProfile.contributions.count} · ${sourceProfile.contributions.period}`
            : "Not connected"}
        </p>
      </div>}
      <div className="source-repositories">
        <span>SELECTED REPOSITORIES</span>
        {sourceProfile.repositories.length ? (
          sourceProfile.repositories.map((r) => (
            <a href={r.url} target="_blank" rel="noreferrer" key={r.url}>
              <strong>{r.name} ↗</strong>
              <p>{r.description}</p>
              <small>{r.language}</small>
            </a>
          ))
        ) : (
          <p>No repositories connected yet.</p>
        )}
      </div>
    </div>
  );
}
