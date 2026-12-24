import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import Navbar from "./components/navbar";
import InstallPrompt from "./components/install-prompt";

export const metadata: Metadata = {
  title: "Frankyshots",
  description: "Wildlife • Conservation • Documentary",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "Frankyshots",
    statusBarStyle: "black-translucent",
  },
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />

        {children}

        <InstallPrompt />

        {/* Website Visit Tracking */}
        <Script
          id="website-visit-tracking"
          strategy="afterInteractive"
        >
          {`
            fetch("/api/visits", {
              method: "POST",
              headers: {
                "Content-Type": "application/json"
              },
              body: JSON.stringify({
                path: window.location.pathname
              })
            }).catch(() => {});
          `}
        </Script>
      </body>
    </html>
  );
}
