# System Design and Architecture Documentation
**Project:** Mexico Health
**Team Members:** Alejandra Eguiarte Carlos, Ximena Adelec Casillas, and Valeria Arias López  

---

## 1. Wireframes, Sketches and UI Evolution

### 1.1 Scope Evolution: From Global Concept to Mexico Health Portal
During the initial Project Proposal phase, the team conceptualized a Global Health Portal, an interactive world map categorized by continent designed to combat online medical misinformation and promote UN Sustainable Development Goal 3, Good Health and Well-Being.

Following professor feedback during the Prototype review, the geographic scope was narrowed from a global overview to only Mexico. Focusing exclusively on Mexico allowed us to replace broad continental summaries with actionable, localized public health data—including state-level food banks, hospitals/health centers, emergency lines, and integration with the Mexican postal/state directory (COPOMEX/SEPOMEX).

**Initial Proposal Concept:**
![Initial Proposal Mockup](initial-proposal-mockup.jpeg)

---

### 1.2 UI Wireframes and Structural Layouts

#### A. Home Page
```text
+-----------------------------------------------------------------------+
| Mexico Health          Home | Mexico | Resources | Calculator | About |
|                                                  | [User] | [Logout]  |
+-----------------------------------------------------------------------+
|  +-----------------------------------------------------------------+  |
|  |  [SDG 3: Good health and well-being]                            |  |
|  |  Ensure Healthy Lives in Mexico                                 |  |
|  |  Promoting well-being for all at all ages...                    |  |
|  |  [ Explore Mexico Health ]   [ BMI Calculator ]                 |  |
|  +-----------------------------------------------------------------+  |
|                                                                       |
|  +--------------------+ +--------------------+ +--------------------+ |
|  | [Icon]             | | [Icon]             | | [Icon]             | |
|  | National           | | Community          | | BMI and Health       | |
|  | Healthcare         | | Support            | | Tools              | |
|  +--------------------+ +--------------------+ +--------------------+ |
+-----------------------------------------------------------------------+
|              © 2026 Health Portal Mexico - Inspired by SDG 3          |
+-----------------------------------------------------------------------+
```

#### B. Mexico Map
```text
+-----------------------------------------------------------------------+
| Mexico Health          Home | Mexico | Resources | Calculator | About |
+-----------------------------------------------------------------------+
|  Mexico Health                                                        |
|  A comprehensive overview of health stats and efforts to achieve...   |
|  +---------------------------------+ +------------------------------+ |
|  |                                 | | State Explorer / [Chihuahua] | |
|  |   [ Interactive 32-State SVG ]  | | ---------------------------- | |
|  |   (GeoGebra-traced paths;       | | Food Banks                   | |
|  |    hover and click highlights     | |  - Name, Address, Phone      | |
|  |    selected state in dark       | | Health Centers               | |
|  |    emerald green)               | |  - Hospital Name and Badge     | |
|  |                                 | | Emergency Lines              | |
|  |                                 | |  - Line of Life: 800 911 2000| |
|  |                                 | |  - State Emergency: 911      | |
|  +---------------------------------+ +------------------------------+ |
+-----------------------------------------------------------------------+
```

#### C. Resources in Mexico
```text
+-----------------------------------------------------------------------+
| Mexico Health          Home | Mexico | Resources | Calculator | About |
+-----------------------------------------------------------------------+
|  Resources in Mexico                                                  |
|  Essential health services, emergency assistance lines, and centers.  |
|  +--------------------+ +--------------------+ +--------------------+ |
|  | [Phone Icon]       | | [Basket Icon]      | | [Hospital Icon]    | |
|  | Lifeline           | | Food Support and     | | Health Centers     | |
|  | Mental health and    | | Nutrition (BAMX and  | | Free consultations,| |
|  | crisis prevention  | | community kitchens)| | vaccines and care    | |
|  | [Call 800 911 2000]| | [   More Info    ] | | [Find nearby center| |
|  +--------------------+ +--------------------+ +--------------------+ |
+-----------------------------------------------------------------------+
```

