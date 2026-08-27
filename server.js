// server.js
// Simple Node.js + Express server that serves the portfolio website
// (HTML, CSS, JS, and image assets) as static files from the /public folder.

const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve everything inside /public (index.html, css/, js/, assets/)
app.use(express.static(path.join(__dirname, 'public')));

// Explicit root route -> index.html (also covered by express.static, kept for clarity)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Contact form endpoint (optional use — currently the site emails directly via
// mailto links, but this is here if you later want a server-handled contact form).
app.post('/api/contact', express.json(), (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ ok: false, error: 'name, email and message are required.' });
  }
  // TODO: wire this up to an email service (e.g. Nodemailer) if/when needed.
  console.log('New contact form submission:', { name, email, message });
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Anandini Srivastava portfolio running at http://localhost:${PORT}`);
});
