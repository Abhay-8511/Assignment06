# Assignment 6: Laundry Pro – Simple Web Server with Node.js

## 🎯 Objective
Build a basic web server using Node.js `http` module that handles multiple routes and serves corresponding HTML pages.

---

## 📂 Project Structure

Assign06/
├── server.js # Main entry point (creates server)
├── router.js # Router logic for handling routes
├── package.json # Project metadata
├── package-lock.json # Lockfile
└── public/ # Static files (HTML + CSS)
├── home.html
├── about.html
├── contact.html
├── services.html
├── booking.html   # this hit 404 not found
├── styles.css


---

## ⚙️ How the Server Works
- **server.js**
  - Creates an HTTP server using Node’s built-in `http` module.
  - Logs every request and forwards it to the router.
  - Listens on port `3000`.

- **router.js**
  - Defines valid routes: `/home`, `/about`, `/contact`, `/services`.
  - Serves HTML and CSS files asynchronously using `fs.promises`.
  - Returns **200 OK** for valid routes.
  - Returns **404 Not Found** and serves a custom `404.html` for invalid routes (e.g., `/booking`).
  - Includes error handling to return **500 Internal Server Error** if something unexpected occurs.

- **public/**
  - Contains all static content: HTML pages and styles.
  - `styles.css` provides layout, full-width design, responsive navbar, hero section, and services grid.

---

## 🛠️ Routes Implemented
- `/home` → Homepage with hero banner and CTA.
- `/about` → About page describing Laundry Pro.
- `/contact` → Contact information.
- `/services` → Grid of laundry services.
- `/booking` (non-existent intentionally) → triggers **404 custom page**.

---

## 🚀 How to Run
1. Install **Node.js** (v16+ recommended).
2. Extract the project folder.
3. Open a terminal in the folder.
4. Run:
   ```bash
   node server.js
   ```
---

## Open a browser and visit:

1. [(http://localhost:3000/home)]
2. [(http://localhost:3000/about)]
3. [(http://localhost:3000/contact)]
4. [(http://localhost:3000/services)]
5. [(http://localhost:3000/booking)] → shows 404 page

---

## Features

- Modular code (server.js + router.js).

- Custom 404 Not Found page.

- Styled with CSS (responsive navbar, hero, grid layout).

- Uses asynchronous file operations.

- Demonstrates error handling.

- Logs all incoming requests.