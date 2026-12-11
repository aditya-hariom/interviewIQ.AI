# 🚀 InterviewIQ.AI

<div align="center">

![InterviewIQ.AI Banner](https://img.shields.io/badge/InterviewIQ.AI-AI%20Mock%20Interview%20Platform-10b981?style=for-the-badge&logo=openai&logoColor=white)

[![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Express](https://img.shields.io/badge/Express-5.x-000000?style=flat-square&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47a248?style=flat-square&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![OpenRouter](https://img.shields.io/badge/AI-OpenRouter%20API-7c3aed?style=flat-square)](https://openrouter.ai/)
[![Razorpay](https://img.shields.io/badge/Payments-Razorpay-3395ff?style=flat-square&logo=razorpay&logoColor=white)](https://razorpay.com/)
[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg?style=flat-square)](https://opensource.org/licenses/ISC)

**Your 24/7 AI Mock Interview Partner — practice with voice avatars, get instant scoring, track your progress, and export PDF reports.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20App-10b981?style=for-the-badge&logo=render&logoColor=white)](https://interviewiq-frontend-7jk1.onrender.com)

[Live Demo](#-live-demo) • [Overview](#-overview) • [Features](#-key-features) • [Tech Stack](#-tech-stack) • [User Flow](#-user-flow) • [Project Structure](#-project-structure) • [Setup Guide](#-getting-started) • [API Reference](#-api-reference)

</div>

---

## 🌐 Live Demo

- **Frontend App:** https://interviewiq-frontend-7jk1.onrender.com
- **Backend API:** https://interviewiq-ai-1-60o1.onrender.com *(Free tier may take ~30–50s to wake up on first request)*

---

## 📖 Overview

**InterviewIQ.AI** is a full-stack mock interview platform built to make technical and HR interview practice feel like the real thing. Instead of static question lists, it reads your PDF resume, generates tailored questions that grow in difficulty, conducts a live voice-and-video interview session, scores each response in real time, and turns your results into an interactive analytics dashboard with a one-click PDF report.

---

## ✨ Key Features

- 📄 **Smart Resume Parsing** — Upload your resume as a PDF (`Multer` + `pdfjs-dist`), and `openai/gpt-4o-mini` via OpenRouter automatically detects your target role, experience, skills, and projects.
- 🎯 **Tailored Interview Modes** — Practice **Technical** or **HR** interviews customized to your background or manually entered role and experience.
- 🎙️ **Interactive AI Voice & Video Avatar** — Male and female AI interviewer avatars (`male-ai.mp4` / `female-ai.mp4`) speak each question aloud with Web Speech Synthesis while `webkitSpeechRecognition` turns your spoken answers into text in real time (with mic toggle and typing fallback).
- ⏱️ **Progressive Difficulty & Timers** — 5 questions per session with built-in countdown timers:
  | Question | Difficulty | Time Limit |
  | :--- | :--- | :--- |
  | Question 1 & 2 | Easy | `60s` |
  | Question 3 & 4 | Medium | `90s` |
  | Question 5 | Hard | `120s` |
- 📊 **Instant Answer Scoring & Feedback** — Each response is rated `0–10` across **Confidence**, **Communication**, and **Correctness**, paired with concise, actionable feedback.
- 📈 **Analytics Dashboard & PDF Export** — Review overall performance (`react-circular-progressbar`), question-wise score trends (`Recharts`), and download a clean A4 summary report (`jsPDF` + `jspdf-autotable`).
- 🗂️ **Interview History** — Every session is saved in MongoDB so you can revisit past interviews and reopen full reports from `/history`.
- 🔐 **Google Auth & Razorpay Credits** — Sign in securely with Firebase Google Auth + HTTP-only JWT cookies. New accounts receive **1000 free credits** (`50` credits per interview), with instant credit top-ups on `/pricing` powered by **Razorpay** (`Starter Pack`: ₹100 / 150 credits, `Pro Pack`: ₹500 / 650 credits).

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite 8, Tailwind CSS v4, Redux Toolkit, React Router DOM v7, Motion, React Icons |
| **Charts & PDF** | Recharts, `react-circular-progressbar`, `jsPDF`, `jspdf-autotable` |
| **Voice & Browser APIs** | Web Speech API (`SpeechSynthesis` & `webkitSpeechRecognition`) |
| **Backend** | Node.js (ES Modules), Express 5, Mongoose, Multer, `pdfjs-dist` |
| **Database & Auth** | MongoDB, Firebase Authentication (Google OAuth), JWT (`jsonwebtoken`), `cookie-parser` |
| **AI & Payments** | OpenRouter API (`openai/gpt-4o-mini`), Razorpay Node SDK + HMAC-SHA256 verification |

---

## 🔄 User Flow

```mermaid
flowchart TD
    A[Sign in with Google] --> B[Home Dashboard]
    B --> C[Setup Role & Mode or Upload PDF Resume]
    C --> D[Generate 5 Tailored Questions - 50 Credits]
    D --> E[AI Avatar Speaks Question]
    E --> F[Speak via Mic or Type Answer]
    F --> G[AI Scores & Gives Feedback]
    G --> H{Next Question?}
    H -->|Yes| E
    H -->|No| I[Finish & Save Interview]
    I --> J[Analytics Dashboard & Score Charts]
    J --> K[Download PDF Report / View History]
    B -.->|Low Credits| L[Pricing Page - Razorpay Checkout]
```

---

## 📁 Project Structure

```text
interviewIQ.AI/
├── client/                             # Frontend (React + Vite)
│   ├── public/                         # Static public assets
│   ├── src/
│   │   ├── assets/                     # Images and AI avatar videos (Videos/)
│   │   ├── components/                 # Reusable UI & interview steps
│   │   │   ├── AuthModel.jsx           # Google login modal
│   │   │   ├── Footer.jsx              # Footer section
│   │   │   ├── Navbar.jsx              # Navigation, credits badge & user menu
│   │   │   ├── Step1SetUp.jsx          # Interview setup & PDF resume upload
│   │   │   ├── Step2Interview.jsx      # AI video avatar, timer & voice Q&A
│   │   │   ├── Step3Report.jsx         # Score charts, breakdown & PDF export
│   │   │   └── Timer.jsx               # Circular countdown timer
│   │   ├── pages/                      # App pages
│   │   │   ├── Auth.jsx                # Google sign-in page
│   │   │   ├── Home.jsx                # Landing page & dashboard
│   │   │   ├── InterviewHistory.jsx    # Saved interview list (/history)
│   │   │   ├── InterviewPage.jsx       # Multi-step interview flow (/interview)
│   │   │   ├── InterviewReport.jsx     # Individual report page (/report/:id)
│   │   │   └── Pricing.jsx             # Credit packs & Razorpay checkout (/pricing)
│   │   ├── redux/                      # Redux store & userSlice
│   │   ├── utils/                      # Firebase configuration
│   │   ├── App.jsx                     # Routes & session hydration
│   │   ├── index.css                   # Tailwind CSS setup
│   │   └── main.jsx                    # App entry point
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/                             # Backend (Node.js + Express)
│   ├── config/                         # MongoDB connection & JWT token helper
│   ├── controllers/                    # Auth, User, Interview & Payment logic
│   │   ├── auth.controllers.js
│   │   ├── interview.controller.js
│   │   ├── payment.controller.js
│   │   └── user.controller.js
│   ├── middlewares/                    # JWT auth guard (isAuth) & Multer config
│   ├── models/                         # Mongoose schemas (User, Interview, Payment)
│   ├── public/                         # Temporary storage for uploaded resumes
│   ├── routes/                         # Express API route definitions
│   ├── services/                       # OpenRouter AI & Razorpay service helpers
│   ├── index.js                        # Server entry point
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## ⚙️ Getting Started

### Prerequisites
- **Node.js** `v18+`
- **MongoDB** (MongoDB Atlas or local instance)
- API keys for **OpenRouter**, **Firebase**, and **Razorpay** *(optional if skipping payments)*

### 1. Clone the Repository
```bash
git clone https://github.com/aditya-hariom/interviewIQ.AI.git
cd interviewIQ.AI
```

### 2. Setup Backend (`/server`)
```bash
cd server
npm install
```

Create `server/.env`:
```env
PORT=8000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
OPENROUTER_API_KEY=your_openrouter_api_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

Start the server:
```bash
npm run dev
```
> Backend runs at `http://localhost:8000`.

### 3. Setup Frontend (`/client`)
Open a new terminal:
```bash
cd client
npm install
```

Create `client/.env`:
```env
VITE_FIREBASE_APIKEY=your_firebase_api_key
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

Start the client:
```bash
npm run dev
```
> Frontend runs at `http://localhost:5173`.

---

## 🔐 Environment Variables

### Backend (`server/.env`)
| Variable | Purpose |
| :--- | :--- |
| `PORT` | Port for the Express server (default: `8000`) |
| `MONGODB_URL` | MongoDB connection string |
| `JWT_SECRET` | Secret key for signing and verifying JWT auth cookies |
| `OPENROUTER_API_KEY` | OpenRouter API key used for resume parsing, questions & feedback |
| `RAZORPAY_KEY_ID` | Razorpay Key ID for creating payment orders |
| `RAZORPAY_KEY_SECRET` | Razorpay Key Secret for verifying payment signatures |

### Frontend (`client/.env`)
| Variable | Purpose |
| :--- | :--- |
| `VITE_FIREBASE_APIKEY` | Firebase Web API key for Google Sign-In |
| `VITE_RAZORPAY_KEY_ID` | Public Razorpay Key ID for opening the Checkout modal |
| `VITE_SERVER_URL` | Backend API base URL (optional; defaults to `localhost:8000` in dev) |

---

## 📡 API Reference

### Auth (`/api/auth`)
| Method & Endpoint | Description |
| :--- | :--- |
| `POST /google` | Signs in or registers a user via Google and sets an HTTP-only JWT cookie |
| `GET /logout` | Clears the authentication cookie |

### User (`/api/user`)
| Method & Endpoint | Description |
| :--- | :--- |
| `GET /current-user` | Returns the authenticated user profile and current credit balance |

### Interview (`/api/interview`)
| Method & Endpoint | Description |
| :--- | :--- |
| `POST /resume` | Parses an uploaded PDF resume and extracts role, experience, projects & skills |
| `POST /generate-questions` | Deducts 50 credits and generates 5 tailored interview questions |
| `POST /submit-answer` | Evaluates a submitted answer and returns scores + short feedback |
| `POST /finish` | Calculates final average scores and marks the interview as completed |
| `GET /get-interview` | Returns all saved interviews for the logged-in user |
| `GET /report/:id` | Returns full score breakdown and feedback for a specific interview |

### Payment (`/api/payment`)
| Method & Endpoint | Description |
| :--- | :--- |
| `POST /order` | Creates a Razorpay order for the selected credit pack |
| `POST /verify` | Verifies Razorpay HMAC-SHA256 signature and adds purchased credits |

---

## 🤝 Contributing

Contributions, bug reports, and feature ideas are welcome! Feel free to open an issue or submit a pull request on the [issues page](https://github.com/aditya-hariom/interviewIQ.AI/issues).

---

## 📄 License

This project is licensed under the [ISC License](https://opensource.org/licenses/ISC).

---

<div align="center">

**Built with ❤️ by [aditya-hariom](https://github.com/aditya-hariom)**

</div>
