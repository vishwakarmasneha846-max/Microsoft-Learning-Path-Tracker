# Microsoft Learning Path Tracker

A dark, Microsoft-inspired learning path tracker designed for **MIC Development Recruitment**.

The platform helps learners choose a Microsoft technology domain, follow a prerequisite-based learning journey, track their progress, access Microsoft Learn resources, and receive AI-powered explanations for their next learning step.

---
## 🌐 Live Demo

**Live Application:** https://microsoft-learning-path-tracker-production.up.railway.app/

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
- Azure architecture
- Cloud infrastructure
- Azure management and governance

### 🤖 AI & Data

Explore:

- Artificial Intelligence fundamentals
- AI applications
- AI agents
- Machine learning concepts
- Azure AI services

### 🔐 Security

Learn the foundations of:

- Security concepts
- Identity
- Microsoft Entra
- Access management
- Compliance
- Microsoft security solutions
- Microsoft Purview

---

# ✨ Features

### 📚 Structured Learning Paths

### 📊 Progress Tracking

### ✨ AI Learning Guide

### 🔄 Reset Progress

### 🌙 Microsoft-Inspired Dark Theme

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
Express.js backend receives the request
          ↓
Google Gemini API
          ↓
AI generates an explanation
          ↓
Explanation is displayed in the UI
```

### AI Request

The frontend sends information about:

- Learner's goal
- Completed learning step
- Next learning step

The backend sends this information to Gemini and returns the generated explanation to the frontend.

### 🛡️ AI Fallback

The application continues to work even if the Gemini API is unavailable.

If the AI request fails, the application displays a predefined fallback explanation.

This prevents an external AI API failure from breaking the learning tracker.

---

# 🛠️ Technologies Used

## Frontend

- HTML5
- CSS3
- JavaScript
- LocalStorage

## Backend

- Node.js
- Express.js

## AI

- Google Gemini API
- `@google/genai`

## Learning Resources

- Microsoft Learn

## Development Tools

- npm
- Git
- GitHub

---

# 📁 Project Structure

```text
Microsoft-Learning-Path-Tracker/
│
├── data/
│   └── paths.js
│       └── Learning path data for Cloud, AI & Data, and Security
│
├── images/
│   └── icons.png
│       └── Website favicon / icon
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
```

> **Important:** `.env` should never be uploaded to GitHub.

---

# ▶️ Running the Project Locally

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Then:

```bash
cd Microsoft-Learning-Path-Tracker
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create the `.env` file

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

### 4. Start the server

```bash
npm start
```

The server should start at:

```text
http://localhost:3000
```

Open the address in your browser.

---

# 💾 Data Storage

Learning progress is stored in the browser using `localStorage`.

The application uses:

```text
microsoftLearningProgress
```

Example:

```json
{
    "cloud": [
        "cloud-concepts",
        "azure-architecture"
    ],
    "ai": [
        "ai-concepts"
    ]
}
```

No database is required for the current version.

---

# 🎨 User Interface

The website includes:

- Microsoft-inspired navigation
- Hero section
- Domain selection
- Learning path cards
- Progress tracking
- Completion states
- AI Learning Guide
- Microsoft Learn links
- Reset progress functionality
- Responsive design

---

# 🏢 Built For

**MIC Development Recruitment**

The project helps candidates build a structured learning habit, understand Microsoft technologies, and prepare for foundational certification pathways.

---

# 🚀 Future Improvements

Possible future improvements include:

- User accounts
- Cloud-based progress synchronization
- Additional Microsoft technology domains
- More certification pathways
- Learning streaks
- Achievement badges
- Personalized learning goals
- Advanced AI recommendations
- Quizzes and assessments
- Admin dashboard
- Learning analytics

---

# 👩‍💻 Made By

## Sneha

Built for **MIC Development Recruitment**.

---

# 📄 License

This project was created for educational and recruitment purposes.

---

## ⭐ Acknowledgements

Learning resources are based on publicly available Microsoft Learn content.

AI-powered learning guidance is provided using the Google Gemini API.