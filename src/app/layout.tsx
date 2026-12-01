import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import { siteTitle } from "@/lib/site";
import { seriesLengthText, seriesStartYear } from "@/lib/temperatureData";
import "./globals.css";

// next/font baixa as fontes no build e serve do próprio site: sem pedido ao
// Google no navegador e sem o texto "piscar" trocando de fonte.
// Serifada para títulos (tom de jornal) e sem serifa para o texto corrido.
const serif = Source_Serif_4({
  variable: "--font-serif",
  subsets: ["latin"],
});

const sans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const siteUrl = "https://poa-heat.pages.dev";
const description = `${seriesLengthText} de temperatura diária em Porto Alegre, de ${seriesStartYear} até hoje, contados em gráficos.`;

export const metadata: Metadata = {
  title: siteTitle,
  description,
  metadataBase: new URL(siteUrl),
  openGraph: {
    title: siteTitle,
    description,
    url: siteUrl,
    images: [{ url: "/og.png", width: 1200, height: 630 }],
    type: "website",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description,
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${serif.variable} ${sans.variable}`}>
      {/* Extensões de navegador colocam atributos no
          <body> antes de o React carregar, e o React acusa diferença entre o
          HTML do servidor e o da página. `suppressHydrationWarning` ignora
          isso só nos atributos desta tag; erros no conteúdo continuam aparecendo. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
