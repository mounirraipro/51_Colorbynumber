import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AdSenseLoader from './components/AdSenseLoader';
import CookieConsentBanner from './components/CookieConsentBanner';

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Color By Number – Free Online Browser Game",
    template: "%s | Color By Number",
  },
  description:
    "Play Color By Number online free — Play Color By Number free online — no download, no account needed. No download, no account needed.",
  keywords: [
    "Color By Number",
    "Color By Number online",
    "Color By Number free",
    "free online game",
    "browser game",
    "casual game",
  ],
  authors: [{ name: "Color By Number Team" }],
  creator: "Color By Number",
  publisher: "Color By Number",
  metadataBase: new URL("https://colorbynumber.online"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Color By Number",
    title: "Color By Number – Free Online Browser Game",
    description:
      "Play Color By Number free in your browser — Play Color By Number free online — no download, no account needed.",
    url: "https://colorbynumber.online",
  },
  twitter: {
    card: "summary_large_image",
    title: "Color By Number – Free Online Browser Game",
    description:
      "Play Color By Number free online — no download, no account needed. Play free online!",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

function getPublisherId() {
  const raw = process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID;
  if (!raw) return '';
  return raw.startsWith('ca-pub-') ? raw : `ca-pub-${raw}`;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const publisherId = getPublisherId();

  return (
    <html lang="en">
        <head>
        <AdSenseLoader publisherId={publisherId} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Color By Number",
              url: "https://colorbynumber.online",
              description:
                "Play Color By Number free online — no download, no account needed.",
              potentialAction: {
                "@type": "SearchAction",
                target: {
                  "@type": "EntryPoint",
                  urlTemplate: "https://colorbynumber.online/blog?q={search_term_string}",
                },
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Color By Number",
              url: "https://colorbynumber.online",
              logo: {
                "@type": "ImageObject",
                url: "https://colorbynumber.online/og-image.png",
              },
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "customer support",
                url: "https://colorbynumber.online/contact",
              },
            }),
          }}
        />
      </head>
      <body className={`${inter.variable} ${outfit.variable}`}>
        <Header />
        <main>{children}</main>
        <Footer />
        <CookieConsentBanner />
      </body>
    </html>
  );
}
