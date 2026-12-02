# Personal Log and Peer Assessment
**Member:** Alejandra Eguiarte
**Project:** Mexico Health Portal

---

## Project Prototype 
## 1. Self-Assessment of Work Executed

### Tasks Completed:
* ** Stylesheet Development:** Designed the styles.css file and sent it to Ximena for repository integration. 
* **AI changes:** Evaluated the AI generated CSS recommendations and removed the :root declarations to match our intended structure. 
* **UI and Interactivity:** Added custom transitions, smooth background highlights for navigation elements, custom form label styles, and card hover animations. 
* **Color palette:** Applied the color choices across all components. 

### Learnings and Reflection:
* I learned that reviewing and changing AI suggestions so they truly fit our project's architecture and ensuring I understand every rule is far more valuable than simply copying generated code. For example, removing overcomplicated root variables made the stylesheet cleaner and prevented conflicts when my teammates integrated new HTML components.
* I refined my understanding of CSS cascade and specificity rules by learning how to override default Bootstrap styles without breaking responsive layouts. Mastering those overrides gave me stronger control over spacing and interactive micro-animations, which carried directly into styling our React components in later stages.

---

## 2. Peer reflection

### Ximena Casillas
* **Assessment:** Ximena created the GitHub repository for our project, drafted the foundational HTML structure, and managed our code integration. She cleaned up markup inconsistencies so that every section aligned coherently with our SDG 3 proposal, and she made sure the repository remained clear and understandable for all of us to collaborate on smoothly.

### Valeria Arias 
* **Assessment:** Valeria documented all of our work in our group chat so we could make the development log easily by adding already saved dates and information. She kept us aligned with the project requirements so we completed everything that was asked for on the class platform. She basically kept track of us for this submission.

---

## Project Beta
## 1. Self-Assessment of Work Executed

### Tasks Completed:
* **JS implementation:** I added the original script.js for the fully functional BMI calculator.
* **Express and APIs:** I integrated express into our site by coding the server.js and different APIs used in our website, as all the other options online either were pay to use or didn't have everything we needed in one place.
* **Sources Investigation:** I searched online to try and find usable APIs for our website data, and then when we decided to instead make our own API, I gathered the different reference links for the most accurate information we could find in Mexico.

### Learnings and Reflection:
* I strengthened my knowledge of RESTful APIs by building our own Express endpoints when existing public APIs fell short, which helped me understand how routes serve structured JSON responses and decouple data from presentation. Researching official Mexican health sources also reinforced the responsibility of verifying data accuracy in a public-health application.
* I learned the necessity of the professional practice of separating server logic, static assets, and frontend scripts into dedicated folders so the project stays secure and legible. Having that modular structure made it much easier for multiple teammates to work on backend routes and frontend pages simultaneously without overwriting each other's work.
  
---

## 2. Peer reflection

### Ximena Casillas
* **Assessment:** Ximena did an outstanding job completing the interactive 32-state map of Mexico during Beta. It took her significant time, precision, and dedication to make every state polygon accurate and responsive. Her work turned the map into a fundamental centerpiece of our website that gives the portal real visual life and professionalism.

### Valeria Arias
* **Assessment:** Valeria brought our updated visual design to life by building the new HTML pages for the expanding sections of the site. Beyond her front-end contributions, she helped divide our growing project into logical, well-organized files and kept our documentation and session tracking thorough as our codebase became more complex.
  
---

## Project Final 
## 1. Self-Assessment of Work Executed

### Tasks Completed:
* **Official COPOMEX/SEPOMEX API Integration and Backend Cleanup:** Registered for an official COPOMEX/SEPOMEX API account to replace the temporary pruebas test token with a production-ready API key. Refactored and centralized all third-party state-fetching logic into stateRoutes.js, eliminating duplicate code between stateRoutes.js and authRoutes.js.
* **My Profile and BMI Database Synchronization:** Collaborated with Valeria to build the initial My Profile experience and connect the BMI calculator directly to authenticated user accounts. Updated the calculator submission flow so that when post succeeds for a logged-in user, it automatically updates to persist height, weight, BMI value, and who category in mongo and synchronize localStorage.
* **Full Non-Account CRUD Implementation:** Implemented CRUD functionality for persistent non-account user data across sessions, ensuring users can add, consult, edit, and remove records seamlessly in the MERN stack.

### Learnings and Reflection:
* I learned how separate features in a full-stack application share and synchronize state by connecting the BMI calculator directly to the user profile. Instead of treating the calculator as an isolated utility, chaining its response to a mongo update endpoint and refreshing client storage showed me how modern web apps keep UI state and database records consistent across page navigation and reloads.
* I gained a clearer understanding of backend maintainability and API security when we replaced our test credentials with an official COPOMEX key and eliminated duplicate external API calls between stateRoutes.js and authRoutes.js. Centralizing third-party requests into a single route module makes debugging timeouts and managing fallback behavior far cleaner.
* I refined my grasp of end-to-end CRUD architecture in the MERN stack by building full Create, Read, Update, and Delete operations across MongoDB, Express, and React—seeing firsthand how Mongoose schemas, RESTful HTTP methods , and reactive frontend state updates work together to persist user data across sessions.

---

## 2. Peer reflection

### Ximena Casillas
* **Assessment:** Ximena took care of the transition from static to react. She audited the codebase to fix subtle status-code and script bugs, architected AuthContext and ProtectedRoute for session security, and migrated all remaining files into reusable React components. She also separated the repository into two folders, resolved express routing and vute proxy issues, and configured it so we could run both servers effortlessly. Her knowledge of react and vite really helped the quality and maintainability of our entire final application.

### Valeria Arias
* **Assessment:** Valeria was instrumental across both backend security and user-facing profile features in the Final stage. She built the registration pipeline with bcryptjs password hashing, JWT authentication, and strict Regex input validation, as well as keeping in mind any errors that could happen whenever the external postal API timed out. She also collaborated with me on the initial My Profile integration and went on to build the complete Edit Profile feature, all while keeping our Development_log.md and PROMPT_LOG.md comprehensive and up to date.
