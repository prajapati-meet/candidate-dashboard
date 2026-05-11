# TalentDesk — Candidate Management Dashboard

> Built for the **Upteky Solution Pvt. Ltd.** Developer Internship Assignment

A responsive, feature-rich Candidate Management Dashboard built with **React.js**, **Tailwind CSS**, and real **API integration**.

---

## Live Demo

> 🚀 Deploy to Netlify: see [Deployment](#deployment) section below

---

## Features

### Core
- 📋 **Candidate Listing** — Grid view with name, email, college, skills, status
- 🔍 **Search & Filter** — Search by name/email/college; filter by application status
- 👤 **Candidate Detail View** — Full profile with bio, links, GPA, education, skills
- ➕ **Add Candidate Form** — Fully validated form with real-time error handling
- 🌐 **API Integration** — Live user data from [DummyJSON](https://dummyjson.com/users)

### Bonus Features ✨
- 🌙 **Dark Mode** — Toggle with persistence (localStorage)
- 📄 **Pagination** — 6 candidates per page with page controls
- 💾 **State Management** — React Context + useReducer (no Redux needed)
- 🎬 **Animations** — Staggered card entry, hover effects, transitions
- 📱 **Mobile-first** — Fully responsive on all screen sizes
- 🗃️ **Local Persistence** — Candidates saved to localStorage

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| UI Framework | React 18 |
| Styling | Tailwind CSS 3 |
| Routing | React Router v6 |
| State | React Context + useReducer |
| API | DummyJSON (public API) |
| Fonts | Syne + DM Sans + JetBrains Mono |
| Deployment | Netlify |

---

## Prerequisites

Before running this project, make sure you have:

| Tool | Version | Check command |
|------|---------|--------------|
| Node.js | 16+ (18 recommended) | `node --version` |
| npm | 8+ | `npm --version` |
| Git | Any | `git --version` |

> **Download Node.js:** https://nodejs.org (choose LTS version)

---

## Setup & Installation

### Step 1 — Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/candidate-dashboard.git
```

### Step 2 — Navigate into the project folder

```bash
cd candidate-dashboard
```

### Step 3 — Install all dependencies

```bash
npm install
```

> This installs React, Tailwind CSS, React Router, and all other packages listed in `package.json`. Takes about 1–2 minutes.

### Step 4 — Start the development server

```bash
npm start
```

> The app will open automatically at **http://localhost:3000**

---

## Project Structure

```
candidate-dashboard/
├── public/
│   └── index.html              # HTML shell with Google Fonts
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           # Top nav with dark mode toggle
│   │   ├── CandidateCard.jsx    # Card shown in grid view
│   │   ├── SearchFilter.jsx     # Search input + status filter buttons
│   │   ├── StatsBar.jsx         # Count per status (top of dashboard)
│   │   ├── StatusBadge.jsx      # Coloured pill for status
│   │   └── Pagination.jsx       # Page navigation controls
│   ├── context/
│   │   └── CandidateContext.jsx # Global state (candidates, search, filter, dark mode)
│   ├── data/
│   │   └── candidates.js        # Mock candidates + status styles + skills list
│   ├── hooks/
│   │   └── useApi.js            # Generic fetch hook with loading/error state
│   ├── pages/
│   │   ├── Dashboard.jsx        # Main listing page
│   │   ├── CandidateDetail.jsx  # Full profile view
│   │   ├── AddCandidate.jsx     # Validated form page
│   │   └── ApiUsers.jsx         # DummyJSON live API page
│   ├── App.jsx                  # Router + Provider wrapper
│   ├── index.js                 # React DOM entry point
│   └── index.css                # Tailwind directives + global styles
├── tailwind.config.js           # Custom colors, fonts, animations
├── postcss.config.js            # PostCSS for Tailwind
└── package.json                 # Dependencies + scripts
```

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Run development server at localhost:3000 |
| `npm run build` | Create optimised production build in `/build` |
| `npm test` | Run test suite |

---

## Deployment

### Netlify (Recommended)

1. Run `npm run build` to create the production build
2. Go to [netlify.com](https://netlify.com) → **Add new site** → **Deploy manually**
3. Drag and drop the `/build` folder
4. Your site is live! 🎉

**Or via Netlify CLI:**
```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=build
```

### GitHub Pages

```bash
npm install --save-dev gh-pages
# Add to package.json scripts: "deploy": "gh-pages -d build"
npm run build
npm run deploy
```

---

## API Integration

The **API Users** page fetches live data from:

```
GET https://dummyjson.com/users?limit=30
```

Features:
- Loading skeleton animation while fetching
- Error state with friendly message
- Search filter on returned data
- Pagination (9 per page)

---

## Validation Rules

| Field | Rule |
|-------|------|
| Name | Required, min 3 characters |
| Email | Required, valid email format |
| Phone | Required, valid phone format |
| College | Required |
| Degree | Required |
| Graduation Year | Required, 2020–2030 |
| Skills | At least one required |
| GitHub / LinkedIn / Portfolio | Optional, must be valid URL if provided |

---

## Author

Built for Upteky Solution Pvt. Ltd. Developer Internship Task  
Stack: React · Tailwind CSS · React Router · Context API · DummyJSON
