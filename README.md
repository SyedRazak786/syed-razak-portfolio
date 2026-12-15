# Syed Razak — Portfolio

Personal portfolio of **Syed Razak**, AI Automation Developer | Software Engineer | Full Stack Developer, from Guntur, Andhra Pradesh, India.

🔗 **Live site:** https://syedrazakportfolio.netlify.app/
📄 **Resume:** `assets/Syed_Razak_Resume.pdf` (also downloadable from the site)

## About

CSE undergraduate (KKR & KSR Institute of Technology and Sciences, 2023–2027) focused on AI automation, RAG-based applications, backend development and full-stack web development. This site presents an honest, project-first view of the work — every GitHub/demo link points to a real repository or deployment.

## Features

- Premium dark navy theme with cyan/violet gradient accents, fully responsive (mobile hamburger menu included)
- Sections: Home, About, Skills, Experience, Projects, Education, Certifications, Contact
- Categorised skill cards (no fake proficiency percentages)
- 9 projects with verified GitHub links and live demos where they exist
- Working resume download, scroll-reveal animations, active-nav highlighting, back-to-top button
- Contact form with validation, saved to Firebase Firestore (`messages` collection, config in `js/firebase.js`), with an honest `mailto:` fallback if delivery fails
- SEO meta + Open Graph tags, JSON-LD person schema, favicon, lazy-loaded optimised images

## Technologies

Plain HTML5, CSS3 and vanilla JavaScript — no build step. Hosted on Netlify.

## Project overview

| Project | Highlights | Links |
| --- | --- | --- |
| Campus Assistant | RAG chatbot over college documents (OCR, LangChain, FAISS, Gemini), React + FastAPI backend | [GitHub](https://github.com/SyedRazak786/campus-assistant) · [Live](https://campus-assistant-p4pl.onrender.com/) |
| Localized Food Rescue | Restaurants ↔ NGOs ↔ volunteers platform, Firebase Auth/Firestore (Harvest Heroes hackathon team) | [GitHub](https://github.com/SyedRazak786/localized-food-rescue-) · [Live](https://localized-food-rescue.vercel.app) |
| Smart Inventory Tracker | Spring Boot REST APIs + MySQL, React frontend, caching & exception handling | GitHub profile |
| Nestlé Quantum DOM | Hybrid classical/quantum (QUBO) optimisation for distributed order management — WISER Global Quantum + AI Program 2026. *No quantum advantage claimed.* | [GitHub](https://github.com/SyedRazak786/Nestle-Quantum-DOM) |
| Parking Lot Management | Java OOP console app: slot allocation, vehicle tracking, fee calculation | [GitHub](https://github.com/SyedRazak786/ParkingLotManagement) |
| Gemini Pro Financial Decoder · EV Charger On Wheels · Smart Crutch · Chillies Cutting Robot | Earlier AI/IoT/hackathon projects | GitHub profile |

## Local setup

No dependencies or build step:

```bash
# Option 1 — just open it
open index.html        # or double-click

# Option 2 — local server (recommended, matches production behaviour)
python -m http.server 8000
# then visit http://localhost:8000
```

## Deployment

Connected to Netlify from this repository's `main` branch. `netlify.toml` publishes the repo root as a static site, so every push to `main` triggers a new deploy.

## Contact form & Firebase

Messages are saved to the Firestore `messages` collection. The rules must allow unauthenticated creates (reads stay private), otherwise the form automatically falls back to opening the visitor's mail app:

```
match /messages/{id} {
  allow create: if request.resource.data.keys().hasAll(['name','email','message']);
  allow read, update, delete: if false;
}
```

> Verified 2026-12-15: writes currently return `403`, so the mailto fallback is active until the rule above is applied in Firebase Console → Firestore Database → Rules. Also restrict the web API key to this site's domain in Google Cloud Console.

## Contact

- Email: syedrazak773@gmail.com
- Phone: +91 7842233786
- LinkedIn: https://linkedin.com/in/syedrazak786
- GitHub: https://github.com/SyedRazak786

## Project structure

```
index.html                  # all sections & content
style.css                   # design system (tokens, components, responsive)
script.js                   # mobile nav, active link, reveal, form validation
assets/Syed_Razak_Resume.pdf
images/                     # optimised profile + project images
netlify.toml
```
