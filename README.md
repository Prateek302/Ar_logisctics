# AR Logistics Website

Responsive marketing website for **AR Logistics**, built with React 19, TypeScript, Vite, and Tailwind CSS v4.

## Project Structure

```text
ar-logistics-website/
├── public/
│   ├── favicon.png
│   └── assets/
│       ├── ar-logo.jpg
│       ├── fleet.png
│       ├── hero-truck.png
│       ├── warehouse.png
│       └── clients/           # Client brand logos
├── src/
│   ├── components/            # Reusable UI components (Header, Footer, Icon, forms)
│   ├── data/                  # Shared services, fleet, client, and route data
│   ├── pages/                 # Route views (Home, About, Services, Fleet, Track, Clients, Contact, Quote, Portal)
│   ├── styles/                # Global CSS and Tailwind v4 theme
│   ├── App.tsx                # Client-side route layout
│   └── main.tsx               # React root entry
├── index.html                 # HTML entry with SEO and favicon metadata
├── package.json               # Project scripts and dependencies
├── tsconfig.json              # TypeScript configuration
├── vercel.json                # SPA rewrite rules for Vercel deployment
└── vite.config.ts             # Clean Vite + React + Tailwind configuration
```

## Local Development

```bash
# Install dependencies (pnpm or npm)
pnpm install
# or: npm install

# Start local dev server
pnpm dev
# or: npm run dev

# Build for production
pnpm build
# or: npm run build
```

## Deploy to GitHub & Vercel

1. **Upload to GitHub**:
   - Create a new repository on [GitHub](https://github.com/new).
   - Unzip this folder and push the contents of `ar-logistics-website/` (so `package.json` is at the repository root):
     ```bash
     cd ar-logistics-website
     git init
     git add .
     git commit -m "Initial commit: organized AR Logistics website"
     git branch -M main
     git remote add origin https://github.com/<your-username>/<your-repo>.git
     git push -u origin main
     ```
2. **Go Live on Vercel**:
   - Sign in at [Vercel](https://vercel.com/) and click **Add New → Project**.
   - Import your GitHub repository.
   - Vercel automatically detects **Vite** (`Build Command: vite build`, `Output Directory: dist`).
   - Click **Deploy**. The included `vercel.json` ensures direct links and page refreshes on `/about`, `/services`, `/fleet`, `/track`, `/clients`, `/contact`, `/quote`, and `/portal` all work without 404 errors.
