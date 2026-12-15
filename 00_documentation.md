# Project Overview

This portfolio application is designed for **Visitors and Admins** to showcase
projects, skills, and contact information. Below are concise, sectioned
explanations for each part of the project.

---

## 1. Visitor Section

This section explains how visitors interact with the portfolio website.

### 1.1. How do visitors view the homepage?

- **Answer:** Visitors land on `index.php` (or `index.html`), which displays
  the owner's introduction, featured projects, and navigation to other sections.

### 1.2. How do visitors browse projects?

- **Projects page:** `projects.php` lists all projects with titles, short
  descriptions, and thumbnails.
- **Project detail:** `project.php?id=X` shows the full description, tech stack,
  and links for a single project.

### 1.3. How do visitors view skills and experience?

- **Skills:** `skills.php` displays a categorized list of technical skills.
- **Experience:** `experience.php` shows a timeline of work/education history.

### 1.4. How do visitors contact the owner?

- **Contact form:** `contact.php` allows visitors to submit a name, email, and
  message. Submissions are stored in the `messages` table (or sent via email).

---

## 2. Admin Section

This section explains how the portfolio owner manages content.

### 2.1. How does the admin log in and log out?

- **Login:** `admin/login.php` authenticates the owner using email and password.
- **Logout:** `admin/logout.php` ends the admin session.
- Admin pages are protected by session checks.

### 2.2. How does the admin manage projects?

- `admin/add_project.php` — add a new project with title, description, image,
  and link.
- `admin/edit_project.php` — edit an existing project.
- `admin/delete_project.php` — remove a project.
- `admin/manage_projects.php` — view and manage all projects.

### 2.3. How does the admin manage skills and experience?

- `admin/manage_skills.php` — add, edit, or delete skill entries.
- `admin/manage_experience.php` — add, edit, or delete experience entries.

### 2.4. How does the admin view messages?

- `admin/messages.php` — lists all contact form submissions.

---

## 3. Security Notes

- Passwords hashed with `password_hash()` / verified with `password_verify()`.
- All queries use prepared statements (SQL injection protection).
- Output escaped with `htmlspecialchars()` (XSS protection).
- Admin pages protected by session checks.
- Image uploads limited to JPG, PNG, GIF, WEBP with unique file names.
