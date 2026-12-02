# Personal Log and Peer Assessment
**Member:** Valeria Arias
**Project:** Mexico Health Portal

---

## Project Prototype 
## 1. Self-Assessment of Work Executed

### Tasks Completed:
* **Bootstrap Resource Provision:** Sourced and provided the necessary Bootstrap templates (navbars, responsive grid containers, card components, and form layouts) from getbootstrap.com to Ximena.
* **Documentation:** Created and formatted the official PROMPT_LOG.md and Development_log.md files for the team.
* **Log Aggregation:** Collected task details, challenges, solutions, and daily meeting notes from group chat (03/09/26 – 09/09/26) and converted them into the development entries* 

### Learnings and Reflection:
* I learned how to create, format, and maintain Markdown files in GitHub. Beyond just taking notes, structuring the logs taught me how to clearly document technical roadblocks, architectural decisions, and AI-assisted workflows so any teammate—or reviewer—could trace how the project evolved over time.
* Working with Bootstrap's grid system, navbars, and cards taught me how responsive layouts are structured before writing custom logic, which later made transitioning into React components much easier. At the same time, coming into this class with very little GitHub experience, collaborating on the prototype helped me  learn core repository workflows (cloning, pulling, committing, and organizing shared files) that became essential as our codebase grew.

---

## 2. Peer reflection

### Ximena Casillas
* **Assessment:** Ximena took the initiative to create the GitHub repository on her own and managed the initial code uploads. She drafted the original index.html without any AI assistance before we validated it, establishing a clean structural baseline for the site. Because she brought strong HTML and web application experience to the team, I was able to learn a great deal from reviewing her markup and structure. She also conceived our core project proposal, an interactive health map aligned with UN Sustainable Development Goal 3, which gave the entire team a clear, meaningful direction from day one.

### Alejandra Eguiarte
* **Assessment:** Alejandra built the entire style.css stylesheet, taking an initial AI-generated CSS draft and completely refactoring it to match our visual identity. She removed impractical, overly complex rules that fell outside what we had covered in class, ensuring our styles were clean, maintainable, and easy for everyone on the team to understand, while also adding smooth animations to elevate the user experience. Beyond her CSS work, she was a huge help to me personally, patiently guiding me through GitHub workflows as I got comfortable with version control.
 
---

## Project Beta 
## 1. Self-Assessment of Work Executed

### Tasks Completed:
* **HTML modifications:** Added the html for the Mexico, Resources, Calculator sections. Changed the design of the main page.
* **CSS modifications:** Added new feautres in the css to keep up with the changing design of the site.
* **Mexico Map:** Worked on the initial/draft map implementation for the website.
* **Reorganization of the repository:** Began to reorganize how our repository was structured by separating different files into different folders, making new ones to keep our backend and frontend separated, etc.
* **Log Aggregation:** Once again, kept track of our session, how long everyone worked for, who worked on what, documented any AI usage for the prompt log, etc.

### Learnings and Reflection:
* I learned the importance of precision in front-end graphics and interactive elements. Building the initial draft of the Mexico map taught me how SVG/HTML polygons work and just how tedious and detail-oriented plotting accurate state coordinates can be. That experience gave me a much deeper appreciation for the precision required in interactive front-end interfaces and how data attributes connect visual elements to dynamic state information.
* Reorganizing our flat prototype files into structured folders showed me why professional web applications separate frontend views from backend logic. Even though reorganizing paths mid-project required careful adjustments, creating that clean structure directly prepared our codebase for the later split into dedicated `frontend/` and `backend/` directories.
* Working alongside Express routes, external APIs, and database concepts during Beta shifted my perspective from thinking of a website as static pages to understanding it as a client-server system. Learning how requests, endpoints, and JSON responses fit together laid the groundwork for me to build full authentication and profile-editing pipelines in the Final stage.

---

## 2. Peer reflection

### Ximena Casillas
* **Assessment:** Ximena demonstrated tremendous dedication during the Beta stage. After I pushed the initial draft of the Mexico map, she took ownership of completing and refining the entire 32-state interactive map of Mexico—investing around 14 hours to plot, debug, and verify that every state rendered and responded properly. Her persistence turned one of our most technically demanding UI features into a standout centerpiece of the portal.

