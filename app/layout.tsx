import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "La plomberie du 12ème | Plombier et chauffage à Paris 12e",
  description:
    "Recherche de fuite, débouchage, WC, robinetterie, douche, chauffe-eau, tuyauterie et chauffage à Paris 12e. Demande de devis en ligne.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
