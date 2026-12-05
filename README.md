# ClubJoin – College Club Registration Portal

A responsive, student-friendly college club registration web application built using pure **HTML5**, **CSS3**, and **vanilla JavaScript** — with zero external frameworks  or  libraries.

---

## Features

- **Modern Responsive UI:** Clean indigo & teal theme designed for mobile, tablet, and desktop viewports.
- **Student Registration Form:**
  - **Student Name** (text input)
  - **Department** (`CSE`, `IT`, `ECE`, `EEE`, `Mechanical`, `Civil`, `AI & DS`)
  - **Email Address** (email input with regex validation)
  - **Club Choice** (`Coding Club`, `Photography Club`, `Music Club`, `Dance Club`, `Sports Club`, `Literary Club`, `Robotics Club`)
- **JavaScript Form Validation:**
  - Checks that all fields are filled in.
  - Validates email format using a regular expression.
  - Prevents duplicate registrations with the same email address (case-insensitive).
  - Displays clear inline error messages and a confirmation banner on success.
- **Dynamic Student Directory & LocalStorage:**
  - Displays registered students immediately below the registration form using DOM manipulation.
  - Persists registrations in browser `localStorage` so records survive page refreshes.
  - Includes a **Delete** button on every card to remove a registration immediately.
  - Shows a friendly empty state message when there are no registered students.
- **Extra Student-Friendly Tools:**
  - Live **Total Registered** student counter in both the header and directory section.
  - Real-time **Search Box** to filter registered students by **name** or **department**.
  - Quick-select club pills in the welcome section.

---

## Project Structure

```text
ClubJoin/
├── index.html   # Semantic HTML structure for header, hero, form, list, and footer
├── style.css    # Responsive vanilla CSS styling, cards, shadows, and hover effects
├── script.js    # Form validation, LocalStorage persistence, search, and DOM updates
└── README.md    # Project overview, local run guide, and Git/GitHub upload instructions
```

---

## Running Locally

1. Open `index.html` directly in any modern browser (Chrome, Edge, Firefox, Safari), **or**
2. Serve the folder using a simple local HTTP server (for example, VS Code Live Server or Node):
   ```bash
   npx serve .
   ```

---

## Uploading to GitHub (Git Instructions)

This folder is already initialized as a Git repository with all project files committed. Follow these steps to push it to GitHub:

1. **Create a new repository on GitHub:**
   - Sign in at [github.com](https://github.com) and click **New repository** (`+` icon -> *New repository*).
   - Name the repository **`ClubJoin`** (or any name you prefer).
   - Keep **"Add a README file"** unchecked (since this repository already has one).
   - Click **Create repository**.

2. **Connect your local repository to GitHub:**
   Replace `YOUR_USERNAME` with your GitHub username:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/ClubJoin.git
   ```

3. **Rename the default branch to `main` (if needed) and push:**
   ```bash
   git branch -M main
   git push -u origin main
   ```

4. **Future updates workflow:**
   ```bash
   git status
   git add .
   git commit -m "Describe your update here"
   git push
   ```

---

© 2026 ClubJoin – College Club Registration Portal
