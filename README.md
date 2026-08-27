# Anandini Srivastava — Portfolio Website

A premium, minimal, mobile-friendly portfolio built with **Node.js (Express)**, **HTML**, **CSS**, and **JavaScript**.

## Project structure

```
anandini-portfolio/
├── server.js              # Express server — serves the site
├── package.json            # Dependencies & scripts
└── public/                 # Everything the browser loads
    ├── index.html
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    └── assets/
        └── anandini.jpg
```

## Run it locally

1. Make sure [Node.js](https://nodejs.org) (v16+) is installed.
2. Open a terminal in this folder and install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```
4. Open your browser at:
   ```
   http://localhost:3000
   ```

## Deploying

This is a standard Express static-site server, so it deploys as-is to any Node host:
**Render, Railway, Vercel (Node runtime), Heroku, AWS/Azure/GCP, or a VPS.**
Just push the folder and run `npm install && npm start` (the platform sets `PORT` automatically — `server.js` already reads `process.env.PORT`).

## Notes

- All content (bio, expertise, journey, community, contact) is already written — no manual edits needed to launch.
- Update the email address, LinkedIn URL, or sample-work demo links directly in `public/index.html` if they ever change.
- The `/api/contact` route in `server.js` is a stub for a future server-handled contact form (currently the site uses direct `mailto:` links) — safe to ignore or extend later.
