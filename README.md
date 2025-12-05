# Kitsune — Every Tail Tells a Tale

A story-driven NFT universe on Base blockchain. This is the official website for the Kitsune project featuring the Pass Collection, $KIT token, and Genesis Collection.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS v4
- **Fonts:** Playfair Display (headings), Inter (body)
- **Deployment:** Vercel / GitHub Pages

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Local Development

1. Clone the repository:
   \`\`\`bash
   git clone https://github.com/your-username/kitsune-website.git
   cd kitsune-website
   \`\`\`

2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

3. Run the development server:
   \`\`\`bash
   npm run dev
   \`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

\`\`\`bash
npm run build
\`\`\`

### Static Export (for GitHub Pages)

Add to `next.config.mjs`:
\`\`\`js
const nextConfig = {
  output: 'export',
  images: { unoptimized: true }
}
\`\`\`

Then run:
\`\`\`bash
npm run build
\`\`\`

The static files will be in the `out` folder.

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect the repository to Vercel
3. Vercel will auto-detect Next.js and deploy

### GitHub Pages

1. Enable static export in `next.config.mjs`
2. Add a GitHub Actions workflow (`.github/workflows/deploy.yml`):

\`\`\`yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - run: npm ci
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./out
\`\`\`

3. Enable GitHub Pages in repository settings (source: gh-pages branch)

## Customization

### Change Theme Colors

Edit `app/globals.css` and update the CSS variables:

\`\`\`css
:root {
  --kitsune-bg: #0b0d10;      /* Background */
  --kitsune-cream: #F8EFE2;   /* Headings */
  --kitsune-teal: #46D7C7;    /* Accent/Buttons */
  --kitsune-gray: #bfc5c9;    /* Body text */
}
\`\`\`

### Update Navigation Links

Edit `components/navbar.tsx`:

\`\`\`tsx
const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  // Add or modify items
]
\`\`\`

### Update Social Links

Edit `components/footer.tsx` to change:
- X (Twitter): `https://x.com/Kitsune9T_`
- Linktree: `https://linktr.ee/Kitsune9T_`
- Gitbook: `https://docs.kitsune.example`

### Update Team Members

Edit `components/team-section.tsx` and modify the `teamMembers` array.

### Update Images

Replace the image URLs in each component with your own hosted images.

## Image Mapping

| Section | File | Component |
|---------|------|-----------|
| Logo | logo.png | navbar.tsx, footer.tsx |
| Favicon | favicon.png | layout.tsx |
| Hero Background | home-background.png | hero-section.tsx |
| About | about-image.png | about-section.tsx |
| Team | team-*.png | team-section.tsx |

## Project Structure

\`\`\`
├── app/
│   ├── globals.css      # Theme & animations
│   ├── layout.tsx       # Root layout, fonts, meta
│   └── page.tsx         # Main page
├── components/
│   ├── navbar.tsx       # Fixed navigation
│   ├── hero-section.tsx # Hero with CTA
│   ├── about-section.tsx
│   ├── roadmap-section.tsx
│   ├── team-section.tsx
│   ├── utility-section.tsx
│   └── footer.tsx
└── README.md
\`\`\`

## Custom Domain Setup

### Vercel
1. Go to Project Settings > Domains
2. Add your custom domain
3. Update DNS records as instructed

### GitHub Pages
1. Add a `CNAME` file to `public/` with your domain
2. Update DNS records to point to GitHub Pages

## License

© 2025 Kitsune. All rights reserved.
