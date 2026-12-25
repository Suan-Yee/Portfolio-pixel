import type { Metadata } from "next";
import "./globals.css";
import "./refinement.css";
import "./ui-system.css";
import "./mobile.css";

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
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
