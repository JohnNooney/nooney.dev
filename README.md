# Personal Portfolio Website

A single-page, responsive portfolio website built with React and Vite, styled with custom CSS, and hosted on Firebase Hosting.

## Features

- Responsive design for all devices
- Dark-themed UI
- Scroll-reveal animations and animated UI elements
- Contact form via EmailJS with reCAPTCHA and honeypot spam protection
- SEO optimized (meta tags, Open Graph, Twitter cards, JSON-LD, sitemap)
- Automated deployment with GitHub Actions

## Tech Stack

- React 18
- Vite
- EmailJS (`@emailjs/browser`)
- Google reCAPTCHA v2 (contact form)
- Firebase Hosting
- GitHub Actions

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/JohnNooney/nooney.dev.git
   cd nooney.dev
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

5. Lint and preview the production build:
   ```bash
   npm run lint
   npm run preview
   ```

No environment variables are required. The EmailJS public key, service/template
IDs, and reCAPTCHA site key are public keys hardcoded in
`src/pages/Contact.jsx` — the form only works with the site owner's EmailJS
account, so fork it by replacing those values.

## Deployment

The site automatically deploys to Firebase Hosting when changes are pushed to
the `main` branch (`.github/workflows/deploy.yml`). The workflow requires the
GitHub secrets `FIREBASE_SERVICE_ACCOUNT` and `FIREBASE_PROJECT_ID`, and a
`PRODUCTION` environment.

To deploy manually:

1. Install the Firebase CLI and log in (one-time):
   ```bash
   npm install -g firebase-tools
   firebase login
   ```

2. Build and deploy:
   ```bash
   npm run build
   firebase deploy --only hosting
   ```

## License

This project is licensed under the Apache License 2.0 - see the LICENSE file for details.
