# Project Overview

This project is a modern, glassmorphism-styled developer portfolio built as a
single static website. It includes **four fully-functional mini apps** that run
entirely in the browser using **vanilla JavaScript and `localStorage`**. Below
are concise, sectioned explanations for each part of the project.

---

## 1. Portfolio Section

This section explains the main landing page.

### 1.1. How does the portfolio landing page work?

- **Answer:** Opening `index.html` loads the hero section with the developer's
  name/logo, an introduction, and navigation links to the four embedded apps.
  Styles come from `css/` and assets (logo, icons) from `assets/`.

### 1.2. How are the apps accessed?

- The apps live in the `apps/` folder and are linked from the main page.
  Each app has its own HTML/CSS/JS and can also be opened directly.

---

## 2. Apps Included

### 2.1. Calculator

- **Files:** `apps/calculator/`
- **Features:** Expression calculator with history, keyboard support, and live
  preview.
- **Storage:** History is saved in `localStorage`.

### 2.2. Expense Tracker

- **Files:** `apps/expense-tracker/`
- **Features:** Track spending, set budgets, and view category progress bars.
- **Tech:** Bootstrap 5.
- **Storage:** Expenses and budgets are saved in `localStorage`.

### 2.3. To-Do List

- **Files:** `apps/todo/`
- **Features:** Tasks with filters, inline editing, and a progress bar.
- **Storage:** Tasks are saved in `localStorage`.

### 2.4. Weather App

- **Files:** `apps/weather/`
- **Features:** Real-time weather and 5-day forecast using the Fetch API
  (OpenWeatherMap), with a mock fallback if the API is unavailable.

---

## 3. Data & Persistence

- There is **no backend server and no database**.
- All user data (calculator history, expenses, tasks) is stored in the browser
  via **`localStorage`**.
- Clearing browser storage resets the app data.

---

## 4. Security / Deployment Notes

- API keys (e.g., OpenWeatherMap) should not be committed in public repos;
  prefer a placeholder or `.env`-style config if you later add a backend.
- The site is static and can be hosted on GitHub Pages, Netlify, or Vercel.
