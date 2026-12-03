# Development Log SDG Project
**Project Name:** Mexico Health Portal
**Members:** Ximena Casillas, Valeria Arias, Alejandra Eguiarte.
**Active Repository Path:** Monorepo Root

* The following logs are taken in our project group chat then added to the log. 

---

## Session 1 Log Entry

### Session Overview
* **Date:** 03/09/26
* **Module/Feature Scope:** GitHub Repository Initial Setup & Project Architecture Planning
* **Est. Time Invested:** 1.5 hours
* **Active Developers:** Ximena Casillas, Valeria Arias, Alejandra Eguiarte

### Session Goals
- [x] Goal 1: Initialize the official team GitHub repository.
- [x] Goal 2: Define scope and core features for the SDG 3 prototype delivery.
- [x] Goal 3: Determine basic site architecture, page layout styles, and planned interactivity without complex mapping scripts.

### Tasks Completed
* [x] **Repository Setup:** Ximena created the github repository for our project.
* [x] **Prototype Requirements Planning:** Planned what would be included in the prototype: the different sections we wanted included in the map (without making the map itself), the style of the page and any simple functions.

### Challenges Faced
* **Roadblock:**
  * *Challenge:* We were uncertain whether we would see new topics in class the following week and what was a requirement in the prototype submission.
  * *Solution:* Waited until the next class on Tuesday to see if any new topics would be discussed and included in the project, cleared up doubts with the professor as to what the prototype submission needed.