#### D. BMI Calculator 
```text
+-----------------------------------------------------------------------+
| Mexico Health          Home | Mexico | Resources | Calculator | About |
+-----------------------------------------------------------------------+
|  BMI Calculator                                                       |
|  Enter your weight (kg) and height (m) to calculate your BMI          |
|  +---------------------------------+ +------------------------------+ |
|  | Weight (kg)                     | | Calculation Summary          | |
|  | [ E.g. 68                     ] | | +--------------------------+ | |
|  | Height (m)                      | | | Result and WHO Category    | | |
|  | [ E.g. 1.70                   ] | | +--------------------------+ | |
|  | History Note (optional)         | |                              | |
|  | [ E.g. Morning weigh-in       ] | | [======*===================] | |
|  | [        Calculate BMI        ] | | <18.5  18.5-24.9  25-29.9 >30| |
|  +---------------------------------+ +------------------------------+ |
+-----------------------------------------------------------------------+
```

#### E. About Page
```text
+-----------------------------------------------------------------------+
|  +-----------------------------------------------------------------+  |
|  |  [i About Our Project]                                          |  |
|  |  Targeting SDG 3: Good Health and Well-Being                      |  |
|  +-----------------------------------------------------------------+  |
|                            What We Offer                              |
|  +--------------------+ +--------------------+ +--------------------+ |
|  |  Interactive Map   | |      BMI Tool      | |   Crisis Hotlines  | |
|  +--------------------+ +--------------------+ +--------------------+ |
|  -------------------------------------------------------------------  |
|                      Meet Our Team and Get in Touch                     |
|  +--------------------+ +--------------------+ +--------------------+ |
|  |     Alejandra      | |      Valeria       | |       Ximena       | |
|  |   [Contact Ale]    | |  [Contact Valeria] | |  [Contact Ximena]  | |
|  +--------------------+ +--------------------+ +--------------------+ |
+-----------------------------------------------------------------------+
```

#### F. Authentication: Sign In and Create Account
```text
+-----------------------------------+ +---------------------------------+
|        Sign In to Your Account    | |       Create Your Account       |
|                                   | | Full Name                       |
|  Email Address                    | | [ e.g. Valeria Gómez          ] |
|  [ e.g. user@gmail.com          ] | | Email Address                   |
|                                   | | [ e.g. user@gmail.com         ] |
|  Password                         | | Password                        |
|  [ Enter your password          ] | | [ At least 6 characters       ] |
|                                   | | Blood Type      State           |
|             [ Sign In ]           | | [Select Type v] [Select state v]|
|  -------------------------------  | | Allergies (optional)            |
|      Don't have an account?       | | [ e.g. Penicillin, Peanuts    ] |
|         Create one here!          | |        [ Register Account ]     |
+-----------------------------------+ +---------------------------------+
```

#### G. User Profile, Edit Mode and BMI Tracking History CRUD
```text
+-----------------------------------------------------------------------+
|  +-----------------------------------------------------------------+  |
|  |  [User Account and Health Record]                                 |  |
|  |  Welcome Back, Valeria                                          |  |
|  +-----------------------------------------------------------------+  |
|  +-------------------------------+ +--------------------------------+ |
|  | Personal Profile      [Edit]  | | Health Metrics Summary         | |
|  | ----------------------------- | | ------------------------------ | |
|  | Full Name:  Valeria Arias...  | | [HEIGHT: 170cm] [WEIGHT: 68kg] | |
|  | Email:      0281572@up.edu.mx | | [BMI: 23.5] [Average Weight]   | |
|  | Blood Type: [A+]              | |                                | |
|  | Location:   Jalisco           | | [   Go to Health Calculator   ] | |
|  | Known Allergies: [None]       | |                                | |
|  | *(Edit mode toggles inputs +  | |                                | |
|  |   [Save Changes] / [Cancel])* | |                                | |
|  +-------------------------------+ +--------------------------------+ |
|  +-----------------------------------------------------------------+  |
|  | BMI Tracking History                          [1 Record Saved]  |  |
|  | Add, review, edit, or remove your saved BMI measurements        |  |
|  | [Weight (kg)] [Height (cm/m)] [Note (optional)]  [+ Add Entry]  |  |
|  | --------------------------------------------------------------- |  |
|  | Date      | Weight | Height | BMI  | Category       | Note | Act|  |
|  | 12/1/2026 | 68 kg  | 170 cm | 23.5 | Average Weight | —  |[E][R]|  |
|  +-----------------------------------------------------------------+  |
+-----------------------------------------------------------------------+
```

---

## 2. System Architecture Diagram

The application follows a unified MERN (MongoDB, Express 5, React, Node.js) monorepo architecture separated into `frontend/` and `backend/` workspaces. In development, Vite proxies `/api` requests to the Express server; in production, Express serves the compiled React bundle directly alongside the REST API.

