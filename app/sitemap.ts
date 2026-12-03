import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.stridephysiohealth.com.au";
  const now = new Date();

  return [
    { url: base, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    // ACL hub
    { url: `${base}/acl-rehab`, lastModified: now, changeFrequency: "monthly", priority: 0.95 },
    { url: `${base}/acl-rehab/week-by-week`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/acl-rehab/return-to-sport-testing`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/acl-rehab/prehab`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    // Reconstruction pages
    { url: `${base}/shoulder-stabilisation-rehab`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/ankle-ligament-reconstruction-rehab`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/hip-arthroscopy-rehab`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/achilles-repair-rehab`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    // Suburb pages
    { url: `${base}/sports-physio-essendon`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/sports-physio-ascot-vale`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    // Injury pages
    { url: `${base}/ankle-rehab`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/shoulder-rehab`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/hamstring-rehab`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/hip-groin-rehab`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/achilles-rehab`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/knee-pain-athletes`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/combat-sports-physio`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/concussion`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/acute-sports-injury-clinic`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    // Referral
    { url: `${base}/refer`, lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    // Supporting
    { url: `${base}/performance-programs`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/privacy-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];
}
