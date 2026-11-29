# InstaResume — AI Resume Generator

[![CI](https://github.com/kushwith03/ai-resume-builder/actions/workflows/ci.yml/badge.svg)](https://github.com/kushwith03/ai-resume-builder/actions/workflows/ci.yml)
[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-059669?style=flat&logo=vercel)](https://ai-resume-builder-sigma-jet.vercel.app/home)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react&logoColor=black)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=flat&logo=nodedotjs&logoColor=white)](https://expressjs.com/)
[![Gemini AI](https://img.shields.io/badge/Google-Gemini_AI-4285F4?style=flat&logo=google&logoColor=white)](https://ai.google.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=flat&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

A high-performance full-stack AI resume generation platform built with **React, Node.js, Gemini AI, and Tailwind CSS**, delivering real-time debounced live preview, job-description keyword optimization, and client-side vector PDF export — adopted by **50+ active peer applicants**.

## Live Deployments

- **Frontend (Vercel):** [https://ai-resume-builder-sigma-jet.vercel.app/home](https://ai-resume-builder-sigma-jet.vercel.app/home)
- **Backend API Health (Render):** [https://instaresume-api-8o52.onrender.com/api/health](https://instaresume-api-8o52.onrender.com/api/health)

---

## System Architecture

```mermaid
flowchart LR
    UI["React + React Hook Form<br/>(Debounced State <100ms)"] --> ATS["Client ATS Scorer<br/>(JD Keyword Gap Analysis)"]
    UI --> PDF["@react-pdf/renderer<br/>(Client-Side Vector PDF)"]
    UI --> API["Express REST API<br/>(/api/v1 & /api/v1/auth)"]
    API --> Auth["JWT + Bcryptjs<br/>(Auth Middleware)"]
    API --> Gemini["Google Gemini AI<br/>(Retry + Fallback Model)"]
    API --> Mongo["MongoDB (Mongoose)<br/>(Resumes, Users, Analytics)"]
```

---

## Key Engineering Highlights

- **Real-Time Debounced Resume Engine:** Built with **React Hook Form** and debounced state synchronization (`src/hooks/useDebounce.js`) for **sub-100 ms live preview rendering** alongside real-time ATS keyword gap scoring (`src/services/atsService.js`).
- **Google Gemini AI Content Synthesis:** Express backend (`server/src/services/aiService.js`) integrates the `@google/generative-ai` SDK with automatic retry and fallback model handling to analyze job descriptions and synthesize keyword-optimized resume JSON.
- **Client-Side Vector PDF Export:** Engineered zero-server-overhead vector PDF generation via **`@react-pdf/renderer`** (`src/Components/ResumePDF.jsx` and `src/Components/PDF/*`), producing crisp, ATS-parsable, customizable templates.
- **Full-Stack Persistence & Security:** JWT authentication (`server/src/middleware/auth.js`), `bcryptjs` password hashing, HTTP-only cookie support, and Mongoose persistence for user resumes and analytics.

---

## Tech Stack

- **Frontend:** React 18, Vite, React Hook Form, Tailwind CSS, DaisyUI, `@react-pdf/renderer`
- **Backend:** Node.js, Express.js, JWT, `bcryptjs`
- **Database:** MongoDB (Mongoose)
- **AI Integration:** Google Generative AI (`@google/generative-ai`)
- **Deployment & CI:** Vercel (Frontend), Render (API), GitHub Actions (ESLint + Unit Tests + Vite Build)

---

## Setup & Local Development

1. **Clone & Install:**
   ```bash
   git clone https://github.com/kushwith03/ai-resume-builder.git
   cd ai-resume-builder
   npm install
   cd server && npm install && cd ..
   ```

2. **Environment Configuration:**
   - Root `.env` (Frontend):
     ```env
     VITE_API_BASE_URL=http://localhost:8080/api/v1
     ```
   - `server/.env` (Backend):
     ```env
     MONGODB_URI=your_mongodb_connection_string
     JWT_SECRET=your_secure_secret
     GEMINI_API_KEY=your_google_gemini_api_key
     ```

3. **Run & Verify:**
   ```bash
   # Terminal 1 — Frontend (Vite)
   npm run dev

   # Terminal 2 — Backend (Express)
   cd server && npm start

   # Lint, Unit Tests & Production Build
   npm run lint && npm test && npm run build
   ```

---

## Author

**R Khushwith Kumar** — Software Engineer  
[Portfolio](https://rkhushwith-portfolio.vercel.app) • [GitHub](https://github.com/kushwith03) • [LinkedIn](https://www.linkedin.com/in/kushwith03/) • [LeetCode](https://leetcode.com/u/kushwith_03/)
