import type { Metadata } from "next";
import { Barlow_Condensed, Questrial } from "next/font/google";
import { EnTete } from "@/components/en-tete";
import { PiedDePage } from "@/components/pied-de-page";
import "./globals.css";

const barlow = Barlow_Condensed({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

// équivalent gratuit de century gothic, pour les détails
const questrial = Questrial({
  variable: "--font-questrial",
  subsets: ["latin"],
  weight: "400",
});

// pose le thème avant l'affichage, pour éviter un flash clair
const scriptTheme = `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;

export const metadata: Metadata = {
  title: "Détours en Cinécourt · Festival international du court métrage",
  description: "Festival international du court métrage à Saint-Geniès-Bellevue, au cinéma Le Ventura.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${barlow.variable} ${questrial.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: scriptTheme }} />
      </head>
      <body className="flex min-h-dvh flex-col font-sans text-lg">
        <EnTete />
        <main className="flex-1">{children}</main>
        <PiedDePage />
      </body>
    </html>
  );
}
