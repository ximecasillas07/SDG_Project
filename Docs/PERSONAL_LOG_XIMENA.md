# Personal Log and Peer Assessment
**Member:** Ximena Adelec Casillas
**Project:** Mexico Health Portal

---

## Project Prototype 
## 1. Self-Assessment of Work Executed

### Tasks Completed:
* **Repository Management:** Set up the GitHub repository on my local environment for all team code uploads.
* **HTML Architecture:** Made the `index.html` code using the Bootstrap components provided by Valeria. 
* **AI check:** Sent a prompt to an AI to check our HTML setup, removed any unwanted code it provided (like the unneeded Hero/Home section), and refined code comments
* **Debugging:** Fixed script execution failures and later removed complex JS logic before sending the prototype url to ensure the prototype was easy to understand.

### Learnings and Reflection:
* I realized the importance of keeping prototype code readable and fully understood by every team member rather than blindly copying and pasting AI-generated blocks. Stripping away unnecessary scripts early on prevented confusion and gave us a clean baseline to build upon.
* I learned how to combine standard semantic HTML structure with Bootstrap's responsive grid classes, which taught me how layout components fit together cleanly—a concept that later made migrating into modular React components much more intuitive.

---

## 2. Peer reflection

### Valeria Arias
* **Assessment:** Valeria helped me directly while building `index.html` by sourcing the exact Bootstrap templates that matched what I wanted to include, which made our workflow very efficient. She also kept the entire team organized by maintaining our development logs, checking in on every modification we made, and tracking all AI usage across the codebase.

### Alejandra Eguiarte 
* **Assessment:** Alejandra gave the website the overall visual identity requested for the submission based on our team discussions, and the custom transitions she added gave the interface a polished feel. Because I have prior experience with HTML, clean styling is something I value deeply in web projects, so I really appreciated the care she put into `styles.css`.

---

## Project Beta 
## 1. Self-Assessment of Work Executed

### Tasks Completed:
* **Mexico Map:** To fix the previous Mexico map we had, I used Geogebra by putting a SVG Mexico map image into GeoGebra, then I traced each state's exact borders from north to south. With the generated coordinates and reference screenshots I processed into a structured states.json file, creating the foundational boundary data needed to render an accurate interactive map. I made sure that the IDs of the states connected to the information so that when you cliked on a state you would get that specific state's data.
* **Project file organization:** I separated the different css and js to keep our code more structured.
* **Connected API:** I connected the created API to the map so that the information would load when you click on a state.

### Learnings and Reflection:
* I learned how to use GeoGebra in a completely new way by superimposing a reference image to trace exact geographic state outlines, a tool I had previously only used for math graphs. Turning raw coordinate geometry into a structured `states.json` file showed me how spatial data powers interactive web visualizations.
* I learned the importance of rigorous human verification when working with AI, because even when I supplied exact coordinate points, the AI would occasionally fabricate its own numbers instead of preserving mine. Double checking every generated coordinate reinforced how critical human oversight is whenever AI assists with data processing.

---

## 2. Peer reflection

### Valeria Arias
* **Assessment:** Valeria contributed heavily during the Beta submission. She built the new HTML pages, transformed the site from a generic Bootstrap look into our own custom design vision, and initiated the concept for the Mexico map. Thanks to her initial polygon draft of the map, I was able to figure out how to extract exact coordinates and structure the SVG state links cleanly.

### Alejandra Eguiarte
* **Assessment:** Alejandra made it possible to serve the real health data we wanted on our site. She conducted the research into official Mexican health sources and integrated Express and our custom REST APIs so the interactive map could fetch and display live information properly.

---

## Project Final 
## 1. Self-Assessment of Work Executed

### Tasks Completed:
* **Legacy Codebase Audit and Cleanup:** Audited the existing repository prior to migrating to React, resolving an invalid `444` HTTP status code in `authRoutes.js`, fixing a charset typo in `resources.html`, and identifying the active `calculator.js` pipeline over deprecated scripts.
* **Full Migration to React:** Initialized a modern React + Vite application and migrated 100% of the portal's views into modular components inside `frontend/src/`, including `Home.jsx`, `About.jsx`, `Resources.jsx`, `Calculator.jsx` (with the animated WHO BMI spectrum pointer and MongoDB profile sync), `Auth.jsx`, `Profile.jsx`, and `Mexico.jsx` (the interactive 32-state SVG map). Built global `AuthContext` and `ProtectedRoute` components for persistent JWT session management.
* **Monorepo Restructuring and Concurrent Execution:** Reorganized the repository into cleanly separated `backend/` and `frontend/` directories. Configured Vite's development proxy, fixed Express 5 wildcard catch-all routing (`{/*path}`) for serving the production React bundle, made MongoDB connection handling resilient in `db.js`, and set up `concurrently` in the root `package.json` alongside `HOW_TO_RUN.md` so the team can boot both servers from one terminal.

### Learnings and Reflection:
* I learned how to architect a single-page application in React by breaking monolithic HTML pages into reusable components backed by centralized state. Migrating complex interactive features like the map and the bmi spectrum gauge taught me how React's declarative rendering and hooks replace manual DOM manipulation while keeping UI state predictable.
* I gained deep practical experience configuring full-stack build and routing pipelines when connecting Vite with Express. Troubleshooting 502 proxy collisions, Express 5 `PathError` wildcard syntax, and single-command execution with `concurrently` taught me how development servers, API proxies, and production static bundles interact.
* I reinforced the value of auditing legacy code before refactoring, as catching HTTP status bugs and duplicate scripts early prevented subtle errors from carrying over into our React architecture and made it much smoother for my teammates to build new features on top of the migrated codebase.

---

## 2. Peer reflection

### Valeria Arias
* **Assessment:** Valeria built critical security and account-management features across the Final stage while keeping our team documentation thorough. She implemented the `signup` registration pipeline with password hashing, JWT issuance, Regex input validation, and a resilient 32-state fallback so dropdowns never break if the external postal API times out. She worked on the initial my profile integration and built the complete Edit Profile feature, all while maintaining `Development_log.md` and `PROMPT_LOG.md`.

### Alejandra Eguiarte
* **Assessment:** Alejandra was essential in tying our backend APIs and cross-page health metrics together during the Final phase. In Session 11, she registered an official COPOMEX/SEPOMEX API key to replace our test credentials, centralized external state-fetching logic into `stateRoutes.js` to eliminate duplicate code, and collaborated with Valeria to connect the BMI calculator to `/update-bmi` so calculated metrics automatically persist in MongoDB and display on the user's profile. She also took charge of implementing the full non-account CRUD functionality in Session 15 to complete our core functional requirements.
