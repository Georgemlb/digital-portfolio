import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/app-providers";
import { profile } from "@/data/portfolio";
import { getSiteUrl } from "@/lib/site-url";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const defaultTitle = `${profile.name} — ${profile.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: defaultTitle,
    template: `%s · ${profile.name}`,
  },
  description: profile.bio,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: defaultTitle,
    description: profile.bio,
    url: "/",
    siteName: profile.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: profile.bio,
  },
};

const themeInitScript = `try{var t=localStorage.getItem("color-scheme");if(t==="light"||t==="dark"){document.documentElement.dataset.theme=t}}catch{}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-canvas text-fg selection:bg-accent/25 selection:text-fg">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
