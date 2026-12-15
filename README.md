# Syed Razak — Portfolio

**AI Automation Developer | Software Engineer | Full Stack Developer**

Personal portfolio website of **Syed Razak**, a Computer Science and Engineering undergraduate
(KKR & KSR Institute of Technology and Sciences, 2023–2027) based in Guntur, Andhra Pradesh, India.
The site presents his projects, internships, education and certifications, and is aimed at
AI Automation, Software Engineering and Full Stack internship applications.

🌐 **Live site:** https://syedrazakportfolio.netlify.app/

---

## Features

- Premium dark navy theme with cyan → violet gradient accents and a consistent design system
- Fixed glass navigation with scroll-spy highlighting, a Resume button, and a mobile hamburger menu
- Hero with professional introduction, working **Download Resume** button
  (`assets/Syed_Razak_Professional_ATS_Resume.pdf`), and GitHub / LinkedIn / email links
- Categorized skills cards (programming, AI & Generative AI, AI automation, backend, frontend,
  databases, tools, core concepts) — no fake proficiency percentages
- Featured project cards with problem statements, key features, tech badges and verified
  GitHub / live-demo links (no placeholder `#` links)
- Experience, education and certifications sections based on the resume
- Working contact form (name, email, subject, message) with per-field validation that saves to
  Firestore — and, if Firestore is unavailable, honestly falls back to a pre-filled `mailto:`
  instead of faking a successful send
- Scroll-reveal animations (JS-gated, so content stays visible without JavaScript),
  scroll progress bar, back-to-top button, SEO/Open Graph metadata, favicon, lazy-loaded
  optimized images, and reduced-motion support
- Fully responsive for mobile, tablet and desktop

## Technologies Used

| Area | Technology |
|---|---|
| Markup | HTML5 (semantic sections, accessible labels) |
| Styling | CSS3 — custom design system, Flexbox/Grid, responsive breakpoints |
| Scripting | Vanilla JavaScript (no framework, no build step) |
| Icons / fonts | Font Awesome 6, Google Fonts (Inter + Poppins) |
| Contact backend | Firebase Firestore (`messages` collection) via the Firebase web SDK |
| Hosting | Netlify (static deployment) |

## Project Overview

Featured projects documented on the site:

1. **Career Compass** — AI-powered student career guidance platform with a profile-based AI
   advisor chat, recommendations across 10 career paths, and personalized 6-month learning
   roadmaps (React, Vite, Tailwind CSS, React Router, Framer Motion).
   Code: https://github.com/SyedRazak786/career-compass ·
   Live: https://career-compass-psi-sooty.vercel.app/
2. **Campus Assistant** — RAG-based college knowledge assistant (React, FastAPI, LangChain,
   FAISS, Gemini API, Firebase Auth/Firestore, OCR for scanned PDFs).
   Code: https://github.com/SyedRazak786/campus-assistant ·
   Live: https://campus-assistant-p4pl.onrender.com/
3. **Localized Food Rescue** — hackathon platform connecting restaurants, NGOs and volunteers
   (Firebase Auth/Firestore). Live: https://localized-food-rescue.vercel.app
4. **Smart Inventory Tracker** — full-stack inventory system (Java, Spring Boot, MySQL, REST APIs, React).
5. **Nestlé Quantum DOM** — hybrid classical/quantum-inspired optimization for distributed order
   management (Python, QUBO, linear programming, Streamlit). Built for the WISER Global
   Quantum + AI Program 2026; approaches are benchmarked without claiming quantum advantage.
6. **Parking Lot Management System** — Java OOP console application (vehicle/slot management,
   duration-based fee calculation, search and dashboard).

Additional projects (Financial Decoder, EV Charger On Wheel, Chillies Cutting Robot,
Smart Cluster, Smart Crutch) are listed compactly based on the author's earlier
portfolio and resume.

## Local Setup

No build step or dependencies are required — it is a plain static site.

```bash
# Option 1: any static server, e.g. Python
python -m http.server 8000
# then open http://localhost:8000

# Option 2: VS Code Live Server extension — open index.html
```

> The contact form loads Firebase from a CDN, so preview it over `http://`/`https://`
> (not `file://`) for the Firestore path to work; the mailto fallback covers other cases.

## Repository Structure

```
├── index.html                  # Page: hero, about, skills, experience, projects, education, certifications, contact
├── css/
│   └── style.css               # Design system + responsive layout
├── js/
│   ├── script.js               # Menu, scroll-spy, reveal, progress bar, contact form logic
│   └── firebase.js             # Firebase web config + Firestore initialization
├── assets/
│   ├── Syed_Razak_Professional_ATS_Resume.pdf   # Resume served by the Download Resume buttons
│   ├── profile.jpg             # Portrait used in the hero
│   └── favicon.svg
└── images/                     # Optimized project visuals (JPEG)
```

## Editing Notes

- **Resume:** replace `assets/Syed_Razak_Professional_ATS_Resume.pdf` with an updated PDF (keep the same filename,
  or update the two download links in `index.html`).
- **AI Automation Internship (FOSS Andhra Foundation):** listed at the top of the Experience
  timeline in `index.html`. Its dates/work mode were not on file, so they are deliberately not
  displayed — add a `<p class="timeline-date">…</p>` line to that card once confirmed.
- **Contact form backend:** messages are written to the Firestore collection `messages`.
  ⚠️ Verified during the redesign: the project's current Firestore rules **reject writes**
  ("Missing or insufficient permissions"), so the form falls back to the pre-filled email
  for every visitor until the rules are fixed. To enable direct submissions, allow creates
  on `messages` in Firebase Console → Firestore → Rules, e.g.:

  ```
  rules_version = '2';
  service cloud.firestore {
    match /databases/{database}/documents {
      match /messages/{id} {
        allow create: if request.resource.data.keys().hasAll(['name','email','subject','message']);
        allow read, update, delete: if false;
      }
    }
  }
  ```

  Publishing this rule makes the Firestore path succeed; until then the mailto fallback
  is the working path and no message is ever reported as sent when it was not.

## Contact

- Email: syedrazak773@gmail.com · Phone: +91 7842233786
- LinkedIn: https://linkedin.com/in/syedrazak786
- GitHub: https://github.com/SyedRazak786

© 2026 Syed Razak. All rights reserved.
