# MindCare Exam Wellness Tracker — Score Optimized

A professional, offline-first student mental wellness tracker designed for exam seasons.

## Run
Open `index.html` in any modern browser.

## Deploy
Upload the full folder to GitHub Pages, Netlify, Vercel, or any static host. For GitHub Pages, keep `index.html` in the repository root.

## Quality Improvements
- Modular JavaScript: `state.js`, `wellness.js`, `charts.js`, `app.js`
- Security: strict CSP, no external scripts, no network calls, sanitized HTML output, local salted SHA-256 password hash
- Testing: open `tests/test.html` to run browser tests
- Accessibility: semantic landmarks, ARIA tabs, labels, focus visible, high contrast, large text, reduce motion
- Efficiency: no framework dependency, canvas charts, offline-first localStorage
- Problem alignment: exam-specific triggers, NEET/JEE/CUET/CAT/GATE/UPSC/Board support, journal and MindBot

## Production Note
For real student data, replace local demo authentication with Firebase Auth, Supabase Auth, Microsoft Entra External ID, or another secure backend authentication system. Add encryption, consent, audit logs, privacy policy, and counsellor escalation workflow.
