import type { AppId } from "@/lib/portfolio";
export default function PixelIcon({
  id,
  size = 48,
}: {
  id: AppId | "logo";
  size?: number;
}) {
  const paths: Record<string, React.ReactNode> = {
    browser: <><path fill="#85c9dc" d="M6 2h12v2h3v3h2v10h-2v3h-3v2H6v-2H3v-3H1V7h2V4h3z"/><path fill="#315b79" d="M10 2h2v20h-2zM2 10h20v2H2zM5 5h14v2H5zM5 16h14v2H5z"/><path fill="#e0f5eb" d="M15 12h3v3h3v2h-3v4h-2v-5h-1z"/></>,
    snake: <><path fill="#abd787" d="M3 4h12v3H6v4h12v10H7v-3h8v-4H3z"/><path fill="#263c39" d="M11 4h1v1h-1z"/><path fill="#ef7a76" d="M18 3h4v4h-4z"/><path fill="#cee4a1" d="M20 1h1v2h-1z"/></>,
    logo: (
      <>
        <text x="12" y="16" textAnchor="middle" fill="#edf0ee" fontFamily="monospace" fontWeight="700" fontSize="12">SY</text>
      </>
    ),
    about: (
      <>
        <path fill="#baa0dd" d="M3 3h18v18H3z" />
        <path fill="#e9c19f" d="M8 5h8v9H8z" />
        <path
          fill="#383445"
          d="M7 5h10v4H7zM8 4h8v2H8zM9 10h1v2H9zM14 10h1v2h-1z"
        />
        <path fill="#444354" d="M6 16h12v5H6zM9 14h6v3H9z" />
        <path fill="#f4dfba" d="M10 14h4v3h-4z" />
      </>
    ),
    projects: (
      <>
        <path fill="#a48142" d="M2 5h9l2 3h9v13H2z" />
        <path fill="#f2d583" d="M2 9h20v12H2z" />
        <path fill="#ffedb5" d="M3 10h18v2H3z" />
      </>
    ),
    resume: (
      <>
        <path fill="#8ba6b5" d="M6 3h11l4 4v16H6z" />
        <path fill="#f5ecd7" d="M4 1h11l4 4v16H4z" />
        <path
          fill="#b7c5c9"
          d="M15 1v5h4M7 8h9v1H7zM7 11h9v1H7zM7 14h7v1H7zM7 17h5v1H7z"
        />
      </>
    ),
    skills: (
      <>
        <path
          fill="#526846"
          d="M5 3h14v18H5zM2 6h3v2H2zM2 11h3v2H2zM2 16h3v2H2zM19 6h3v2h-3zM19 11h3v2h-3zM19 16h3v2h-3z"
        />
        <path fill="#bed58e" d="M7 5h10v14H7z" />
        <path fill="#546949" d="M10 8h4v8h-4zM8 10h8v4H8z" />
      </>
    ),
    experience: (
      <>
        <path fill="#9d7654" d="M8 3h8v5h-2V5h-4v3H8zM2 8h20v13H2z" />
        <path fill="#e1b489" d="M3 8h18v7H3z" />
        <path fill="#f6d8a5" d="M10 13h4v4h-4z" />
      </>
    ),
    education: (
      <>
        <path
          fill="#b0aad8"
          d="M2 8h4V6h5V4h2v2h5v2h4v3h-4v2h-5v2h-2v-2H6v-2H2z"
        />
        <path
          fill="#8581b2"
          d="M6 13h3v3h6v-3h3v5h-3v2H9v-2H6zM21 11h1v7h-1z"
        />
      </>
    ),
    github: (
      <>
        <path fill="#39424b" d="M2 3h20v18H2z" />
        <path fill="#c8e4b1" d="M5 7h2v2h2v2H7v2H5v-2h2V9H5zM11 13h6v2h-6z" />
        <path fill="#839b9f" d="M3 4h18v1H3z" />
      </>
    ),
    contact: (
      <>
        <path fill="#9d727f" d="M2 6h20v15H2z" />
        <path fill="#eed5be" d="M2 5h20v14H2z" />
        <path
          fill="#c58b96"
          d="M3 6h3v2h3v2h6V8h3V6h3v2h-3v2h-3v2H9v-2H6V8H3zM3 17h3v-2h3v-2H7v2H3zM21 17h-3v-2h-3v-2h2v2h4z"
        />
      </>
    ),
    settings: (
      <>
        <path
          fill="#a8bbc6"
          d="M9 2h6v3h3v3h4v7h-4v3h-3v4H9v-4H6v-3H2V8h4V5h3z"
        />
        <path fill="#556877" d="M9 8h6v7H9z" />
        <path fill="#d1dce1" d="M10 9h4v4h-4z" />
      </>
    ),
    trash: (
      <>
        <path fill="#aec6b5" d="M6 7h13v14H6zM4 4h17v3H4zM9 2h7v2H9z" />
        <path fill="#607d70" d="M9 9h2v9H9zM14 9h2v9h-2z" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="pixel-icon"
    >
      {paths[id]}
    </svg>
  );
}
