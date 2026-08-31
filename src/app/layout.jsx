import "./globals.css";
import Providers from "./providers";
import AppShell from "./app-shell";
import PageTransition from "./page-transition";

export const metadata = {
  title: "Voltra — Sneakers, Formals & Everyday Layers",
  description:
    "Sneakers, formals, and everyday layers built on one idea: nothing you own should hold you back.",
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <AppShell>
            <PageTransition>{children}</PageTransition>
          </AppShell>
        </Providers>
      </body>
    </html>
  );
}
