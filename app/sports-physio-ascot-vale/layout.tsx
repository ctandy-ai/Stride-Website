import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sports Physio Ascot Vale — Sports Injury & ACL Rehab | Stride",
  description:
    "Sports physio 6 minutes from Ascot Vale. ACL rehab, football and netball injuries, shoulder and ankle rehab for athletes. Initial Assessment $145. 13-15 Puckle Street, Moonee Ponds.",
  alternates: {
    canonical: "https://www.stridephysiohealth.com.au/sports-physio-ascot-vale",
  },
  openGraph: {
    title: "Sports Physio Ascot Vale — Sports Injury & ACL Rehab | Stride",
    description:
      "Sports physio 6 minutes from Ascot Vale. ACL rehab, football injuries, shoulder and ankle rehab for athletes. Initial Assessment $145.",
    url: "https://www.stridephysiohealth.com.au/sports-physio-ascot-vale",
    images: [{ url: "https://www.stridephysiohealth.com.au/og-image.jpg", width: 1200, height: 630 }],
  },
};

export default function AscotValeLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
