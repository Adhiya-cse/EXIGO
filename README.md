
# EXIGO – Clarity Before Commitment

<p align="center">
  <strong>Turning Unclear Client Requests into Clear Project Requirements.</strong>
</p>

EXIGO is an AI-powered client requirement clarification platform designed for freelancers and small development teams. It transforms informal, incomplete, and ambiguous client requests into structured, evidence-backed project briefs.

Instead of allowing developers to guess what clients mean, EXIGO identifies what is confirmed, what is unclear, what is missing, and what needs client confirmation before development begins.

---

## 📌 Problem Statement

Freelancers and small development teams frequently receive project requirements through informal messages, emails, or conversations.

These requests often contain:
- Incomplete project details.
- Ambiguous statements.
- Missing technical decisions.
- Unclear project scope.
- Unverified assumptions.

Misunderstanding these requirements can result in scope creep, unnecessary rework, delayed delivery, and conflicts between clients and developers.

## 💡 Our Solution

EXIGO acts as an intelligent requirement clarification assistant.

Users paste the original client request, and EXIGO analyzes it using Google Gemini AI. It organizes the information into meaningful categories, generates clarification questions, collects client answers, and produces a structured final project brief.

The goal is simple:

**Clarity before commitment.**

---

## ✨ Key Features

### 1. AI-Powered Requirement Analysis
Analyzes informal client requests and converts them into structured project information using Google Gemini AI.

### 2. Confirmed Requirements
Extracts requirements that are explicitly mentioned in the client's original request.

### 3. Evidence-Based Extraction
Connects identified requirements to exact quotes from the original client request, helping users verify where each requirement came from.

### 4. Unclear Statements
Identifies vague or ambiguous statements that require additional explanation.

### 5. Missing Decisions
Detects important project details that have not yet been provided by the client.

### 6. Assumption Firewall
Separates unverified assumptions from confirmed requirements to prevent developers from treating guesses as client decisions.

### 7. Smart Clarification Questions
Generates relevant questions based on unclear statements and missing information.

### 8. Client Answer Collection
Allows users to record client responses to generated clarification questions.

### 9. Final Project Brief Generation
Uses the original request, AI analysis, and client answers to generate a structured project brief.

### 10. Saved Projects
Allows users to save and revisit analyzed projects and generated briefs using browser local storage.

---

## 🧠 Core Innovations

### Evidence-Based Requirement Extraction
EXIGO does not simply summarize client messages. It connects extracted requirements to their original source statements.

### Assumption Firewall
Clearly distinguishes confirmed information from unverified assumptions, reducing the possibility of accidental scope commitments.

### Adaptive Clarification Engine
Generates clarification questions based on the specific uncertainties and missing decisions identified in each request.

---

## 🔄 Application Workflow

1. **Enter Client Request** – Paste the original project request.
2. **AI Analysis** – Analyze the request using Google Gemini.
3. **Review Requirements** – View confirmed requirements, unclear statements, missing decisions, and assumptions.
4. **Clarification** – Review AI-generated questions.
5. **Client Answers** – Record responses to clarification questions.
6. **Generate Final Brief** – Create a structured project brief using the collected information.
7. **Save Project** – Save and review the generated project details.

---

## 📄 Final Project Brief Includes

- Final Requirements
- Scope Inclusions
- Scope Exclusions
- Project Deliverables
- Acceptance Criteria
- Remaining Questions
- Unverified Assumptions

---

## 🛠️ Technology Stack

| Category | Technology |
|---|---|
| Frontend | React.js |
| Build Tool | Vite |
| Backend | Node.js |
| Backend Framework | Express.js |
| AI Integration | Google Gemini API |
| Data Validation | Zod |
| Styling | CSS |
| Local Storage | Browser Local Storage |
| Version Control | Git & GitHub |

---

## 🏗️ Project Structure

```text
EXIGO/
│
├── server/
│   ├── index.js
│   ├── package.json
│   └── .gitignore
│
├── src/
│   ├── components/
│   │   ├── Layout.jsx
│   │   └── ProjectTable.jsx
│   │
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── NewAnalysis.jsx
│   │   ├── Projects.jsx
│   │   └── Settings.jsx
│   │
│   ├── App.jsx
│   ├── data.js
│   ├── index.css
│   ├── main.jsx
│   └── useStored.js
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

---

## ⚙️ Installation and Setup

### Prerequisites

Make sure the following are installed:

- Node.js
- npm
- Git
- Google Gemini API Key

### Step 1: Clone the Repository

```bash
git clone https://github.com/Adhiya-cse/EXIGO.git
```

### Step 2: Navigate to the Project

```bash
cd EXIGO
```

### Step 3: Install Frontend Dependencies

```bash
npm install
```

### Step 4: Install Backend Dependencies

```bash
cd server
npm install
```

### Step 5: Configure Backend Environment Variables

Create a `.env` file inside the `server` folder.

```env
GEMINI_API_KEY=your_gemini_api_key
```

Replace `your_gemini_api_key` with your own Google Gemini API key.

### Step 6: Start the Backend Server

From the `server` directory, run:

```bash
npm run dev
```

### Step 7: Start the Frontend

Open a new terminal in the project root directory and run:

```bash
npm run dev
```

Vite forwards analysis and finalization requests to the local backend on port 5000. To use a different backend during development, set `VITE_API_BASE_URL` in a local `.env` file at the project root.

Open the local development URL displayed by Vite in your browser.

---

## Netlify Deployment

The frontend sends analysis and finalization requests to the same site. A Netlify Function forwards both routes to the existing Express backend. It reads `VITE_API_BASE_URL` from the function environment for that deploy context. The URL must point to a backend reachable from Netlify.

---

## 🔐 Environment Variable Security

- Never upload `.env` files to GitHub.
- Keep the Gemini API key private.
- Store API keys securely as environment variables.
- Do not expose private API keys in frontend code.

---

## 🎯 Target Users

- Freelancers
- Independent Developers
- Small Software Development Teams
- Project Managers
- Software Consultants
- Client-Service Agencies

---

## 🌟 Expected Impact

EXIGO aims to:

- Reduce requirement misunderstandings.
- Minimize unverified assumptions.
- Improve communication between clients and developers.
- Reduce unnecessary development rework.
- Establish clearer project scope before development.
- Improve confidence in project planning and commitments.

---

## 🔮 Future Enhancements

- Export final project briefs as PDF documents.
- Edit generated project briefs.
- User authentication and personalized workspaces.
- Cloud-based project storage.
- Client collaboration and shared clarification sessions.
- Project history and version tracking.
- Advanced requirement comparison and tracking.

---

## 👩‍💻 Developer

**R. Adhiya**

**Role:** UI/UX Designer & Developer

- GitHub: [Adhiya-cse](https://github.com/Adhiya-cse)
- LinkedIn: [R. Adhiya](https://www.linkedin.com/in/adh iya-r-b67529358/)

---

## 📌 Project Repository

[EXIGO – GitHub Repository](https://github.com/Adhiya-cse/EXIGO)

---

<p align="center">
  <strong>EXIGO – Clarity Before Commitment.</strong>
  <br />
  Turning assumptions into questions and questions into clarity.
</p>
