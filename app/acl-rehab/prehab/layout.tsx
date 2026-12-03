import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "ACL Prehab — Preparing for Reconstruction Surgery | Stride",
  description: "Why building strength before ACL reconstruction surgery matters, and what prehab involves. Moonee Ponds sports physio. Initial Assessment $145.",
  alternates: { canonical: "https://www.stridephysiohealth.com.au/acl-rehab/prehab" },
  openGraph: {
    title: "ACL Prehab — Preparing for Reconstruction Surgery | Stride",
    url: "https://www.stridephysiohealth.com.au/acl-rehab/prehab",
    images: [{ url: "https://www.stridephysiohealth.com.au/og-image.jpg", width: 1200, height: 630 }],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) { return <>{children}</>; }
