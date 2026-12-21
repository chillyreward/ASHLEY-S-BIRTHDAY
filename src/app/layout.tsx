import type { Metadata, Viewport } from "next";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource-variable/eb-garamond";
import "@fontsource/pinyon-script";
import "./globals.css";

export const metadata: Metadata = {
  title: "For Ashley",
  description: "A Christmas and New Year letter, from the first of July to the last night of the year.",
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: "#0c0806" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
