# Premium Social Media Studio

A high-fidelity, production-grade web application that transforms unstructured ideas into brand-consistent, high-converting social media creatives (Carousels, Posts, and Stories).

This project features a Canva-inspired UI/UX, an intelligent AI-generation simulator, "Co-Pilot" hook validation algorithms, and an integrated high-quality PNG browser export suite. 

## Tech Stack
- **Framework:** React + Vite
- **Styling:** Vanilla CSS (Custom Design System, Glassmorphism, Micro-animations)
- **State Management:** React Context API
- **Icons:** Lucide-React
- **Exporting:** html2canvas

---

## Deploying to Vercel (Production)

Deploying this Studio to Vercel is highly recommended for the fastest global edge-caching and CI/CD pipelines.

### Option 1: Deploy via Vercel Dashboard (Easiest)

1. Push your local project to a GitHub, GitLab, or Bitbucket repository.
2. Go to your [Vercel Dashboard](https://vercel.com/dashboard) and click **"Add New..." > "Project"**.
3. Import your specific Git repository.
4. Vercel will automatically detect that this is a **Vite** project and configure the build settings for you:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
5. Click **Deploy**. Vercel will build everything and give you a live production URL in under 2 minutes!

### Option 2: Deploy via Command Line (Vercel CLI)

If you prefer deploying directly from your local terminal without pushing to GitHub first:

1. Install the Vercel CLI globally (if you haven't already):
   ```bash
   npm install -g vercel
   ```
2. Log into your Vercel account:
   ```bash
   vercel login
   ```
3. Run the deployment command from the root of your project:
   ```bash
   vercel
   ```
4. Answer the terminal prompts (you can just hit **Enter** to accept the defaults for a new project).
5. To deploy straight to production, run:
   ```bash
   vercel --prod
   ```

### Post-Deployment Notes
Since this is currently a frontend-only application using local mock state for the AI Studio, no special Server Environment Variables are required for Vercel. 

*If you connect the backend to a real LLM in the future, remember to add your `VITE_API_URL` into the **Environment Variables** tab inside your Vercel project settings.*
