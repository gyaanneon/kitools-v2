import "./globals.css";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/manrope";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/anton";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  metadataBase: new URL("https://kitools.in"),
  title: {
    default: "KiTools — Free Online Tools That Just Work",
    template: "%s — KiTools",
  },
  description:
    "70+ free, fast, no-signup online tools. Word counters, EMI and SIP calculators, converters and more — everything runs right in your browser.",
  openGraph: {
    siteName: "KiTools",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
