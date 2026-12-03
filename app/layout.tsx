import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Bebas_Neue, DM_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import StickyCallBook from "@/components/ui/StickyCallBook";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const dmMono = DM_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-dm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sports Physio Moonee Ponds — Sports Injury Rehab | Stride",
  description:
    "Sports physio in Moonee Ponds for athletes. A diagnosis, a written plan and a return timeline you can see. Initial Assessment $145. Sunday injury clinic.",
  metadataBase: new URL("https://www.stridephysiohealth.com.au"),
  alternates: {
    canonical: "https://www.stridephysiohealth.com.au",
  },
  openGraph: {
    title: "Sports Physio Moonee Ponds — Sports Injury Rehab | Stride",
    description:
      "Melbourne sports injury physiotherapists. Sport-specific rehab — AFL, netball, rugby, BJJ, MMA. Get a written plan from day one.",
    siteName: "Stride Sports Physio & Performance",
    locale: "en_AU",
    type: "website",
    images: [{ url: 'https://www.stridephysiohealth.com.au/og-image.jpg', width: 1200, height: 630, alt: 'Stride Sports Physio & Performance — Moonee Ponds' }],
    url: 'https://www.stridephysiohealth.com.au',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://www.stridephysiohealth.com.au/og-image.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${bebasNeue.variable} ${dmMono.variable}`}
    >
      <head>
        {/* Preload hero poster — LCP critical path */}
        <link
          rel="preload"
          as="image"
          href="/hero-poster.webp"
          type="image/webp"
        />
        {/* LocalBusiness / Physiotherapy structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Physiotherapy",
              "name": "Stride Sports Physio & Performance",
              "url": "https://www.stridephysiohealth.com.au",
              "telephone": "+61483918427",
              "priceRange": "$$",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "13-15 Puckle Street",
                "addressLocality": "Moonee Ponds",
                "addressRegion": "VIC",
                "postalCode": "3039",
                "addressCountry": "AU"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": -37.7652,
                "longitude": 144.9169
              },
              "openingHoursSpecification": [
                { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday"], "opens": "06:00", "closes": "19:30" },
                { "@type": "OpeningHoursSpecification", "dayOfWeek": "Friday", "opens": "06:00", "closes": "17:00" },
                { "@type": "OpeningHoursSpecification", "dayOfWeek": "Saturday", "opens": "07:30", "closes": "11:30" },
                { "@type": "OpeningHoursSpecification", "dayOfWeek": "Sunday", "opens": "09:00", "closes": "14:00" }
              ],
              "areaServed": ["Moonee Ponds","Essendon","Ascot Vale","Flemington","Strathmore","Niddrie","Keilor East"]
            })
          }}
        />
        {/* Google Tag Manager — GTM-T49PZPP — production only */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){
              if(typeof window==='undefined')return;
              var host=window.location.hostname;
              if(host!=='www.stridephysiohealth.com.au'&&host!=='stridephysiohealth.com.au')return;
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-T49PZPP');
            })();`
          }}
        />
      </head>
      <body>
        {/* GTM noscript fallback — production only (noscript can't check hostname, omit on non-prod) */}

        <Nav />
        <main>{children}</main>
        <Footer />
        <StickyCallBook />
      </body>
    </html>
  );
}
