import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "ACL Return-to-Sport Testing — Strength, Hop and Function Tests | Stride",
  description: "What return-to-sport testing involves after ACL reconstruction. Strength testing, hop tests and sport-specific tasks — not a date on the calendar.",
  alternates: { canonical: "https://www.stridephysiohealth.com.au/acl-rehab/return-to-sport-testing" },
  openGraph: {
    title: "ACL Return-to-Sport Testing — Strength, Hop and Function Tests | Stride",
    url: "https://www.stridephysiohealth.com.au/acl-rehab/return-to-sport-testing",
    images: [{ url: "https://www.stridephysiohealth.com.au/og-image.jpg", width: 1200, height: 630 }],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) { return <>{children}</>; }
