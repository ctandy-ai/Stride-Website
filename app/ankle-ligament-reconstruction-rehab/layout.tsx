import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Ankle Ligament Reconstruction Rehab — Return to Sport | Stride",
  description: "Ankle reconstruction rehab in Moonee Ponds. Structured return-to-sport program after ATFL repair or ligament reconstruction surgery. Testing-based clearance. Initial Assessment $145.",
  alternates: { canonical: "https://www.stridephysiohealth.com.au/ankle-ligament-reconstruction-rehab" },
  openGraph: {
    title: "Ankle Ligament Reconstruction Rehab — Return to Sport | Stride",
    description: "Ankle reconstruction rehab in Moonee Ponds. Structured return-to-sport program after ATFL repair or ligament reconstruction surgery.",
    url: "https://www.stridephysiohealth.com.au/ankle-ligament-reconstruction-rehab",
    images: [{ url: "https://www.stridephysiohealth.com.au/og-image.jpg", width: 1200, height: 630 }],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) { return <>{children}</>; }
