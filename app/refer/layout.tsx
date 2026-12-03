import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Refer a Patient — For Surgeons and GPs | Stride Sports Physio",
  description: "Refer a patient to Stride Sports Physio & Performance in Moonee Ponds. We see ACL, shoulder, ankle, hip arthroscopy and Achilles reconstruction patients. Written progress updates and testing results at each milestone.",
  alternates: { canonical: "https://www.stridephysiohealth.com.au/refer" },
  openGraph: {
    title: "Refer a Patient — For Surgeons and GPs | Stride Sports Physio",
    description: "Refer a patient to Stride Sports Physio & Performance. ACL, shoulder, ankle, hip and Achilles reconstruction rehab. Written progress updates at each milestone.",
    url: "https://www.stridephysiohealth.com.au/refer",
    images: [{ url: "https://www.stridephysiohealth.com.au/og-image.jpg", width: 1200, height: 630 }],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) { return <>{children}</>; }
