import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  title: "Humberto Ferracioli | Agronomia & Paisagismo em São Paulo",
  description:
    "Soluções completas em agronomia e paisagismo há mais de 20 anos. Laudos técnicos, poda e supressão de árvores, tratamento fitossanitário e projetos paisagísticos na Grande São Paulo.",
  keywords: [
    "agronomia São Paulo",
    "paisagismo São Paulo",
    "laudo técnico árvore",
    "laudo poda de árvore",
    "laudo supressão de árvore",
    "laudo levantamento de arboreo",
    "controle de praga e doença",
    "controle de praga",
    "controle de doença",
    "poda de árvores",
    "supressão de árvores",
    "tratamento fitossanitário",
    "consultoria agronômica",
    "Remoção de árvore",
    "Supressão de árvore",
    "Levantamento de arboreo",
  ],
  authors: [{ name: "Humberto Ferracioli" }],
  metadataBase: new URL("https://www.seudominio.com.br"),
  openGraph: {
    title: "Humberto Ferracioli | Agronomia & Paisagismo",
    description:
      "Soluções completas em agronomia e paisagismo há mais de 20 anos na Grande São Paulo, interior e litoral paulista.",
    url: "https://www.seudominio.com.br",
    siteName: "Humberto Ferracioli Agronomia & Paisagismo",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className={`${playfair.variable} ${inter.variable} font-sans text-green-dark antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Humberto Ferracioli Agronomia & Paisagismo",
              description:
                "Soluções completas em agronomia e paisagismo, com laudos técnicos, poda e supressão de árvores, tratamento fitossanitário e projetos paisagísticos.",
              areaServed: "Grande São Paulo, interior e litoral paulista",
              telephone: "+5511976748573",
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}