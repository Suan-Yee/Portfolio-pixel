import type { Metadata } from "next";
import "./globals.css";
import "./refinement.css";
import "./ui-system.css";
import "./mobile.css";
import "./themes.css";
import "./phone.css";
import "./modern-shell.css";

export const metadata: Metadata = {
  title: "Suan Yee Aung — Software Engineer",
  description:
    "Suan Yee Aung’s portfolio: Java backend development, trading and enterprise applications, automation, selected projects, technical skills, and résumé.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{var t=localStorage.getItem("pixel-theme");if(t==="cool"||t==="neutral")document.documentElement.dataset.theme=t}catch(e){}',
          }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
