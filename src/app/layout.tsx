import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, Instrument_Serif } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import "./globals.css";

const plexSans = IBM_Plex_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  variable: "--font-plex-sans",
});
const plexMono = IBM_Plex_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400"],
  variable: "--font-plex-mono",
});
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-instrument-serif",
});

const title = "Bruno Grossi · Head of Emerging Technologies";
const description =
  "Head of Emerging Technologies at Inter & Co. Digital assets, CBDCs, AI and quantum computing inside a regulated bank.";

export const metadata: Metadata = {
  title: { default: title, template: "%s · Bruno Grossi" },
  description,
  openGraph: {
    title,
    description,
    url: "https://brunogrossi.com",
    siteName: "brunogrossi.com",
  },
  twitter: { card: "summary", title },
};

// Runs before first paint so a saved dark theme does not flash light.
const themeScript = `try{if(localStorage.getItem("theme")==="dark")document.documentElement.setAttribute("data-theme","dark")}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`h-full ${plexSans.variable} ${plexMono.variable} ${instrumentSerif.variable}`}
    >
      <body className="min-h-full flex flex-col">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
