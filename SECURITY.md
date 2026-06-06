# Security Notes

Implemented:
- Strict Content Security Policy in `index.html`
- No external CDN or third-party network requests
- Output escaping before rendering user-generated content
- Local salted SHA-256 password hashing using Web Crypto API
- JSON import validation with safe parsing
- No `eval`, no inline event handlers, no external scripts

Production requirements:
- Replace localStorage auth with secure server auth
- Add encrypted database storage
- Add HTTPS, privacy policy, consent, audit logs, RBAC
- Add professional crisis escalation workflow
