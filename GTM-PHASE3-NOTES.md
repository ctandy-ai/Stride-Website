# GTM Batch A4 — Actions Required in GTM Dashboard

## Background
The new `lead_form_submit` dataLayer event is now firing from:
- BookingModal (all pages)
- InjuryQuiz/self-check (homepage)

Before removing old triggers, confirm in Google Ads that the new tag is counting conversions.

## Steps (in GTM dashboard — cannot be done via code)

### 1. Confirm new tag is counting
- Google Ads → Tools → Measurement → Conversions
- Find "Submit lead form" conversion action
- Confirm recent conversions have recorded against it

### 2. Once confirmed — remove old triggers
In GTM container (GTM-T49PZPP):
- Find triggers firing on: `/thank-you` page view and `/sports-injury-rehab` page view
- These fire the `ads_conversion_Submit_lead_form` tag
- Delete or pause both triggers
- The tag itself (`ads_conversion_Submit_lead_form`) can remain — just unpublish its old triggers

### 3. Republish the container
- Submit → Publish → note the version number
- Report version number here

## Why not in code
GTM containers are managed via the GTM web UI. The Next.js codebase only
contains the GTM snippet (GTM-T49PZPP in layout.tsx) — trigger and tag
configuration lives entirely in the GTM dashboard.
