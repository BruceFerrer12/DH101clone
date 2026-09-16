# DH101 // Cyberpunk Portfolio & Resume Dossier

Welcome to my digital repository for **DH101 (Digital Humanities 101)**. This project is built with a high-octane **Cyberpunk HUD aesthetic**, featuring an interactive professional resume dossier, DH101 coursework hub, and a terminal CLI emulator.

---

## ⚡ Live Website & Portfolio

Launch the portal by opening [index.html](index.html) in any modern web browser or deploying to GitHub Pages:
- **`index.html`**: Main interactive Cyberpunk HUD portal
- **`css/cyberpunk.css`**: Neon styling, chamfered cards, CRT scanlines, and print stylesheet
- **`js/resume-data.js`**: Structured resume data (experience, skills, education, projects)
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
   - Browse weekly makes (`makes/week01.md` through `week13.md`).
   - Browse weekly reflections (`reflections/week01.md` through `week13.md`).
   - Built-in holographic Markdown reader modal that dynamically renders course files without leaving the page.

4. **Terminal CLI Emulator**:
   - Type commands like `help`, `resume`, `skills`, `experience`, `education`, `contact`, `dh101`, and `matrix`.

---

## 🛠 Customizing Your Resume

To update your resume information, simply edit [`js/resume-data.js`](js/resume-data.js). You can update:
- Your name, title, contact email, and social profiles.
- Work experience items and bullet points.
- Skill proficiencies and percentage levels.
- Academic institutions, degrees, and project links.