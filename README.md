# Breetta J — Portfolio

React + Vite + Tailwind + Framer Motion. Contact form sends email via Web3Forms (`https://api.web3forms.com/submit`).

## Run locally
```
npm install
npm run dev
```

## Set up email (Web3Forms)
1. Go to https://web3forms.com/ and enter **breettaj13@gmail.com** to receive your access key via email.
2. Copy `.env.example` to `.env` and set `VITE_WEB3FORMS_ACCESS_KEY`.

## Deploy (Vercel)
1. Push to GitHub and import the repo in Vercel (Vite preset is auto-detected).
2. Project Settings → Environment Variables: add `VITE_WEB3FORMS_ACCESS_KEY`.
3. Redeploy, then send a test message from the live site and confirm it arrives at `breettaj13@gmail.com` (check spam on first send). Reply-To is set to the visitor's email.
4. Open `/resume.pdf` on the live site to confirm it loads.