```mermaid
flowchart TD
    User["User Browser (Client)"]

    subgraph Frontend ["Frontend Workspace (React + Vite — Port 5173)"]
        Pages["Pages: Home, Mexico, Resources, Calculator, About, Auth, Profile"]
        Guards["ProtectedRoute, Navbar and Footer"]
        State["AuthContext and LocalStorage (JWT + User Session)"]
        Pages <--> Guards
        Pages <--> State
    end

    subgraph Backend ["Backend Workspace (Node.js + Express 5 — Port 3000)"]
        Entry["server.js (CORS, JSON Parser, Static Bundle Catch-All)"]
        AuthRoutes["/api/auth (Signup, Login, GET/PUT Profile, Update BMI)"]
        CalcRoutes["/api/calculator (BMI Computation and WHO Classification)"]
        StateRoutes["/api/states (Mexican States, Hospitals, Food Banks, Emergency Lines)"]
        HistoryRoutes["/api/bmi-history (Full CRUD: Add, Consult, Edit, Remove Entries)"]
        Middleware["verifyToken Middleware (JWT Bearer Validation)"]

        Entry --> AuthRoutes
        Entry --> CalcRoutes
        Entry --> StateRoutes
        Entry --> HistoryRoutes
        AuthRoutes --> Middleware
        HistoryRoutes --> Middleware
    end

    subgraph External ["Persistence and Third-Party Services"]
        MongoDB[("MongoDB Atlas\n(Users and BMI Tracking History)")]
        COPOMEX["COPOMEX / SEPOMEX API\n(Official Mexican States + 32-State Fallback)"]
    end

    User <--> Frontend
    Frontend <-->|"RESTful HTTP / JSON"| Entry
    Middleware <-->|"Mongoose ODM"| MongoDB
    StateRoutes <-->|"HTTPS + Timeout Fallback"| COPOMEX
```

---

## 3. Database Schema (MongoDB Atlas)

Data persistence is managed through **Mongoose ODM** connected to **MongoDB Atlas**. Each registered user document stores account credentials, validated medical profile attributes, latest BMI summary metrics, and persistent **BMI Tracking History** records supporting full Create, Read, Update, and Delete (CRUD) operations across sessions.

### 3.1 Entity-Relationship Diagram

```mermaid
erDiagram
    USERS {
        ObjectId _id PK
        String name "Required, Regex validated"
        String email UK "Required, Unique, Lowercase"
        String password "Required, bcryptjs hashed"
        String bloodType "Enum: A+, A-, B+, B-, AB+, AB-, O+, O-"
        Object location "Nested { state: String }"
        Array allergies "Array of validated Strings"
        Number height "Latest recorded height (cm)"
        Number weight "Latest recorded weight (kg)"
        Number bmi "Latest calculated BMI value"
        String bmiCategory "WHO category label"
        Date createdAt "Auto-generated timestamp"
        Date updatedAt "Auto-generated timestamp"
    }

    BMI_HISTORY_ENTRY {
        ObjectId _id PK
        ObjectId userId FK "Reference to User"
        Date date "Recorded measurement date"
        Number weight "Weight in kilograms (kg)"
        Number height "Height in centimeters (cm)"
        Number bmi "Calculated BMI value"
        String category "Underweight, Average Weight, Overweight, Obese"
        String note "Optional user note (e.g. Monthly checkup)"
    }

    USERS ||--o{ BMI_HISTORY_ENTRY : "tracks and manages (CRUD)"
```

### 3.2 Collection Field Specifications

#### Collection 1: `users` (`backend/src/models/User.js`)
| Field | Data Type | Constraints / Validation | Description |
| :--- | :--- | :--- | :--- |
| `_id` | `ObjectId` | Primary Key (Auto) | Unique MongoDB document identifier |
| `name` | `String` | Required, Trimmed, Regex | Full name of the registered user |
| `email` | `String` | Required, Unique, Lowercase | Account login identifier (immutable after signup) |
| `password` | `String` | Required, Min 6 chars, Hashed (`bcryptjs`) | Salted password hash (never returned in responses) |
| `bloodType` | `String` | Enum (`A+` through `O-`) | User's blood type for medical reference |
| `location.state` | `String` | Validated against 32 Mexican states | User's Mexican state of residence |
| `allergies` | `[String]` | Regex-sanitized array | List of known allergies (defaults to `None`) |
| `height` | `Number` | Optional, Positive number | Latest height in centimeters synced to Health Metrics Summary |
| `weight` | `Number` | Optional, Positive number | Latest weight in kilograms synced to Health Metrics Summary |
| `bmi` | `Number` | Optional | Most recently calculated Body Mass Index |
| `bmiCategory` | `String` | Optional | WHO category label (`Average Weight`, etc.) |

