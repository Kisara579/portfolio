import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const siteUrl = "https://www.kisara.work";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Kisara Beddawala",
    template: "%s | Kisara Beddawala",
  },
  description:
    "Computer Science undergraduate portfolio focused on software engineering, cybersecurity and artificial intelligence.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    title: "Kisara Beddawala | Software Engineering & Cybersecurity",
    description:
      "Computer Science undergraduate portfolio focused on software engineering, cybersecurity and artificial intelligence.",
    images: [
      {
        url: "/images/social/og-image.jpg",
        width: 1200,
        height: 906,
        alt: "Portrait of Kisara Beddawala",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kisara Beddawala | Software Engineering & Cybersecurity",
    description:
      "Computer Science undergraduate portfolio focused on software engineering, cybersecurity and artificial intelligence.",
    images: ["/images/social/og-image.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon.ico" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#F7F6F2",
};

const themeInitScript = `(function(){try{var t=localStorage.getItem("theme");var r=document.documentElement;if(t==="dark"){r.classList.remove("light");r.classList.add("dark");}else{r.classList.remove("dark");r.classList.add("light");}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
