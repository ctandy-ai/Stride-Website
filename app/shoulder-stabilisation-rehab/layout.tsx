import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Shoulder Stabilisation Rehab — After Bankart or Latarjet Surgery | Stride",
  description: "Shoulder reconstruction rehab in Moonee Ponds. Phase-by-phase program after Bankart repair or Latarjet procedure. Return-to-sport testing before clearance. Initial Assessment $145.",
  alternates: { canonical: "https://www.stridephysiohealth.com.au/shoulder-stabilisation-rehab" },
  openGraph: {
    title: "Shoulder Stabilisation Rehab — After Bankart or Latarjet Surgery | Stride",
    description: "Shoulder reconstruction rehab in Moonee Ponds. Phase-by-phase program after Bankart repair or Latarjet procedure.",
    url: "https://www.stridephysiohealth.com.au/shoulder-stabilisation-rehab",
    images: [{ url: "https://www.stridephysiohealth.com.au/og-image.jpg", width: 1200, height: 630 }],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) { return <>{children}</>; }
