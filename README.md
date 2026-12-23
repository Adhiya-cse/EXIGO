# EXIGO – Clarity Before Commitment

An AI-powered client requirement clarification platform for freelancers and small development teams.

EXIGO transforms informal and incomplete client requests into structured, evidence-backed project briefs. It helps teams understand client expectations before development begins.

## 🚀 Problem Statement

Freelancers and small development teams often receive vague or incomplete client requirements. Missing information and unverified assumptions can lead to misunderstandings, scope creep, rework, and project delays.

## 💡 Solution

EXIGO uses AI to analyze client requests, identify unclear statements, detect missing decisions, and generate clarification questions. It then creates a structured project brief based on the original request and client answers.

## ✨ Key Features

- **AI Requirement Analysis** – Analyzes informal client requests.
- **Confirmed Requirements** – Extracts clearly stated requirements.
- **Unclear Statements** – Identifies vague or ambiguous information.
- **Missing Decisions** – Detects information that needs client confirmation.
- **Assumption Firewall** – Separates unverified assumptions from confirmed requirements.
- **Evidence-Based Extraction** – Links requirements to exact quotes from the original request.
- **Smart Clarification Questions** – Generates relevant questions to resolve uncertainties.
- **Client Answers** – Records answers to clarification questions.
- **Final Project Brief** – Generates scope, deliverables, acceptance criteria, and remaining questions.
- **Saved Projects** – Saves analyzed projects and briefs in browser local storage.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Backend | Node.js, Express.js |
| AI Integration | Google Gemini API |
| Validation | Zod |
| Styling | CSS |
| Storage | Browser Local Storage |

## 🔄 How It Works

1. Paste the original client request.
2. Analyze it using AI.
3. Review confirmed, unclear, missing, and assumed requirements.
4. Answer clarification questions.
5. Generate the final project brief.
6. Save and review the project.

## 🏗️ Project Structure

```text
EXIGO/
├── server/
│   ├── index.js
│   ├── package.json
│   └── .gitignore
├── src/
│   ├── components/
│   ├── pages/
│   ├── App.jsx
│   ├── data.js
│   ├── index.css
│   └── useStored.js
├── index.html
├── package.json
├── vite.config.js
└── README.md
