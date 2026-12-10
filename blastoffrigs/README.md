# Blast Off Rigs — Website

A responsive, three-page static website for Blast Off Rigs. The project uses plain HTML, CSS, and JavaScript and can be opened locally or hosted on any static web host.

## Pages

- `index.html` — Home page, service overview, conversion approach, mission statement, and calls to action.
- `about.html` — Company overview, contract-led conversion model, research focus areas, and Enterprise 205 site information.
- `contact.html` — Raleigh headquarters information, contact channels, Enterprise 205 coordinates, and a meeting-request form.

## Run locally

No build step is required. Open `index.html` in a browser, or run a local static server from this folder, for example:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Before publishing

1. **Verify contact channels.** The Raleigh headquarters city is taken from the project brief. The phone number `+1 (919) 555-0142` and email addresses under `@blastoffrigs.com` are illustrative contact details and must be replaced or verified by the company before launch.
2. **Connect a real meeting workflow.** The contact form validates required fields and opens the visitor's default email application with a prefilled request to `info@blastoffrigs.com`. It does not submit to a server, check calendars, or confirm bookings. For production use, connect a form service or backend and a calendar/CRM workflow, then update the form handler in `assets/js/main.js`.
3. **Review research copy.** The structural reinforcement, launch systems integration, marine/environmental operations, and mission-planning items are proposed research-focus descriptions added to flesh out the brief. Confirm or revise them to reflect actual company programs.
4. **Confirm brand and domain ownership.** The source brief lists `Blastoffrigs.com`; verify DNS, domain ownership, and email hosting before publishing.
5. **Review all technical and regulatory claims.** The site deliberately avoids claiming completed launches, named customer contracts, certifications, or regulatory approvals that were not established in the brief.

## Source-derived company details

- Blast Off Rigs aims to repurpose unused oil rigs as rocket launch platforms.
- The conversion approach is intended to be adapted to customer specifications.
- Raleigh, North Carolina is identified as company headquarters.
- Enterprise 205 is identified as the primary oil-rig proof-of-concept and practical test site at `29.1057000, -90.1353000`.
- The source brief identifies NASA and SpaceX as examples of target organizations/contracting customers; this site describes them as examples of the intended market and does not imply an existing relationship or contract.

## Imagery and assets

The three WebP images in `assets/images/` are crops from original AI-generated concept artwork created for this website. The logo mark is an original SVG created for the project. Google Fonts are loaded remotely; the site falls back to installed system fonts when unavailable.

## Folder structure

```text
blast-off-rigs-site/
├── index.html
├── about.html
├── contact.html
├── README.md
└── assets/
    ├── brand-mark.svg
    ├── css/site.css
    ├── js/main.js
    └── images/
        ├── earth-horizon.webp
        ├── enterprise-rig-concept.webp
        └── offshore-launch-hero.webp
```
