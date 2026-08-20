# Microsoft Learning Path Tracker

A dark, Microsoft-inspired learning path tracker designed for **MIC Development Recruitment**.

The platform helps learners choose a Microsoft technology domain, follow a prerequisite-based learning journey, track their progress, and receive AI-powered explanations for their next learning step.

---

## 🚀 Overview

The Microsoft Learning Path Tracker provides a structured way to explore Microsoft technologies instead of learning topics randomly.

Users can:

- Choose a technology domain
- Follow a prerequisite-based learning path
- Complete learning steps one by one
- Track their progress
- View learning resources on Microsoft Learn
- Reset their progress
- Receive AI-powered learning guidance

---

## 🎯 Available Domains

### ☁️ Cloud

Build foundational knowledge in:

- Azure fundamentals
- Cloud concepts
- Core Azure services
- Cloud infrastructure

### 🤖 AI & Data

Explore:

- Artificial Intelligence fundamentals
- Data concepts
- Machine learning basics
- Azure AI services

### 🔐 Security

Learn the foundations of:

- Cybersecurity
- Identity
- Access management
- Compliance
- Microsoft security solutions

---

## ✨ Features

### 📚 Structured Learning Paths

Learning steps are arranged according to prerequisites, allowing learners to build knowledge progressively.

Each learning step can be:

- **Completed**
- **Available**
- **Locked**

A learner must complete the prerequisite step before the next step becomes available.

---

### 📊 Progress Tracking

The application tracks the learner's progress and displays:

- Completion percentage
- Completed steps
- Available steps
- Locked steps
- Total completed steps

Progress is stored in the browser using `localStorage`.

---

### 🔗 Microsoft Learn Resources

Every learning step provides a link to the relevant Microsoft Learn resource.

Learners can open the resource directly from the application.

---

### ✨ AI Learning Guide

After a learner completes a step, the application determines the next available step using prerequisite logic.

Google Gemini AI then provides a short explanation of **why that step comes next**.

The AI does not decide the learning path.

The application's prerequisite logic determines the next step, while Gemini explains the progression.

---

### 🔄 Reset Progress

Learners can reset their saved progress and restart the learning journey.

---

### 🌙 Microsoft-Inspired Dark Theme

The interface includes:

- Dark navy backgrounds
- Microsoft-inspired blue accents
- Fluent-inspired UI
- Microsoft logo
- Glass-style cards
- Responsive layouts
- Progress indicators
- Interactive learning path cards

---

# 🤖 AI Integration

The application uses the **Google Gemini API** to generate personalized learning guidance.

### AI Flow

```text
Learner completes a step
          ↓
JavaScript checks prerequisites
          ↓
Next available step is determined
          ↓
Frontend sends request to /api/explain
          ↓
Express.js backend
          ↓
Google Gemini API
          ↓
AI generates an explanation
          ↓
Explanation displayed in the UI

 microsoft-learning-path-tracker@1.0.0 start
> node server/server.js

◇ injected env (1) from .env // tip: ⌘ override existing { override: true }
Gemini key loaded: true
Server running at http://localhost:3000
AI request received: {
  goal: 'AI & Data',
  completedStep: 'AI concepts for developers and technology professionals',
  nextStep: 'Get started with AI applications and agents on Azure'
}
Gemini API error: ApiError: {"error":{"code":401,"message":"Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.","status":"UNAUTHENTICATED","details":[{"@type":"type.googleapis.com/google.rpc.ErrorInfo","reason":"ACCESS_TOKEN_TYPE_UNSUPPORTED","metadata":{"method":"google.ai.generativelanguage.v1beta.GenerativeService.GenerateContent","service":"generativelanguage.googleapis.com"}}]}}
    at throwErrorIfNotOK (/Users/sneha/Documents/MIC-Learning-Path-Tracker/node_modules/@google/genai/dist/node/index.cjs:14211:30)
    at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
    at async /Users/sneha/Documents/MIC-Learning-Path-Tracker/node_modules/@google/genai/dist/node/index.cjs:13874:13
    at async Models.generateContent (/Users/sneha/Documents/MIC-Learning-Path-Tracker/node_modules/@google/genai/dist/node/index.cjs:15342:24)
    at async /Users/sneha/Documents/MIC-Learning-Path-Tracker/server/server.js:65:26 {
  status: 401
}


Absolutely. Here is a clean, final README.md with the correct technology stack, project structure, Gemini AI details, setup instructions, and Made by Sneha.

Copy everything below and replace your current README.md.

# Microsoft Learning Path Tracker
- Total completed steps


Progress is stored in the browser using `localStorage`.


---


### 🔗 Microsoft Learn Resources


Every learning step provides a link to the relevant Microsoft Learn resource.


Learners can open the resource directly from the application.


---


### ✨ AI Learning Guide


After a learner completes a step, the application determines the next available step using prerequisite logic.


Google Gemini AI then provides a short explanation of **why that step comes next**.


The AI does not decide the learning path.


The application's prerequisite logic determines the next step, while Gemini explains the progression.


---


### 🔄 Reset Progress


Learners can reset their saved progress and restart the learning journey.


---


### 🌙 Microsoft-Inspired Dark Theme


The interface includes:


- Dark navy backgrounds
- Microsoft-inspired blue accents
- Fluent-inspired UI
- Microsoft logo
- Glass-style cards
- Responsive layouts
- Progress indicators
- Interactive learning path cards


---


# 🤖 AI Integration


The application uses the **Google Gemini API** to generate personalized learning guidance.


### AI Flow


```text
Learner completes a step
          ↓
JavaScript checks prerequisites
          ↓
Next available step is determined
          ↓
Frontend sends request to /api/explain
          ↓
Express.js backend
          ↓
Google Gemini API
          ↓
AI generates an explanation
          ↓
Explanation displayed in the UI

The AI receives:

Learner's goal
Completed learning step
Next step determined by the application

The AI is instructed to explain why the next step logically follows the completed step.

🛡️ AI Fallback

The application continues to work even if the Gemini API is unavailable.

If the AI request fails, the application displays a predefined fallback explanation.

This prevents the learning tracker from breaking because of an external API failure.

# 🛠️ Technologies Used

Frontend
HTML5
CSS3
JavaScript
LocalStorage
Backend
Node.js
Express.js
AI
Google Gemini API
@google/genai
Learning Resources
Microsoft Learn
Development Tools
npm
Git
GitHub

# 📁 Project Structure

Microsoft-Learning-Path-Tracker/
│
├── data/
│   └── path.js
│       └── Learning path data for Cloud, AI & Data, and Security
│
├── images/
│   └── icons.png
│       └── Website icon / favicon
│
├── server/
│   └── server.js
│       └── Express server and Gemini API endpoint
│
├── index.html
│   └── Main website structure
│
├── script.js
│   └── Learning path logic, progress tracking, and AI requests
│
├── style.css
│   └── Website styling and responsive design
│
├── package.json
│   └── Project configuration and dependencies
│
├── package-lock.json
│   └── Locked dependency versions
│
├── README.md
│   └── Project documentation
│
├── .gitignore
│   └── Files excluded from Git
│
└── .env
    └── Gemini API key - LOCAL ONLY

# 👥 Target Audience

This project is designed for students and freshers who want to build a structured foundation in Microsoft technologies and prepare for Microsoft certification pathways.

#🏢 Built For

MIC Development Recruitment

The project helps candidates develop a structured learning habit and build foundational knowledge across Microsoft technology domains.

# 👩‍💻 Made By

Sneha