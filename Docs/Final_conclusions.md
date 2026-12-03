# Final Conclusions and Team Reflections
**Project:** Mexico Health Portal  
**Team Members:** Alejandra Eguiarte Carlos, Ximena Adelec Casillas, and Valeria Arias López  

---

## 1. Executive Summary and Project Evolution

Our plataform was created to address a pressing digital health challenge outlined in our initial project proposal: while online health information is abundant, it is often unverified, or overwhelming for everyday users seeking reliable preventive care, nutritional guidance, and community support. Aligned with the United Nations Sustainable Development Goal 3 (Good Health and Well-Being), our project centralizes verified health tools, state-by-state Mexican health directories, crisis hotlines, and personal health tracking into one cohesive, accessible web application.

Across the semester, the project evolved through three major architectural milestones:
1. **Prototype stage:** Established the visual identity, semantic HTML5 structure, custom CSS micro-interactions, and responsive Bootstrap grids alongside the initial documentation.
2. **Beta stage:** Introducition of a custom GeoGebra traced interactive SVG map, a functional BMI calculator, and a custom Node.js/Express REST API backed by verified Mexican health sources.
3. **Final stage:** Migrated the entire interface into a modular React + Vite single-page application paired with an Express 5 backend and MongoDB Atlas database, adding secure JWT authentication, official COPOMEX/SEPOMEX state integration, user health profiles, and persistent CRUD tracking for BMI history.

---

## 2. Challenges Encountered and Solutions Implemented

### 2.1 Scope Pivot: From Global Overview to Mexico's 32 States
* **Challenge:** Our initial proposal envisioned a Global Health Portal divided by continent. However, covering every continent risked producing superficial summaries rather than practical, actionable public health support.
* **Solution:** Following our professor's feedback, we narrowed our geographic scope exclusively to Mexico. This allowed us to deliver concrete regional value, connecting users directly to state-level food banks (BAMX), accredited public hospitals and clinics, and immediate crisis support.

### 2.2 Lack of Unified Public Health APIs and Third-Party Timeouts
* **Challenge:** Existing public health APIs in Mexico were either paid, incomplete, or lacked structured endpoints combining all the information we wanted for our site. Additionally, relying solely on the external COPOMEX/SEPOMEX postal API introduced timeout risks during account registration and profile editing.
* **Solution:** We engineered our own REST API backed by verified Mexican health references, registered an official COPOMEX API key to replace test credentials, centralized external requests into `stateRoutes.js`, and implemented a timeout handler with a built-in state fallback list so user forms never break if the external API is slow or unreachable.

### 2.3 Precision in the Interactive SVG Map
* **Challenge:** Rendering an accurate, responsive map of Mexico where every state polygon highlights cleanly on hover and loads localized data on click proved very challenging, as standard map assets lacked clean per state path bindings.
* **Solution:** Starting from an initial map draft, we plotted and refined all 32 state polygons using GeoGebra coordinates, binding each SVG path to dynamic state data endpoints so users can intuitively explore hospitals, food banks, and emergency lines across the country.

### 2.4 Migrating from Static HTML/JS to a Full-Stack MERN Monorepo
* **Challenge:** As features expanded to include user accounts, cross session BMI synchronization, and persistent CRUD records, maintaining separate static HTML files and vanilla DOM scripts led to duplicated navigation bars, routing conflicts, and subtle bugs.
* **Solution:** We audited and refactored the repository into clean `frontend/` and `backend/` workspaces, configuring Vite proxies for development, `concurrently` for single-terminal execution, `AuthContext` and `ProtectedRoute` for global session management, and `bcryptjs` + JWT middleware to protect user profiles and BMI records in MongoDB Atlas.

### 2.5 Responsible AI Oversight and Team Coordination
* **Challenge:** Integrating AI assisted suggestions risked introducing bloated CSS rules, incompatible framework patterns, or unverified data into our codebase.
* **Solution:** We established a strict review workflow, documented in `PROMPT_LOG.md`, where every AI generated snippet was audited, simplified to match class standards, and tested manually before merging.

---

## 3. Final Reflection and Real World Applications

Looking back at our finished portal, transitioning from a static informational website to an interactive, database backed MERN application fundamentally strengthened our solution. Rather than passively reading static articles, users can actively calculate their Body Mass Index against World Health Organization guidelines, log and manage their health history across sessions, store critical personal medical details like their blood type and allergies, and immediately locate local support services in their state.

In real world scenarios across Mexico, this platform could serve several practical purposes:
* **Municipal and Community Health Outreach:** Local health secretariats, universities, or community centers could deploy the portal as an accessible digital kiosk or mobile-friendly directory helping families locate nearby food banks, free preventive clinics, and vaccination campaigns without navigating fragmented government websites.
* **Preventive Personal Health Literacy:** Students and everyday citizens can use the BMI calculator and cross session tracking history to monitor wellness trends over time, encouraging early lifestyle adjustments and reducing preventable strain on emergency rooms.
* **Immediate Crisis and Emergency Triage:** By surfacing verified national helplines, alongside state specific emergency numbers and hospital addresses, the portal lowers barriers for individuals experiencing health or emotional crises.

