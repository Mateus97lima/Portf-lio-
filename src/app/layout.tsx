import type { Metadata, Viewport } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import "../shared/styles/cosmic.scss";

export const metadata: Metadata = {
  title: "Universo Digital | Portfólio de Desenvolvimento",
  description:
    "Portfólio pessoal moderno e interativo inspirado em nebulosas e no espaço sideral.",
};

export const viewport: Viewport = {
  themeColor: "#03050d",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="cosmic-shell min-h-screen antialiased">{children}</body>
    </html>
  );
}
