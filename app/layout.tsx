import type { Metadata } from "next";
import "./globals.css";
import { GalleryProvider } from "@/components/GalleryProvider";

export const metadata: Metadata = {
  title:
    "Adara · Salón de Eventos · Bodas, XV años y celebraciones",
  description:
    "Adara es un salón de eventos premium para bodas, XV años, eventos corporativos y celebraciones sociales. Servicio, montaje y paquetes a tu medida.",
  metadataBase: new URL("https://adaraeventos.com"),
  openGraph: {
    title: "Adara · Salón de Eventos",
    description:
      "Bodas, XV años y celebraciones de ensueño en un espacio elegante con servicio premium.",
    locale: "es_MX",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es-MX">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..500&family=Outfit:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <GalleryProvider>{children}</GalleryProvider>
      </body>
    </html>
  );
}
