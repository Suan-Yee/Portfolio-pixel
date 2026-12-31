import type { AppId } from "@/lib/portfolio";
export default function PixelIcon({
  id,
  size = 48,
}: {
  id: AppId | "logo";
  size?: number;
}) {
  const paths: Record<string, React.ReactNode> = {
    browser: <><path fill="#1e2832" d="M9 2h6v1h-6zM7 3h2v1h-2zM15 3h2v1h-2zM6 4h1v1h-1zM17 4h1v1h-1zM5 5h1v1h-1zM18 5h1v1h-1zM4 6h1v1h-1zM19 6h1v1h-1zM3 7h1v1h-1zM20 7h1v1h-1zM3 8h1v1h-1zM20 8h1v1h-1zM2 9h1v1h-1zM21 9h1v1h-1zM2 10h1v1h-1zM21 10h1v1h-1zM2 11h1v1h-1zM21 11h1v1h-1zM2 12h1v1h-1zM21 12h1v1h-1zM2 13h1v1h-1zM21 13h1v1h-1zM2 14h1v1h-1zM21 14h1v1h-1zM3 15h1v1h-1zM20 15h1v1h-1zM3 16h1v1h-1zM20 16h1v1h-1zM4 17h1v1h-1zM19 17h1v1h-1zM5 18h1v1h-1zM18 18h1v1h-1zM6 19h1v1h-1zM17 19h1v1h-1zM7 20h2v1h-2zM15 20h2v1h-2zM9 21h6v1h-6z"/><path fill="#68b8ce" d="M9 3h2v1h-2zM13 3h2v1h-2zM7 4h4v1h-4zM13 4h4v1h-4zM6 5h5v1h-5zM13 5h5v1h-5zM5 6h6v1h-6zM13 6h6v1h-6zM4 8h7v1h-7zM13 8h7v1h-7zM3 9h8v1h-8zM13 9h8v1h-8zM3 10h8v1h-8zM13 10h8v1h-8zM3 13h8v1h-8zM13 13h8v1h-8zM3 14h8v1h-8zM13 14h8v1h-8zM4 15h7v1h-7zM13 15h7v1h-7zM5 17h6v1h-6zM13 17h6v1h-6zM6 18h5v1h-5zM13 18h5v1h-5zM7 19h4v1h-4zM13 19h4v1h-4zM9 20h2v1h-2zM13 20h2v1h-2z"/><path fill="#2a5876" d="M11 3h2v1h-2zM11 4h2v1h-2zM11 5h2v1h-2zM11 6h2v1h-2zM4 7h16v1h-16zM11 8h2v1h-2zM11 9h2v1h-2zM11 10h2v1h-2zM3 11h18v1h-18zM3 12h18v1h-18zM11 13h2v1h-2zM11 14h2v1h-2zM11 15h2v1h-2zM4 16h16v1h-16zM11 17h2v1h-2zM11 18h2v1h-2zM11 19h2v1h-2zM11 20h2v1h-2z"/></>,
    snake: <><path fill="#1e2832" d="M12 2h5v1h-5zM4 3h8v1h-8zM17 3h1v1h-1zM3 4h1v1h-1zM15 4h1v1h-1zM17 4h1v1h-1zM3 5h1v1h-1zM17 5h1v1h-1zM3 6h1v1h-1zM17 6h1v1h-1zM20 6h1v1h-1zM3 7h1v1h-1zM7 7h10v1h-10zM18 7h2v1h-2zM21 7h1v1h-1zM3 8h1v1h-1zM7 8h9v1h-9zM17 8h1v1h-1zM22 8h1v1h-1zM3 9h1v1h-1zM16 9h2v1h-2zM22 9h1v1h-1zM3 10h1v1h-1zM16 10h2v1h-2zM22 10h1v1h-1zM3 11h1v1h-1zM16 11h2v1h-2zM22 11h1v1h-1zM4 12h9v1h-9zM16 12h1v1h-1zM18 12h4v1h-4zM7 13h6v1h-6zM16 13h1v1h-1zM6 14h1v1h-1zM16 14h1v1h-1zM6 15h1v1h-1zM16 15h1v1h-1zM6 16h1v1h-1zM16 16h1v1h-1zM7 17h9v1h-9z"/><path fill="#84be60" d="M12 3h5v1h-5zM4 4h11v1h-11zM16 4h1v1h-1zM4 5h13v1h-13zM4 6h13v1h-13zM4 7h3v1h-3zM20 7h1v1h-1zM4 8h3v1h-3zM4 9h12v1h-12zM4 10h12v1h-12zM4 11h12v1h-12zM13 12h3v1h-3zM13 13h3v1h-3zM7 14h9v1h-9zM7 15h9v1h-9zM7 16h9v1h-9z"/><path fill="#e05c58" d="M18 8h4v1h-4zM18 9h4v1h-4zM18 10h4v1h-4zM18 11h4v1h-4z"/></>,
    logo: <><path fill="#1e2832" d="M6 7h3v1h-3zM13 7h1v1h-1zM17 7h1v1h-1zM5 8h1v1h-1zM9 8h1v1h-1zM12 8h1v1h-1zM14 8h1v1h-1zM16 8h1v1h-1zM18 8h1v1h-1zM4 9h1v1h-1zM6 9h3v1h-3zM10 9h1v1h-1zM12 9h1v1h-1zM14 9h1v1h-1zM16 9h1v1h-1zM18 9h1v1h-1zM4 10h1v1h-1zM6 10h4v1h-4zM13 10h1v1h-1zM15 10h1v1h-1zM17 10h1v1h-1zM5 11h1v1h-1zM9 11h1v1h-1zM14 11h1v1h-1zM16 11h1v1h-1zM5 12h4v1h-4zM10 12h1v1h-1zM14 12h1v1h-1zM16 12h1v1h-1zM4 13h1v1h-1zM6 13h3v1h-3zM10 13h1v1h-1zM14 13h1v1h-1zM16 13h1v1h-1zM5 14h1v1h-1zM9 14h1v1h-1zM14 14h1v1h-1zM16 14h1v1h-1zM6 15h3v1h-3zM15 15h1v1h-1z"/><path fill="#f6eede" d="M6 8h3v1h-3zM13 8h1v1h-1zM17 8h1v1h-1zM5 9h1v1h-1zM9 9h1v1h-1zM13 9h1v1h-1zM17 9h1v1h-1zM5 10h1v1h-1zM14 10h1v1h-1zM16 10h1v1h-1zM6 11h3v1h-3zM15 11h1v1h-1zM9 12h1v1h-1zM15 12h1v1h-1zM5 13h1v1h-1zM9 13h1v1h-1zM15 13h1v1h-1zM6 14h3v1h-3zM15 14h1v1h-1z"/></>,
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
    projects: <><path fill="#1e2832" d="M3 4h8v1h-8zM2 5h1v1h-1zM11 5h1v1h-1zM2 6h1v1h-1zM11 6h10v1h-10zM2 7h1v1h-1zM21 7h1v1h-1zM2 8h1v1h-1zM21 8h1v1h-1zM2 9h1v1h-1zM21 9h1v1h-1zM2 10h1v1h-1zM21 10h1v1h-1zM2 11h1v1h-1zM21 11h1v1h-1zM2 12h1v1h-1zM21 12h1v1h-1zM2 13h1v1h-1zM21 13h1v1h-1zM2 14h1v1h-1zM21 14h1v1h-1zM2 15h1v1h-1zM21 15h1v1h-1zM2 16h1v1h-1zM21 16h1v1h-1zM2 17h1v1h-1zM21 17h1v1h-1zM2 18h1v1h-1zM21 18h1v1h-1zM2 19h1v1h-1zM21 19h1v1h-1zM3 20h18v1h-18z"/><path fill="#ce9434" d="M3 5h8v1h-8zM3 6h8v1h-8zM3 7h18v1h-18zM3 8h2v1h-2zM19 8h2v1h-2zM3 9h2v1h-2zM19 9h2v1h-2z"/><path fill="#fff4d6" d="M5 8h14v1h-14zM5 9h14v1h-14z"/><path fill="#f0be4e" d="M3 10h1v1h-1zM20 10h1v1h-1zM3 11h18v1h-18zM3 12h18v1h-18zM3 13h18v1h-18zM3 14h18v1h-18zM3 15h18v1h-18zM3 16h18v1h-18zM3 17h18v1h-18zM3 18h18v1h-18zM3 19h18v1h-18z"/><path fill="#ffe296" d="M4 10h16v1h-16z"/></>,
    resume: <><path fill="#1e2832" d="M5 1h11v1h-11zM4 2h1v1h-1zM16 2h2v1h-2zM4 3h1v1h-1zM18 3h1v1h-1zM4 4h1v1h-1zM18 4h1v1h-1zM4 5h1v1h-1zM19 5h1v1h-1zM4 6h1v1h-1zM19 6h1v1h-1zM4 7h1v1h-1zM19 7h1v1h-1zM4 8h1v1h-1zM19 8h1v1h-1zM4 9h1v1h-1zM19 9h1v1h-1zM4 10h1v1h-1zM19 10h1v1h-1zM4 11h1v1h-1zM19 11h1v1h-1zM4 12h1v1h-1zM19 12h1v1h-1zM4 13h1v1h-1zM19 13h1v1h-1zM4 14h1v1h-1zM19 14h1v1h-1zM4 15h1v1h-1zM19 15h1v1h-1zM4 16h1v1h-1zM19 16h1v1h-1zM4 17h1v1h-1zM19 17h1v1h-1zM4 18h1v1h-1zM19 18h1v1h-1zM4 19h1v1h-1zM19 19h1v1h-1zM4 20h1v1h-1zM19 20h1v1h-1zM4 21h1v1h-1zM19 21h1v1h-1zM5 22h14v1h-14z"/><path fill="#f6eede" d="M5 2h11v1h-11zM5 3h10v1h-10zM5 4h10v1h-10zM5 5h10v1h-10zM18 5h1v1h-1zM5 6h3v1h-3zM13 6h6v1h-6zM5 7h3v1h-3zM13 7h6v1h-6zM5 8h14v1h-14zM5 9h14v1h-14zM5 10h3v1h-3zM16 10h3v1h-3zM5 11h14v1h-14zM5 12h14v1h-14zM5 13h3v1h-3zM16 13h3v1h-3zM5 14h14v1h-14zM5 15h14v1h-14zM5 16h3v1h-3zM14 16h5v1h-5zM5 17h14v1h-14zM5 18h14v1h-14zM5 19h3v1h-3zM12 19h7v1h-7zM5 20h14v1h-14zM5 21h14v1h-14z"/><path fill="#a8b4be" d="M15 3h3v1h-3zM15 4h3v1h-3zM15 5h3v1h-3zM8 10h8v1h-8zM8 13h8v1h-8zM8 16h6v1h-6zM8 19h4v1h-4z"/><path fill="#4e7eac" d="M8 6h5v1h-5zM8 7h5v1h-5z"/></>,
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
    experience: <><path fill="#1e2832" d="M9 2h6v1h-6zM8 3h1v1h-1zM15 3h1v1h-1zM8 4h1v1h-1zM15 4h1v1h-1zM8 5h1v1h-1zM10 5h4v1h-4zM15 5h1v1h-1zM3 6h6v1h-6zM10 6h4v1h-4zM15 6h6v1h-6zM2 7h1v1h-1zM21 7h1v1h-1zM2 8h1v1h-1zM21 8h1v1h-1zM2 9h1v1h-1zM21 9h1v1h-1zM2 10h1v1h-1zM21 10h1v1h-1zM2 11h1v1h-1zM21 11h1v1h-1zM2 12h1v1h-1zM21 12h1v1h-1zM2 13h1v1h-1zM21 13h1v1h-1zM2 14h1v1h-1zM21 14h1v1h-1zM2 15h1v1h-1zM21 15h1v1h-1zM2 16h1v1h-1zM21 16h1v1h-1zM2 17h1v1h-1zM21 17h1v1h-1zM2 18h1v1h-1zM21 18h1v1h-1zM2 19h1v1h-1zM21 19h1v1h-1zM3 20h18v1h-18z"/><path fill="#9c6c46" d="M9 3h6v1h-6zM9 4h6v1h-6zM9 5h1v1h-1zM14 5h1v1h-1zM9 6h1v1h-1zM14 6h1v1h-1zM3 13h8v1h-8zM13 13h8v1h-8zM3 14h18v1h-18zM3 15h18v1h-18zM3 16h18v1h-18zM3 17h18v1h-18zM3 18h18v1h-18zM3 19h18v1h-18z"/><path fill="#d8a674" d="M3 7h18v1h-18zM3 8h18v1h-18zM3 9h18v1h-18zM3 10h18v1h-18zM3 11h8v1h-8zM13 11h8v1h-8z"/><path fill="#f6d696" d="M11 11h2v1h-2zM11 12h2v1h-2zM11 13h2v1h-2z"/><path fill="#704a30" d="M3 12h8v1h-8zM13 12h8v1h-8z"/></>,
    education: <><path fill="#1e2832" d="M11 2h2v1h-2zM9 3h2v1h-2zM13 3h2v1h-2zM7 4h2v1h-2zM15 4h2v1h-2zM5 5h2v1h-2zM17 5h2v1h-2zM3 6h2v1h-2zM19 6h3v1h-3zM1 7h2v1h-2zM22 7h1v1h-1zM0 8h1v1h-1zM23 8h1v1h-1zM1 9h2v1h-2zM22 9h1v1h-1zM3 10h2v1h-2zM19 10h2v1h-2zM22 10h1v1h-1zM5 11h2v1h-2zM17 11h2v1h-2zM20 11h1v1h-1zM22 11h1v1h-1zM7 12h1v1h-1zM16 12h1v1h-1zM20 12h1v1h-1zM22 12h1v1h-1zM7 13h1v1h-1zM16 13h1v1h-1zM20 13h1v1h-1zM22 13h1v1h-1zM7 14h1v1h-1zM16 14h1v1h-1zM19 14h1v1h-1zM23 14h1v1h-1zM7 15h1v1h-1zM16 15h1v1h-1zM19 15h1v1h-1zM23 15h1v1h-1zM7 16h1v1h-1zM16 16h1v1h-1zM19 16h1v1h-1zM23 16h1v1h-1zM8 17h1v1h-1zM15 17h1v1h-1zM20 17h3v1h-3zM9 18h6v1h-6z"/><path fill="#9a94ce" d="M11 3h2v1h-2zM9 4h6v1h-6zM7 5h10v1h-10zM5 6h14v1h-14zM3 7h18v1h-18zM1 8h20v1h-20zM22 8h1v1h-1zM3 9h18v1h-18zM5 10h14v1h-14zM7 11h10v1h-10z"/><path fill="#ecc454" d="M21 7h1v1h-1zM21 8h1v1h-1zM21 9h1v1h-1zM21 10h1v1h-1zM21 11h1v1h-1zM21 12h1v1h-1zM21 13h1v1h-1zM20 14h3v1h-3zM20 15h3v1h-3zM20 16h3v1h-3z"/><path fill="#706aa8" d="M8 12h8v1h-8zM8 13h8v1h-8zM8 14h8v1h-8zM8 15h8v1h-8zM8 16h8v1h-8zM9 17h6v1h-6z"/></>,
    github: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="5" fill="#ffffff" />
        <image href="/icons/GitHub_Invertocat_Black.svg" x="5.5" y="5.5" width="13" height="13" preserveAspectRatio="xMidYMid meet" />
      </>
    ),
    contact: <><path fill="#1e2832" d="M2 5h20v1h-20zM1 6h1v1h-1zM22 6h1v1h-1zM1 7h1v1h-1zM22 7h1v1h-1zM1 8h1v1h-1zM22 8h1v1h-1zM1 9h1v1h-1zM22 9h1v1h-1zM1 10h1v1h-1zM22 10h1v1h-1zM1 11h1v1h-1zM22 11h1v1h-1zM1 12h1v1h-1zM22 12h1v1h-1zM1 13h1v1h-1zM22 13h1v1h-1zM1 14h1v1h-1zM22 14h1v1h-1zM1 15h1v1h-1zM22 15h1v1h-1zM1 16h1v1h-1zM22 16h1v1h-1zM1 17h1v1h-1zM22 17h1v1h-1zM1 18h1v1h-1zM22 18h1v1h-1zM2 19h20v1h-20z"/><path fill="#f2dcc8" d="M2 6h20v1h-20zM2 7h1v1h-1zM5 7h14v1h-14zM21 7h1v1h-1zM2 8h2v1h-2zM6 8h12v1h-12zM20 8h2v1h-2zM2 9h3v1h-3zM7 9h10v1h-10zM19 9h3v1h-3zM2 10h4v1h-4zM8 10h8v1h-8zM18 10h4v1h-4zM2 11h5v1h-5zM9 11h6v1h-6zM17 11h5v1h-5zM2 12h6v1h-6zM10 12h4v1h-4zM16 12h6v1h-6zM2 13h5v1h-5zM8 13h1v1h-1zM10 13h4v1h-4zM15 13h1v1h-1zM17 13h5v1h-5zM2 14h4v1h-4zM7 14h10v1h-10zM18 14h4v1h-4zM2 15h3v1h-3zM6 15h12v1h-12zM19 15h3v1h-3zM2 16h2v1h-2zM5 16h14v1h-14zM20 16h2v1h-2zM2 17h1v1h-1zM4 17h16v1h-16zM21 17h1v1h-1zM2 18h20v1h-20z"/><path fill="#bc707c" d="M3 7h2v1h-2zM19 7h2v1h-2zM4 8h2v1h-2zM18 8h2v1h-2zM5 9h2v1h-2zM17 9h2v1h-2zM6 10h2v1h-2zM16 10h2v1h-2zM7 11h2v1h-2zM15 11h2v1h-2zM8 12h2v1h-2zM14 12h2v1h-2zM7 13h1v1h-1zM9 13h1v1h-1zM14 13h1v1h-1zM16 13h1v1h-1zM6 14h1v1h-1zM17 14h1v1h-1zM5 15h1v1h-1zM18 15h1v1h-1zM4 16h1v1h-1zM19 16h1v1h-1zM3 17h1v1h-1zM20 17h1v1h-1z"/></>,
    settings: <><path fill="#1e2832" d="M11 2h2v1h-2zM6 3h1v1h-1zM10 3h1v1h-1zM13 3h1v1h-1zM17 3h1v1h-1zM5 4h1v1h-1zM7 4h1v1h-1zM9 4h2v1h-2zM13 4h2v1h-2zM16 4h1v1h-1zM18 4h1v1h-1zM4 5h1v1h-1zM7 5h2v1h-2zM15 5h2v1h-2zM19 5h1v1h-1zM3 6h1v1h-1zM20 6h1v1h-1zM4 7h2v1h-2zM18 7h2v1h-2zM5 8h1v1h-1zM18 8h1v1h-1zM4 9h1v1h-1zM10 9h4v1h-4zM19 9h1v1h-1zM3 10h2v1h-2zM9 10h1v1h-1zM14 10h1v1h-1zM19 10h2v1h-2zM2 11h1v1h-1zM9 11h1v1h-1zM14 11h1v1h-1zM21 11h1v1h-1zM2 12h1v1h-1zM9 12h1v1h-1zM14 12h1v1h-1zM21 12h1v1h-1zM3 13h2v1h-2zM9 13h1v1h-1zM14 13h1v1h-1zM19 13h2v1h-2zM4 14h1v1h-1zM10 14h4v1h-4zM19 14h1v1h-1zM5 15h1v1h-1zM18 15h1v1h-1zM4 16h2v1h-2zM18 16h2v1h-2zM3 17h1v1h-1zM20 17h1v1h-1zM4 18h1v1h-1zM7 18h2v1h-2zM15 18h2v1h-2zM19 18h1v1h-1zM5 19h1v1h-1zM7 19h1v1h-1zM9 19h2v1h-2zM13 19h2v1h-2zM16 19h1v1h-1zM18 19h1v1h-1zM6 20h1v1h-1zM10 20h1v1h-1zM13 20h1v1h-1zM17 20h1v1h-1zM11 21h2v1h-2z"/><path fill="#a8bac6" d="M11 3h2v1h-2zM6 4h1v1h-1zM11 4h2v1h-2zM17 4h1v1h-1zM5 5h2v1h-2zM9 5h6v1h-6zM17 5h2v1h-2zM4 6h16v1h-16zM6 7h12v1h-12zM6 8h12v1h-12zM5 9h5v1h-5zM14 9h5v1h-5zM5 10h4v1h-4zM15 10h4v1h-4zM3 11h6v1h-6zM15 11h6v1h-6zM3 12h6v1h-6zM15 12h6v1h-6zM5 13h4v1h-4zM15 13h4v1h-4zM5 14h5v1h-5zM14 14h5v1h-5zM6 15h12v1h-12zM6 16h12v1h-12zM4 17h16v1h-16zM5 18h2v1h-2zM9 18h6v1h-6zM17 18h2v1h-2zM6 19h1v1h-1zM11 19h2v1h-2zM17 19h1v1h-1zM11 20h2v1h-2z"/></>,
    canopy: (
      <image href="/icons/canopy.png" x="0" y="0" width="24" height="24" preserveAspectRatio="xMidYMid meet" />
    ),
    trash: <><path fill="#1e2832" d="M9 1h6v1h-6zM8 2h1v1h-1zM15 2h1v1h-1zM4 3h5v1h-5zM15 3h5v1h-5zM3 4h1v1h-1zM20 4h1v1h-1zM3 5h1v1h-1zM20 5h1v1h-1zM4 6h16v1h-16zM5 7h1v1h-1zM18 7h1v1h-1zM5 8h1v1h-1zM18 8h1v1h-1zM5 9h1v1h-1zM18 9h1v1h-1zM5 10h1v1h-1zM18 10h1v1h-1zM5 11h1v1h-1zM18 11h1v1h-1zM5 12h1v1h-1zM18 12h1v1h-1zM5 13h1v1h-1zM18 13h1v1h-1zM5 14h1v1h-1zM18 14h1v1h-1zM5 15h1v1h-1zM18 15h1v1h-1zM5 16h1v1h-1zM18 16h1v1h-1zM5 17h1v1h-1zM18 17h1v1h-1zM5 18h1v1h-1zM18 18h1v1h-1zM5 19h1v1h-1zM18 19h1v1h-1zM5 20h1v1h-1zM18 20h1v1h-1zM6 21h12v1h-12z"/><path fill="#608072" d="M9 2h6v1h-6zM9 3h6v1h-6zM4 4h16v1h-16zM4 5h16v1h-16zM9 9h1v1h-1zM12 9h1v1h-1zM15 9h1v1h-1zM9 10h1v1h-1zM12 10h1v1h-1zM15 10h1v1h-1zM9 11h1v1h-1zM12 11h1v1h-1zM15 11h1v1h-1zM9 12h1v1h-1zM12 12h1v1h-1zM15 12h1v1h-1zM9 13h1v1h-1zM12 13h1v1h-1zM15 13h1v1h-1zM9 14h1v1h-1zM12 14h1v1h-1zM15 14h1v1h-1zM9 15h1v1h-1zM12 15h1v1h-1zM15 15h1v1h-1zM9 16h1v1h-1zM12 16h1v1h-1zM15 16h1v1h-1zM9 17h1v1h-1zM12 17h1v1h-1zM15 17h1v1h-1zM9 18h1v1h-1zM12 18h1v1h-1zM15 18h1v1h-1z"/><path fill="#b0ccb8" d="M6 7h12v1h-12zM6 8h12v1h-12zM6 9h3v1h-3zM10 9h2v1h-2zM13 9h2v1h-2zM16 9h2v1h-2zM6 10h3v1h-3zM10 10h2v1h-2zM13 10h2v1h-2zM16 10h2v1h-2zM6 11h3v1h-3zM10 11h2v1h-2zM13 11h2v1h-2zM16 11h2v1h-2zM6 12h3v1h-3zM10 12h2v1h-2zM13 12h2v1h-2zM16 12h2v1h-2zM6 13h3v1h-3zM10 13h2v1h-2zM13 13h2v1h-2zM16 13h2v1h-2zM6 14h3v1h-3zM10 14h2v1h-2zM13 14h2v1h-2zM16 14h2v1h-2zM6 15h3v1h-3zM10 15h2v1h-2zM13 15h2v1h-2zM16 15h2v1h-2zM6 16h3v1h-3zM10 16h2v1h-2zM13 16h2v1h-2zM16 16h2v1h-2zM6 17h3v1h-3zM10 17h2v1h-2zM13 17h2v1h-2zM16 17h2v1h-2zM6 18h3v1h-3zM10 18h2v1h-2zM13 18h2v1h-2zM16 18h2v1h-2zM6 19h12v1h-12zM6 20h12v1h-12z"/></>,
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      shapeRendering="geometricPrecision"
      aria-hidden="true"
      className="pixel-icon"
      data-icon={id}
    >
      {paths[id]}
    </svg>
  );
}
