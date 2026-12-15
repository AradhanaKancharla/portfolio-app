# Step-by-Step Documentation for Data Setup

> **Note:** This project is a **static frontend** built with HTML5, CSS3, and
> **vanilla JavaScript**. It does **not** use a database or backend server.
> Instead, all apps persist data in the browser using **`localStorage`**.
> This document explains how to set up, run, and test the project end-to-end.

---

## Step 1: Prerequisites

1. Install a modern browser (Chrome, Edge, Firefox, or Safari).
2. **Node.js is optional** — only needed if you want to serve the site with
   `npx serve`. Download it from https://nodejs.org/ if required.
3. No database (MySQL/PostgreSQL/MongoDB) is required.

Verify Node.js (optional):
```bash
node -v
npm -v
```

---

## Step 2: Cloning the Project

```bash
git clone https://github.com/AradhanaKancharla/portfolio-app.git
cd portfolio-app
```

Project structure:
```
portfolio-app/
├── apps/            # Calculator, Expense Tracker, To-Do List, Weather App
├── assets/          # Logo and images
├── css/             # Styles
├── js/              # Shared scripts
├── index.html       # Main portfolio landing page
└── README.md
```

---

## Step 3: Running the Project

### Option A — Open directly (simplest)

Open `index.html` in your browser.

### Option B — Serve locally with Node.js

```bash
npx serve .
```
Then open the URL shown in the terminal (usually `http://localhost:3000`).

### Option C — Serve locally with Node.js HTTP server (no packages)

```bash
npx http-server -p 8000
```
Then open `http://localhost:8000/`.

---

## Step 4: Understanding `localStorage` (Instead of a Database)

Each app stores its data under browser `localStorage` keys:

| App | Data Stored | Key(s) |
|---|---|---|
| Calculator | Calculation history | defined in `apps/calculator` JS |
| Expense Tracker | Expenses & budgets | defined in `apps/expense-tracker` JS |
| To-Do List | Tasks and status | defined in `apps/todo` JS |
| Weather App | Cached weather / API key | defined in `apps/weather` JS |

> Open the corresponding JavaScript file in each app folder to confirm the exact
> key names used.

---

## Step 5: Testing Persistence

1. Open the portfolio in your browser (`index.html` or local server URL).
2. Use any app — e.g., add a task in the **To-Do List** or an expense in the
   **Expense Tracker**.
3. Reload the page — the data should still be present.
4. Open **DevTools → Application → Local Storage** to inspect stored values.
5. To reset data, clear the relevant key(s) or click **Clear site data**.

Test all four apps:
- **Calculator:** evaluate expressions, check history persists after reload.
- **Expense Tracker:** add expense, set budget, verify progress bars.
- **To-Do List:** add/edit/filter tasks, confirm progress bar updates.
- **Weather App:** search a city, verify forecast loads (or mock fallback).

---

## Step 6: Configuring the Weather App API (Optional)

The Weather App uses the **OpenWeatherMap Fetch API**.

1. Get a free API key from https://openweathermap.org/api.
2. Open the Weather app's JavaScript file (inside `apps/weather/`).
3. Replace the placeholder API key with your own.
4. Save and reload the page.

> Do **not** commit your real API key to GitHub. Use a placeholder in the repo
> and keep the real key local.

---

## Step 7: Deployment

Since this is a static site, deploy to any static host:

- **GitHub Pages:** push repo → Settings → Pages → select branch.
- **Netlify / Vercel:** connect the repo, no build command needed.

---

## Step 8: Next Steps

1. Test all four apps end-to-end in the browser.
2. Confirm API key is not committed.
3. Deploy the site and verify all links and assets load.
4. **Optional upgrade:** add a Node.js/Express backend + database if you want
   cross-device persistence instead of `localStorage`.