#### Collection 2: `bmiHistory` (Persistent BMI Tracking History CRUD)
| Field | Data Type | Constraints / Validation | Description |
| :--- | :--- | :--- | :--- |
| `_id` | `ObjectId` | Primary Key (Auto) | Unique entry identifier for Edit/Remove actions |
| `date` | `Date` | Default `Date.now` | Date the BMI measurement was logged |
| `weight` | `Number` | Required, Positive number | Recorded weight in kilograms (`kg`) |
| `height` | `Number` | Required, Normalized to `cm` | Recorded height (accepts `cm` or `m` input) |
| `bmi` | `Number` | Computed (`weight / height_m^2`) | Body Mass Index calculated for the entry |
| `category` | `String` | Derived from WHO thresholds | Health classification badge |
| `note` | `String` | Optional, Trimmed | Contextual note (e.g., `"Morning weigh-in"`, `"Monthly checkup"`) |

---

## 4. User Workflow Diagrams

### 4.1 Authentication and Personal Profile Management Workflow
```mermaid
flowchart LR
    Start(["User Clicks Account"]) --> Choice{"Has Account?"}
    Choice -- No --> Signup["Fill Create Account Form\n(Name, Email, Password,\nBlood Type, State, Allergies)"]
    Signup --> LoadStates["GET /api/states\n(COPOMEX or 32-State Fallback)"]
    LoadStates --> PostSignup["POST /api/auth/signup\n(Regex Check + bcryptjs Hash)"]
    Choice -- Yes --> Login["POST /api/auth/login\n(Email + Password)"]
    PostSignup --> IssueJWT["Server Issues JWT + User Object"]
    Login --> IssueJWT
    IssueJWT --> SaveCtx["AuthContext and localStorage Synced"]
    SaveCtx --> Profile["Navigate to Profile (/profile)"]
    Profile --> EditToggle["Click 'Edit' on Personal Profile"]
    EditToggle --> PutProfile["PUT /api/auth/profile\n(Bearer JWT Verification)"]
    PutProfile --> UpdateDB["MongoDB Updated + UI Synced"]
```

### 4.2 Interactive 32-State Mexico Map Workflow
```mermaid
flowchart LR
    MapOpen(["User Opens /mexico"]) --> RenderSVG["Render 32-State SVG Map\n(GeoGebra Coordinates)"]
    RenderSVG --> Hover["Hover State Path\n(Green Highlight)"]
    Hover --> Click["Click Target State\n(e.g., Chihuahua)"]
    Click --> FetchState["GET /api/states/:id"]
    FetchState --> Display["Display Food Banks, Health Centers,\nLine of Life (800 911 2000) and 911"]
```

### 4.3 BMI Calculator and Cross-Session Sync Workflow
```mermaid
flowchart LR
    CalcOpen(["User Opens /calculator"]) --> Input["Enter Weight (kg), Height (m)\nand Optional History Note"]
    Input --> PostCalc["POST /api/calculator/bmi"]
    PostCalc --> ShowGauge["Display BMI Score and Animate\nWHO Spectrum Pointer"]
    ShowGauge --> AuthCheck{"User Logged In?\n(JWT in AuthContext)"}
    AuthCheck -- No --> GuestEnd(["View Calculation Summary Only"])
    AuthCheck -- Yes --> SyncBMI["POST /api/auth/update-bmi"]
    SyncBMI --> Persist["Update Health Metrics Summary and\nAppend to BMI Tracking History"]
```

### 4.4 BMI Tracking History Full CRUD Workflow (Profile Page)
```mermaid
flowchart LR
    ProfOpen(["User Opens /profile"]) --> ReadAll["Consult Saved Entries\n(BMI Tracking History Table)"]
    ReadAll --> Action{"User Action"}
    Action -- Add --> Create["Enter Weight, Height and Note\nClick '+ Add Entry'"]
    Action -- Edit --> Update["Click 'Edit' on Row\nModify Values and Save"]
    Action -- Remove --> Delete["Click 'Remove' on Row\nConfirm Deletion"]
    Create --> PersistCRUD["Persist Change in MongoDB\nAcross Sessions"]
    Update --> PersistCRUD
    Delete --> PersistCRUD
```
