import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Achilles Repair Rehab — Return to Sport After Achilles Surgery | Stride",
  description: "Achilles tendon repair rehab in Moonee Ponds. Structured return-to-running and return-to-sport program after Achilles repair surgery. Testing-based clearance. Initial Assessment $145.",
  alternates: { canonical: "https://www.stridephysiohealth.com.au/achilles-repair-rehab" },
  openGraph: {
    title: "Achilles Repair Rehab — Return to Sport After Achilles Surgery | Stride",
    description: "Achilles tendon repair rehab in Moonee Ponds. Structured return-to-sport program after Achilles repair surgery.",
    url: "https://www.stridephysiohealth.com.au/achilles-repair-rehab",
    images: [{ url: "https://www.stridephysiohealth.com.au/og-image.jpg", width: 1200, height: 630 }],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) { return <>{children}</>; }