### Alejandra Eguiarte
* **Assessment:** Alejandra single-handedly tackled the Express server setup and external API integration during Beta. While I created the initial file templates for her workspace, she conducted all the technical research and wrote the backend logic needed to bring our data endpoints to life. Her problem-solving on the server side made our core dynamic features possible, and without her initiative, the portal's most vital backend components would not have functioned.

---

## Project Final 
## 1. Self-Assessment of Work Executed

### Tasks Completed:
* **User Registration Pipeline and Database Security:** Implemented the signup endpoint to store user profiles with `bcryptjs`-hashed passwords in MongoDB Atlas and issue JSON Web Tokens (JWT) upon account creation. Added client- and server-side Regex validation to prevent invalid names, unsupported blood types, and malformed entries in the allergies array.
* **Third-Party API Resilience and Routing Fixes:** Resolved bugs by standardizing frontend requests to absolute `/api` paths and verifying Mongoose model imports. Built a timeout handler paired with a 32-state fallback array so the registration and profile state dropdowns remain functional even when the external SEPOMEX/COPOMEX API times out.
* **About Page and User Profile Integration:** Finalized the structure and content of the About page and collaborated with Alejandra to build the initial My Profile view, linking calculated BMI, height, and weight metrics from the Calculator directly to the user's MongoDB record and localStorage session.
* **Edit Profile Feature and JWT Route Protection:** Built verifyToken middleware and the protected `PUT /api/auth/profile` route in authRoutes.js using Mongoose `findByIdAndUpdate` with `runValidators: true`. Developed an interactive inline edit mode in Profile.jsx so that users could change their email, blood type, state, etc.
* **Documentation:** Maintained detailed session entries across the development and prompt logs.

### Learnings and Reflection:
* During the Final phase, I learned about End-to-End Full-Stack Data Flow and Persistence. I moved from working on isolated HTML/CSS views to building complete full-stack features where user actions persist across sessions. Implementing user registration, BMI synchronization, and the Edit Profile workflow taught me how data travels from a React controlled form through a RESTful Express route, gets validated by a Mongoose schema, persists in MongoDB Atlas, and updates global frontend state via AuthContext and localStorage.
* Writing the verifyToken middleware and `PUT /api/auth/profile` route showed me the difference between authentication, proving who the user is at login, and authorization. verifying a Bearer JWT on every protected update request so users can only modify their own records. Similarly, building fallback states for the COPOMEX API and validation rules for user inputs reinforced why production apps must anticipate external API failures and invalid user data rather than assuming nothing will go wrong.
* I learned how to use react. Transitioning from vanilla HTML/JS to React required thinking in terms of component state and useEffect hooks instead of manual DOM manipulation. Troubleshooting PowerShell command syntax, monorepo package structures, and Git rebasing also made me much more confident diagnosing real-world environment and version-control issues independently.

---

## 2. Peer reflection

### Ximena Casillas
* **Assessment:** Ximena led the architectural leap from static HTML pages to a full React + Vite single-page application. Before migrating the views, she audited the legacy codebase and caught subtle bugs—such as an invalid `444` HTTP status code, an HTML charset typo, and redundant script files—that would have caused issues later. She then built the global AuthContext, ProtectedRoute, reusable navigation/footer components, and migrated all remaining pages. Furthermore, she reorganized the repository into clean `backend/` and `frontend/` directories, resolved Express 5 catch-all routing and Vite proxy conflicts, and set up `concurrently` alongside `HOW_TO_RUN.md` so the entire team could run both servers from one terminal. Her architectural work gave our final project a professional, cohesive foundation.

### Alejandra Eguiarte
* **Assessment:** Alejandra played a key role in connecting our backend services, external APIs, and cross-page health metrics. She registered an official COPOMEX/SEPOMEX API key to replace our test token, centralized all external state-fetching logic into stateRoutes.js to eliminate duplicate code, and worked closely with me to connect the calcualtor submissions to `POST /api/auth/update-bmi` so a user's height, weight, and BMI category automatically update in MongoDB and display on their profile. She also took care of the remaining full non-account CRUD functionality, ensuring our portal meets every functional rubric requirement. Working alongside her on debugging API routes and database synchronization has been consistently productive and supportive.
