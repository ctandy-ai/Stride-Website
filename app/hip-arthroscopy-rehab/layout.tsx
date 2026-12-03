import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Hip Arthroscopy Rehab — FAI & Labral Repair Recovery | Stride",
  description: "Hip arthroscopy rehab in Moonee Ponds. Structured return-to-sport program after FAI surgery or labral repair. Testing-based clearance for athletes. Initial Assessment $145.",
  alternates: { canonical: "https://www.stridephysiohealth.com.au/hip-arthroscopy-rehab" },
  openGraph: {
    title: "Hip Arthroscopy Rehab — FAI & Labral Repair Recovery | Stride",
    description: "Hip arthroscopy rehab in Moonee Ponds. Structured return-to-sport program after FAI surgery or labral repair.",
    url: "https://www.stridephysiohealth.com.au/hip-arthroscopy-rehab",
    images: [{ url: "https://www.stridephysiohealth.com.au/og-image.jpg", width: 1200, height: 630 }],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) { return <>{children}</>; }