### Documentation & Reference Links
* Git & GitHub Documentation - [Managing Repositories](https://docs.github.com/en/get-started/quickstart/create-a-repo)

### Next Horizon Actions
1. Draft the HTML, Js, and css files.

---

## Session 2 Log Entry

### Session Overview
* **Date:** 08/09/26
* **Module/Feature Scope:** Bootstrap 5 Layout Integration & Calculator Script Linking
* **Est. Time Invested:** 2.0 hours
* **Active Developers:** Ximena Casillas, Valeria Arias, Alejandra Eguiarte

### Session Goals
- [x] Goal 1: Build `index.html` structure leveraging Bootstrap framework components.
- [x] Goal 2: Configure custom styling in `css/styles.css`.
- [x] Goal 3: Implement initial JavaScript file.
- [x] Goal 4: Set up project AI Prompt Log file.

### Tasks Completed
* [x] **Html layout:** Developed the index.html using bootstrap templates and implemented the js script.
* [x] **Css style development:** Developed the style for our website in the .css file.
* [x] **Prompt log implementation:** Created the promt log and added the AI prompts.

### Challenges Faced
* **Roadblock:**
  * *Challenge:* There were doubts about the way the bootstrap templates were arranged, and the calculator system we had integrated was not working properly at the time.
  * *Solution:* After creating the index.html ourseleves, we sent it to an AI to check whether the arragement was correct or not, and the mistake regarding the calculator. We concluded the arragement was correct, and the js link was missing the access to the folder where it resided, fixing it fixed the calculator issue.
 
### Documentation & Reference Links
* Bootstrap 5.3 Documentation - [Layout & Grid System](https://getbootstrap.com/docs/5.3/layout/grid/)

### Next Horizon Actions
* We plan to test and debug our code to make sure everything is working as it should, as well as verify all expected requirements for the prototype submission are met.

---

## Session 3 Log Entry

### Session Overview
* **Date:** 09/09/26
* **Module/Feature Scope:** Script Refactoring & Prototype Submission Cleanup
* **Est. Time Invested:** 1.5 hours
* **Active Developers:** Ximena Casillas, Valeria Arias

### Session Goals
- [x] Goal 1: Clean up `index.html` for the prototype baseline.
- [x] Goal 2: Temporarily remove non-functional JavaScript logic to ensure zero console errors.
- [x] Goal 3: Complete AI prompt logging.

### Tasks Completed
* [x] **Cleaning up HTML:** Refined the index.html, we deleted the js file completely.
* [x] **AI prompt documentation:** Finished adding the prompts that were missing. 

### Challenges Faced
* **Roadblock:**
  * *Challenge:* The js file was difficult for us to understand ever since we implement it.
  * *Solution:* We made the decision to remove the js from our prototype to instead properly implement it in an easier, more readable way in the future.

### Documentation & Reference Links
* MDN Web Docs - [Introduction to the DOM](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction)

### Next Horizon Actions
1. Recieve feedback for the prototype submission.
2. Re-implement a proper js file.
3. Start working on the beta version.

---

## Session 4 Log Entry

### Session Overview
* **Date:** 15/09/26
* **Module/Feature Scope:** Global CSS Theme Customization & Navbar Positioning
* **Est. Time Invested:** 1.0 hour
* **Active Developers:** Valeria Arias

### Session Goals
- [x] Goal 1: Change default Bootstrap theme color palette.
- [x] Goal 2: Convert navigation bar positioning to sticky.

### Tasks Completed
* [x] **Change site colors:** Changed the default bootstrap colors of our site to green.
* [x] **Refine navbar:** Made the navbar sticky. 

### Challenges Faced
* There were not any particularly hard moments during this part. 

### Documentation & Reference Links
* There were not any reference links used in this session.

### Next Horizon Actions
1. Use the feedback recieved to properly begin work on the beta version.
2. Start changing up the design of the page to better fit our vision.

---

## Session 5 Log Entry

### Session Overview
* **Date:** 25/09/26
* **Module/Feature Scope:** Multi-Page HTML Architecture & Hero Image Debugging
* **Est. Time Invested:** 3.0 hours
* **Active Developers:** Valeria Arias

### Session Goals
- [x] Goal 1: Create and structure new HTML documents (`mexico.html`, `resources.html`, `calculator.html`).
- [ ] Goal 2: Implement a full-screen parallax image background with smooth scrolling effects.
- [x] Goal 3: Maintain layout responsiveness and visual consistency across all pages.

### Tasks Completed
* [x] **New HTML implementation:** Added and structured new HTML pages across the project to expand site navigation.
* [x] **New design:** Updated standard layout elements, navigation bars, and semantic structure across the HTML files to ensure consistent page design.

### Challenges Faced
* **Roadblock (Systematic Bug & Error Tracker):**
  * *Challenge:* Attempted to implement a full-screen parallax hero image background with smooth scrolling effects, however there were persistent layout brokenness where the image overflowed, collapsed page content into a squished central column, and caused layout positioning issues with sticky/transparent navigation bars across browsers.
  * *Diagnostic Action:* We believe the hero image failed because taking the image wrapper out of normal page flow with fixed positioning disrupted Bootstrap’s flexbox layout, leaving the main content without a proper width reference and causing the grid to collapse into a narrow column.
  * *Solution:* Determined that the complex CSS positioning and experimental timeline rules created too many cross-browser rendering bugs and layout instability, so we decided to scrap the hero image feature altogether and revert to the reliable pre-image code.

### Documentation & Reference Links
* Git & GitHub Documentation (for inspiration) - [Git & GitHub Guides](https://docs.github.com/en/get-started)
* Bootstrap 5.3 Examples - [Jumbotron Component](https://getbootstrap.com/docs/5.3/examples/jumbotron/)

### Next Horizon Actions
1. Implement the JavaScript logic for the BMI calculator on calculator.html.

---

## Session 6 Log Entry

### Session Overview
* **Date:** 07/10/26
* **Module/Feature Scope:** JS Calculator Implementation
* **Est. Time Invested:** Half an hour
* **Active Developers:** Alejandra Eguiarte

### Session Goals
- [x] Goal 1: Create and succesfully integrate the js script for the calculator.

### Tasks Completed
* [x] **JS implementation:** Added the script.js file.

### Challenges Faced
* There were not any particularly hard moments during this part. 

### Documentation & Reference Links
* There were not any reference links used in this session.

### Next Horizon Actions
1. Add the mexico map, get it fully working.
2. Plan how to add the new topics covered in class (express, APIs).

---

## Session 7 Log Entry

### Session Overview
* **Date:** 16/10/26
* **Module/Feature Scope:** Mexico Portal Draft Implementation
* **Est. Time Invested:** 5.0 hours
* **Active Developers:** Valeria Arias

### Session Goals
- [x] Goal 1: Change some of the design for the website
- [x] Goal 2: Add the first look and feel for the mexico map by making it ourselves
- [x] Goal 3: Add some new information for the other htmls 

### Tasks Completed
* [x] **Mexico Map draft:** Initial implementation of the Mexico Map, not fully working yet.
* [x] **New html info:** New given info in calculator and resources section.
* [x] **New index look:** New design for the index

### Challenges Faced
* **Roadblock (1):**
  * *Challenge:* The making of the map was a slow, difficult process that I was not sure how to make it easier and make the polygons line up properly or at least to the best I could get it to be.
  * *Solution:* Instead of attempting to do it manually by trial and error, I ended up taking a screenshot of a map of Mexico, giving it to gemini, and asked it to put it against a Cartesian plane so it could get the exact points for the map and implimented it with those numbers.
* **Roadblock (2):**
  * *Challenge:* The gradient for the hero banner was not loading in innitially, and I could not identify the reason why.
  * *Solution:* I added a backup in case of failure to load in the css, and added the same line of code into the html structure itself with style=, which seemed to have solved the issue.

### Documentation & Reference Links
* Inspo for making the map, future reference to be used - [Mexico Map](https://simplemaps.com/svg/country/mx)
* Polygon usage - [Polygon HTML](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/polygon)

### Next Horizon Actions
1. Fix the issues with the mexico map, make sure it fully works as planned.
2. Integrate express and API

---

## Session 8 Log Entry

### Session Overview
* **Date:** 20/10/26
* **Module/Feature Scope:** Mexico Portal progress & Express
* **Est. Time Invested:** 8.0 hours
* **Active Developers:** Valeria Arias, Alejandra Eguiarte, Ximena Casillas

### Session Goals
- [x] Goal 1: Start the accurate look of the map (make it look like Mexico, add more points for exact location)
- [x] Goal 2: Add express and APIs
- [x] Goal 3: Reorganize the project directories

### Tasks Completed
* [x] **Mexico Map progress:** Started working on adding more points into the map
* [x] **Organized project structure:** Added new folders to start cleaning up our repository, keep our code separated, safe, and legible.
* [x] **Express and API integration:** Integrated express and made the APIs for our site

### Challenges Faced
* **Roadblock (1):**
  * *Challenge:* The original way of making the map using polygons in the html was leaving it looking unpolished and innacurate.
  * *Solution:*  To replace the inaccurate geometric polygon map, Ximena began to implement a precise SVG path approach using vector coordinates. She imported a well-defined SVG Mexico map image into GeoGebra, centered it at the origin, and systematically plotted sequential boundary points, tracing each state's exact contours from north to south. These generated coordinate datasets and reference screenshots began to be organized into a central document to be processed into a structured states.json file.
* **Roadblock (2):**
  * *Challenge:* There were multiple external APIs out there online with useful information related to our project, but some of them were pay to use, and none of the information we wanted to put into our site existed in one single API.
  * *Solution:* We developed a custom RESTful API using Node.js and Express. By structuring our own endpoints (/api/states and /api/calculator/bmi) and hosting a unified JSON dataset of verified health resources we put it all the data we deemed necessary for our site in a single place.

### Documentation & Reference Links
* SVG Map reference - [Mexico Map](https://simplemaps.com/svg/country/mx)
* Mexico food banks - [BAMX](https://bamx.org.mx/encuentra-tu-banco/)
* Health Units - [GOV data](https://www.datos.gob.mx/dataset/directorio_unidades_medicas_imss_bienestar)
* Health Resources - [GOV health data](http://www.dgis.salud.gob.mx/contenidos/basesdedatos/da_recursos_gobmx.html)
* Registry of clinics, hospitals, etc. - [Registry](https://www.datos.gob.mx/dataset/padron_clinicas_farmacias_hospitales/resource/ab1783c3-e6f6-4f9c-9c2c-2bd8f49969d0)

### Next Horizon Actions
1. Finish the map and make it fully functional.

---

## Session 9 Log Entry

### Session Overview
* **Date:** 21/10/26
* **Module/Feature Scope:** Mexico Portal Implementation
* **Est. Time Invested:** 6.0 hours
* **Active Developers:** Valeria Arias, Ximena Casillas

### Session Goals
- [x] Goal 1: Finish the map and make it fully functional
- [x] Goal 2: Update all logs for the beta submission
- [x] Goal 3: Make sure it meets all requirements

### Tasks Completed
* [x] **Mexico Map:** The map was finished and made operational
* [x] **Organized project structure:** Separation of the css and js. 
* [x] **Logs:** The logs were updated

### Challenges Faced
* **Roadblock:**
  * *Challenge:* Sometimes the points were inaccurate and wouldn't match up together.
  * *Solution:*  Performing very thorough checks of the points to make sure they were the real numnbers and that the map was actually shaping up correctly.

### Documentation & Reference Links
* SVG Map reference - [Mexico Map](https://simplemaps.com/svg/country/mx)

### Next Horizon Actions
1. Receive feedback for the beta submission.
2. Start working on the final version.

---

## Session 10 Log Entry

### Session Overview
* **Date:** 08/11/26
* **Module/Feature Scope:** User registration pipeline, Third-Party API integration, and About page implementation
* **Est. Time Invested:** 4.0 hours
* **Active Developers:** Valeria Arias

### Session Goals
- [x] Goal 1: Implement About Page
- [x] Goal 2: Create Account page, let users sign up to the site, with proper error handling.
- [x] Goal 3: Use SEPOMEX API connection

### Tasks Completed
* [x] **User Account Registration:** Configured user registration (`/api/auth/signup`) storing bcrypt-hashed passwords in MongoDB Atlas and issuing JWT tokens upon success.
* [x] **Input Validation & Security:** Added Regex matching on both client and server sides to filter out invalid names, non-existent blood types, and spam/gibberish in the allergies field.
* [x] **API Resilience & State Loading:** Implemented a robust client/server fallback mechanism that gracefully defaults to a local 32-state array whenever the third-party SEPOMEX API fails or times out.
* [x] **Routing & Pathing Fixes:** Corrected fetch routing to absolute paths (`/api/...`) to prevent HTML catch-all collision errors.
* [x] **About Page Integration:** Finalized structure and content for the portal's About page.

### Challenges Faced
**Roadblock 1:**
  * *Challenge:* Accounts were not saving to MongoDB Atlas, resulting in `404` and `ReferenceError: User is not defined` errors due to relative fetch URLs and a missing model import in the auth routes.
  * *Solution:* First, I used console.logs to debug and identify what the problem was. Then, updated client-side fetch calls to absolute paths (`/api/auth/signup`) and verified model imports (`import User from '../models/User.js'`) to complete the database write pipeline.

**Roadblock 2:**
  * *Challenge:* The external SEPOMEX third-party API for loading Mexican states frequently failed to connect or timed out, causing dropdown loading errors on the registration page.
  * *Solution:* Integrated a server-side timeout handler alongside a full client-side fallback list of all 32 Mexican states, ensuring seamless user experience regardless of third-party API availability.

### Documentation & Reference Links
* Database Cloud Service - [MongoDB Atlas](https://www.mongodb.com/atlas)
* Authentication Standard - [JSON Web Tokens (JWT)](https://jwt.io/)
* External Postal API - [SEPOMEX API](http://icalialabs.github.io/sepomex/)

### Next Horizon Actions
1. Implement a page for the account, and when the BMI is calculated, for that BMI to appear on the account page.
2. Solve the API connection issue.

---

## Session 11 Log Entry

### Session Overview
* **Date:** 09/11/26
* **Module/Feature Scope:** Third-party API fix, My Profile page implementation
* **Est. Time Invested:** 4.0 hours
* **Active Developers:** Valeria Arias and Alejandra Eguiarte

### Session Goals
- [x] Goal 1: Implement My Profile Page
- [x] Goal 2: Fix the API connection

### Tasks Completed
* [x] **My Profile:** Made it so after creating an account, you gain access to a profile page that allowed you to see your information. From this page you can see any information you used during the creation of your account, and we connected the height and weight you input in the calculator so it would show up in your profile, along with your BMI if calculated.
* [x] **SEPOMEX API:** Registered for an official COPOMEX/SEPOMEX API account to replace the placeholder `pruebas` token with a valid API key. Cleaned up duplicate state-fetching logic between `stateRoutes.js` and `authRoutes.js` so all third-party state requests are handled centrally in `stateRoutes.js`.

### Challenges Faced
**Roadblock:**
  * *Challenge:* At first, when you calculated the BMI, the stats would not show up in the profile page.
  * *Solution:* In calculator.js, we updated the event listener where you submit the BMI form. We changed it so once post (`/api/calculator/bmi`) returns a successful result, it checks if the user is logged in and sends a request to /api/auth/update-bmi to save the new metrics to MongoDB and update localStorage.

### Documentation & Reference Links
* External Postal API - [SEPOMEX API](http://icalialabs.github.io/sepomex/)

### Next Horizon Actions
1. Switch to React

---

## Session 12 Log Entry

### Session Overview
- **Date:** 11/11/26
- **Module/Feature Scope:** React Migration Setup & Core Architecture
- **Est. Time Invested:** 4.0 hours
- **Active Developers:** Ximena Casillas

### Session Goals
- [x] Goal: Begin migration to React

### Tasks Completed
* [x] **Research into Vite:** Researched Vite configuration with React, setting up `vite.config.js` to run the development server on port 5173 and proxy `/api` requests to the Express backend on port 3000.
* [x] **Began the migration:** Initialized a new React + Vite application. Migrated static CSS stylesheets and `states.json` assets. Built the global `AuthContext` provider for session/token persistence, created reusable `Navbar` and `Footer` components, and migrated the initial `Home.jsx` and `About.jsx` views along with the base `App.jsx` router.

### Challenges Faced
**Roadblock:**
 * *Challenge:* Legacy codebase inconsistencies—including an invalid HTTP status code (`444` instead of `404`) in `authRoutes.js`, a deprecated monolithic script (`script.js`) vs. the active `calculator.js`, and a charset typo (`uft-8`) in `resources.html` needed to be resolved before migrating components cleanly.
 * *Solution:* Audited the base repository first, corrected the status code to `404`, fixed the HTML meta tag, and verified that `calculator.js` was the active script handling MongoDB/localStorage synchronization before translating views into React components.

### Documentation & Reference Links
- Vite getting started - [Vite documentation](https://vite.dev/guide/)

### Next Horizon Actions
1. Finish migrating remaining pages to React
2. Restructure repository into dedicated `backend/` and `frontend/` folders and unify server execution.

---

## Session 13 Log Entry

### Session Overview
- **Date:** 12/11/26 - 14/11/26
- **Module/Feature Scope:** Full React Migration, Monorepo Restructuring (`backend/` & `frontend/`), Concurrent Server Execution
- **Est. Time Invested:** 6.0 hours total (~2.0 hrs/day)
- **Active Developers:** Ximena Casillas

### Session Goals
- [x] Goal 1: Migrate all remaining pages and interactive features to 100% React
- [x] Goal 2: Reorganize the project into cleanly separated `backend/` and `frontend/` directories
- [x] Goal 3: Configure simultaneous backend and frontend execution to resolve API connection failures

### Tasks Completed
* [x] **100% Frontend Migration to React:** Completed migration of all remaining views and components inside `frontend/src/`, including `Resources.jsx`, `Calculator.jsx` (with WHO BMI spectrum pointer animation and MongoDB profile sync), `Auth.jsx` (Sign In / Sign Up toggle with dynamic state dropdown), `Profile.jsx` protected by `ProtectedRoute.jsx`, and `Mexico.jsx` (interactive 32-state SVG map).
* [x] **Backend & Frontend Folder Separation:** Reorganized the repository structure into dedicated `backend/` (`server.js` and `src/` containing `config/`, `data/`, `models/`, `routes/`) and `frontend/` (`public/`, `src/` with `assets/`, `components/`, `context/`, `pages/`, `styles/`, and `vite.config.js`) folders.
* [x] **Unified & Concurrent Execution:** Installed `concurrently` in the root `package.json` and created the `npm run dev` script to launch both the Express backend and Vite dev server simultaneously from a single terminal, alongside `npm run build` and `npm start` for unified production deployment. Documented the workflow in `HOW_TO_RUN.md`.

### Challenges Faced
**Roadblock 1 (API & SVG Map Connection Failures):**
* *Challenge:* Running only the Vite server caused `/api` requests  to fail, while a redundant `/states.json` proxy rule in `vite.config.js` caused 502 errors even though `states.json` was already stored locally.
* *Solution:* Removed the `/states.json` proxy rule from `vite.config.js` so Vite serves static assets directly, and configured `concurrently --kill-others-on-fail` in `package.json` so running `npm run dev` automatically boots both Express (`localhost:3000`) and Vite (`localhost:5173`) together.

**Roadblock 2 (Express 5 Catch-All Routing & Production Serving):**
* *Challenge:* Updating `backend/server.js` to serve the compiled React bundle (`frontend/dist`) triggered an Express 5 `PathError` when using the legacy `*` wildcard route (`app.get('*', ...)`), and MongoDB connection failures in `db.js` terminated the server.
* *Solution:* Updated the Express 5 catch-all route to `app.get('{/*path}', ...)` so non-API routes serve `frontend/dist/index.html`, adjusted path resolution to point to `../frontend/dist`, and commented out `process.exit(1)` in `db.js` to allow graceful fallback handling.

### Documentation & Reference Links
- React Router Documentation - [React Router](https://reactrouter.com/)
- Concurrently Package - [Concurrently npm](https://www.npmjs.com/package/concurrently)
- Local Execution Guide - `HOW_TO_RUN.md`

### Next Horizon Actions
1. Finish adding the remaining features for the final.

---

## Session 14 Log Entry

### Session Overview
- **Date:** 27/11/26
- **Module/Feature Scope:** Edit profile feature
- **Est. Time Invested:** 4.0 hours
- **Active Developers:** Valeria Arias

### Session Goals
- [x] Goal: Give the user the ability to edit their profile.

### Tasks Completed
* [x] **JWT Verification & Profile Update Endpoint:** Added `verifyToken` middleware and the protected route in `authRoutes.js` to validate and persist updates to name, bloodType, location.state, and allergies in MongoDB.
* [x] **Editable Profile UI & State Sync:** Built an inline edit form toggle in Profile.jsx with a 32-state dropdown, blood type selector, dismissible feedback banners, and persistence across sessions.

### Challenges Faced
**Roadblock:**
 * *Challenge:* At first, running npm run dev failed for me because concurrently was not recognized in PowerShell, and chaining installation commands with && caused syntax errors while backend/package.json returned an ENOENT error.
 * *Solution:* Installed dependencies directly in the root directory and frontend separately, verified that backend packages live in the root package.json.

### Documentation & Reference Links
- Mongoose `findByIdAndUpdate` & Validators - [Mongoose Documentation](https://mongoosejs.com/docs/api/model.html#Model.findByIdAndUpdate())
- JSON Web Tokens (JWT) - [JWT Introduction](https://jwt.io/introduction)

### Next Horizon Actions
1. Implement full non-account CRUD (Add, Consult, Edit, Remove) for persistent user data across sessions.

---

## Session 15 Log Entry

### Session Overview
- **Date:** 29/11/26 - 1/12/2026
- **Module/Feature Scope:** Full Non-Account CRUD
- **Est. Time Invested:** 6.0 hours total
- **Active Developers:** Alejandra Eguiarte

### Session Goals
- [x] Goal: Implement full CRUD persistence

### Tasks Completed
* [x] **Database Schema Design:** Created a dedicated bmiHistoryEntry sub-schema storing weight, height, bmi, category, an optional note, and date, and embedded the bmiHistory array into the main User Mongoose schema.
* [x] **BMI History REST API:** Built full CRUD endpoints to retrieve, add, edit, and remove saved BMI records in MongoDB while automatically synchronizing the user's top-level profile summary metrics.
* [x] **Profile BMI History UI:** Added a third section card below the personal profile and metrics summary featuring a quick-add mini-form, a structured tracking table, inline row editing with save/cancel state restoration, and record deletion.
* [x] **Calculator Auto-Sync:** Updated the BMI calculator submission flow so that logged-in users automatically append new calculations to their bmiHistory records and receive a confirmation prompt linking directly to their Profile to view or edit entries.

### Challenges Faced
**Roadblock:**
 * *Challenge:* Initially needed to grasp the full scope of CRUD operations and ensure that BMI calculations triggered from `Calculator.jsx` and manual entries added from `Profile.jsx` saved cleanly to the same history array without creating duplicate entries or losing original values when canceling an inline edit.
* *Solution:* Researched CRUD architectural patterns, designed the tracking table layout in `Profile.jsx` with explicit cancel-state logic to restore original row values, and implemented backend synchronization hooks in `bmiRoutes.js` so frontend state and MongoDB records stay consistent across updates.

### Documentation & Reference Links
- CRUD research - [What is CRUD?](https://www.codecademy.com/article/what-is-crud-explained)

### Next Horizon Actions
1. Conduct end-to-end verification of all CRUD actions across browser refreshes and login sessions.
2. Finalize repository documentation
