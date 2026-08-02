import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sanitaire 67 | Plombier à Strasbourg et Illkirch",
  description:
    "Dépannage, recherche de fuite, débouchage, réparation et installation sanitaire à Strasbourg, Illkirch-Graffenstaden et dans les environs.",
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