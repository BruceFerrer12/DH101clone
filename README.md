# DH101 // Cyberpunk Portfolio & Resume Dossier

Welcome to my digital repository for **DH101 (Digital Humanities 101)**. This project is built with a high-octane **Cyberpunk HUD aesthetic**, featuring an interactive professional resume dossier, DH101 coursework hub, and a terminal CLI emulator.

---

## ⚡ Live Website & Portfolio

Run the site through a local static server or deploy it to GitHub Pages. For example, from the repository root run `python -m http.server 8000`, then open `http://localhost:8000`. Directly opening `index.html` may prevent the browser from loading archive Markdown files. The home screen branches into the makes, reflections, and pages archives:
- **`index.html`**: Main interactive Cyberpunk HUD portal
- **`css/cyberpunk.css`**: Neon styling, chamfered cards, CRT scanlines, and print stylesheet
- **`js/main.js`**: Web Audio synthesizer, terminal CLI engine, and markdown renderer
- **`pages/resume.md`**: Markdown version of the resume dossier

---

## 🚀 Features

1. **Cyberpunk Aesthetic & HUD**:
   - Neon Cyan, Pink, and Cyber Yellow accents with chamfered corner cuts (`clip-path`).
   - Subtle toggleable CRT scanlines overlay.
   - Built-in Web Audio API sound effects generator with mute/unmute control.
   - Live system military clock.

2. **Dedicated Resume Space**:
   - **Executive Directive**: High-level summary of skills and objectives.
   - **Experience Timeline**: Chronological nodes with role titles, companies, achievements, and tech badges.
   - **Cyberware Skills Matrix**: Animated visual meters for technical and digital humanities skills.
   - **Education & Credentials**: Degree info and coursework highlights.
   - **Print / PDF Export**: Built-in `@media print` stylesheet formatted for clean, recruiter-friendly paper/PDF resumes.

3. **DH101 Course Archives**:
   - Browse the available weekly makes in `makes/` (Week 2's source file is not present in this repository).
   - Browse weekly reflections (`reflections/week01.md` through `week13.md`).
   - Choose Makes, Reflections, or Pages from the home screen to open that collection.
   - Weekly makes and reflections open as standalone archive pages; core pages use the built-in holographic Markdown reader.
   - Week 1 features an embedded, interactive Google Books Ngram Viewer followed by the project notes.

4. **Terminal CLI Emulator**:
   - Type commands like `help`, `resume`, `skills`, `experience`, `education`, `contact`, `dh101`, and `matrix`.

5. **Password Gate**:
   - Prompts visitors for the class-focus password before showing the portfolio. This is a client-side gate, not secure authentication for private content.

---

## 🛠 Customizing Your Resume

The resume document is maintained in [`pages/resume.md`](pages/resume.md). The interactive resume panels require structured resume data; if that data is unavailable, the page links directly to the markdown dossier.