With future expansion, such as bilingual Spanish/English localization, interactive geolocation routing to the nearest clinic, and partnerships with local non-profits, the SDG 3 Mexico Health Portal could scale into an impactful civic health resource.

---

## 4. Individual Team Member Contributions and Personal Reflections

### 4.1 Alejandra Eguiarte Carlos
* **Specific Contributions:**
  * **Prototype stage:** Designed and structured the foundational `styles.css` stylesheet, refactoring AI-generated CSS rules to remove unnecessary overrides while introducing custom transitions, navigation highlights, and card hover animations.
  * **Beta stage:** Built the initial JavaScript logic for the interactive BMI calculator, researched verified Mexican health sources, and set up the Express server and initial RESTful endpoints when existing public APIs proved insufficient.
  * **Final stage:** Registered and integrated an official COPOMEX/SEPOMEX API key to replace test credentials, centralized external state-fetching logic into `stateRoutes.js` to eliminate duplicate backend code, collaborated with Valeria to synchronize BMI calculator results directly with authenticated MongoDB user profiles and `localStorage`, and implemented persistent CRUD functionality across sessions.
* **Personal Reflection:**  
At the start of the semester, my knowledge of HTML, CSS, and JavaScript was limited and somewhat rusty. However, working on this project allowed me to reinforce those concepts while significantly broadening my understanding of web development. Throughout the different development phases, my learning evolved step by step. First, during the prototype stage, I mainly focused on refreshing and applying my prior technical knowledge. After that, for the Beta Stage, we wanted to display public health data by Mexican state; we searched for an existing API. When we were unable to find one with the required data, we built our own, which became an important milestone in understanding API creation and integration. Finally, during the last stage, to fulfill the requirement for a third-party API, we researched available options and integrated the COPOMEX/SEPOMEX API.

My primary challenge occurred during the final phase. Although I felt confident with React after our lessons, adapting to the codebase after Ximena transitioned it to React required me to relearn its structure and mechanics. After that I was able to successfully synchronize the BMI calculator with user data and build the complete CRUD functionality for the BMI history records.
 
---

### 4.2 Valeria Arias López
* **Specific Contributions:**
  * **Prototype stage:** Sourced Bootstrap layout components, established the team's `Development_log.md` and `PROMPT_LOG.md` documentation, and aggregated daily development milestones and team coordination notes.
  * **Beta stage:** Built the HTML views for the expanding sections, updated the visual design of the main landing page, created the initial draft of the Mexico map, and initiated the folder reorganization separating frontend assets from backend server logic.
  * **Final stage:** Implemented the secure user registration pipeline (`POST /api/auth/signup`) with `bcryptjs` password hashing, JSON Web Token generation, and strict client and server-side Regex input validation, built a timeout handler with a fallback array for COPOMEX API resilience, finalized the About page, co-developed the initial My Profile page, and engineered the protected `PUT /api/auth/profile` route alongside the interactive inline Edit Profile feature in `Profile.jsx`.
* **Personal Reflection:**  
Coming into this course with very little GitHub and web experience, this project completely transformed how I understand web development. During the Prototype and Beta stages, learning version control, Markdown documentation, and folder organization gave me the confidence to collaborate cleanly in a shared repository. Despite how long all the documentation became, I began to enjoy the process of doing it and seeing it all come together. In the Final stage, transitioning into React and building end-to-end authentication, JWT authorization, and profile-editing workflows taught me how data travels securely from a controlled form through Express middleware and Mongoose validation into MongoDB Atlas, and why anticipating invalid inputs and external API timeouts is essential in real-world software.
 
---

### 4.3 Ximena Adelec Casillas González
* **Specific Contributions:**
  * **Prototype stage:** Conceived the project proposal, initialized and structured the team's GitHub repository, drafted the original semantic `index.html` baseline, and coordinated early code integration across the team.
  * **Beta stage:** Took care of completing and refining the interactive SVG map of Mexico, investing roughly 14 hours plotting and debugging state polygons via GeoGebra so every federal entity rendered accurately and responded dynamically to user selection.
  * **Final stage:** Audited the legacy codebase to resolve subtle HTTP status code and script bugs, led the full architectural migration from static HTML pages to react, architected global session management, built reusable navigation and footer components, separated the repository into dedicated `frontend/` and `backend/` workspaces, resolved Express 5 catch-all routing and Vite proxy configurations, and set up `concurrently` with `HOW_TO_RUN.md` for seamless full-stack execution.
* **Personal Reflection:** Moving our initial HTML prototype over to a full-stack React and Express monorepo was one of the biggest challenges of the project—even with the background I already had from my internship, restructuring the whole app from scratch tested my patience and debugging skills. Out of everything I built, I am proudest of the 32-state interactive Mexico map. Spending hours plotting the coordinates in GeoGebra and connecting those points to our backend data was exhausting, so seeing it finally work seamlessly was super rewarding. Later on, handling `AuthContext`, protected routes, and the Vite-to-Express proxy issues showed me how much a clean architecture helps the whole team. Having great communication with my teammates made it much easier to keep everything organized, and it felt great to build a solid foundation that everyone could easily work on.

 
