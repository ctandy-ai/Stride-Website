import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "ACL Rehab Week by Week — Phases and Testing Gates | Stride",
  description: "What ACL rehab looks like from surgery to return to sport. Phase-by-phase breakdown with testing milestones at each stage. Clearance based on testing, not the calendar.",
  alternates: { canonical: "https://www.stridephysiohealth.com.au/acl-rehab/week-by-week" },
  openGraph: {
    title: "ACL Rehab Week by Week — Phases and Testing Gates | Stride",
    url: "https://www.stridephysiohealth.com.au/acl-rehab/week-by-week",
    images: [{ url: "https://www.stridephysiohealth.com.au/og-image.jpg", width: 1200, height: 630 }],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) { return <>{children}</>; }
