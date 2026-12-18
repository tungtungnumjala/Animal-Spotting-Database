# 🐾 Animal Spotting Collection — Enhanced Fork

This repository is a forked and enhanced version of the **Animal Spotting Collection** web application. It builds upon the original codebase with a focus on **UI/UX refinement, full mobile responsiveness, cloud database migration, and production deployment**.

*Original project credits: [@Kittikav1n](https://github.com/Kittikav1n), [@tungtungnumjala](https://github.com/tungtungnumjala)*

---

## ✨ Key Enhancements & What Was Built

### 🎨 Frontend (Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui)
- **Unified Design System & Layout Consistency:** Standardized modal containers (`max-w-[520px]`), rounded surfaces (`rounded-xl sm:rounded-2xl`), overlays, borderless lowercase `back` navigation pills, and uniform form field ratios (`h-10`, `space-y-3.5`, `max-w-[380px]`) across `Profile`, `Change Password`, and `Collection` views.
- **Profile Settings & Change Password Refinement:**
  - Polished input groups with consistent typography, icon sizing, and subtle password dot placeholders (`••••••••••••`).
  - Integrated clear visual states for editing, saving, discarding changes, and error/success feedback.
- **Mobile-First Navigation & Responsiveness:**
  - Optimized the mobile bottom navigation bar (`h-[60px]`, compact icon/label proportions) for better thumb reach and screen efficiency.
  - Added safe-area bottom insets (`env(safe-area-inset-bottom)`) and proper clearance across all scrollable pages so content is never obscured by the navigation bar.
- **Enhanced `MobileSpotDrawer`:**
  - Implemented smooth snap-level dragging (`peek` / `half` / `full`) with responsive typography, overflow-safe author/maps headers, and adaptive single/multi-photo grids.
  - Improved touch targets and `duration-300` transitions for smoother mobile interaction.
- **Collection Page UX:**
  - Added clean underline tabs for switching between **My Spots** and **Saved** with live item counts.
  - Optimized grid and detail views for small mobile screens (`320px–430px`), tablets, and desktops.
  - Integrated edit/delete workflows and a full-screen photo viewer modal.

### ⚙️ Backend & Database (Express.js, Prisma, TiDB)
- **Cloud Database Migration:** Transitioned the existing local MySQL (`animal_spotting_db`) schema and seed data (`animal`, `category`, `photo`, `spot`, `spotted_in`, `user`) to **TiDB Cloud** using the Prisma MariaDB adapter for reliable cloud hosting.
- **API & Deployment Readiness:** Configured environment variables (`NEXT_PUBLIC_API_URL`, CORS, and database connection URLs) and decoupled repository deployment using:
  - **Frontend:** Deployed on **Vercel**
  - **Backend:** Deployed on **Render**
  - **Database:** Hosted on **TiDB Cloud**
  - **Media Storage:** Presigned URL uploads (Cloudflare R2) for profile avatars and spot photos.

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | Next.js (App Router), React, TypeScript, Tailwind CSS, shadcn/ui, Lucide Icons, Leaflet.js |
| **Backend** | Node.js, Express.js, Prisma ORM, Axios |
| **Database** | MySQL / TiDB Cloud |
| **Deployment** | Vercel (Frontend), Render (Backend), TiDB Cloud (DB) |

---

## 🚀 Getting Started

### Frontend Setup
1. Clone this repository and install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:8000
   ```
   *(For production on Vercel, set `NEXT_PUBLIC_API_URL` to your deployed Render backend URL without a trailing slash.)*
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Backend Setup
1. Navigate to the backend repository and install dependencies:
   ```bash
   npm install
   ```
2. Configure your `.env` file with your TiDB/MySQL `DATABASE_URL`, CORS origin, and Cloudflare R2 storage credentials.
3. Generate the Prisma client and start the server:
   ```bash
   npx prisma generate
   npm run dev
   ```

---

## 🙏 Credits
Based on the original **Animal Spotting Collection** project by **Kittikav1n** and **tungtungnumjala**, forked and further developed for improved responsiveness, UI/UX consistency, and cloud deployment.