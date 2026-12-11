# 🚀 InterviewIQ.AI

<div align="center">

![InterviewIQ.AI Banner](https://img.shields.io/badge/InterviewIQ-AI%20Mock%20Interviews-6366f1?style=for-the-badge&logo=openai&logoColor=white)

[![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Express](https://img.shields.io/badge/Express-5.x-000000?style=flat-square&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47a248?style=flat-square&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![OpenRouter](https://img.shields.io/badge/AI-OpenRouter%20API-7c3aed?style=flat-square)](https://openrouter.ai/)
[![Razorpay](https://img.shields.io/badge/Payments-Razorpay-02042b?style=flat-square&logo=razorpay&logoColor=3395ff)](https://razorpay.com/)
[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg?style=flat-square)](https://opensource.org/licenses/ISC)

**Master your next tech interview with intelligent, AI-powered mock interviews, real-time voice avatars, and instant PDF performance reports.**

[Features](#-features) • [Tech Stack](#-tech-stack) • [Project Structure](#-project-structure) • [Getting Started](#-getting-started) • [Environment Variables](#-environment-variables) • [API Endpoints](#-api-endpoints) • [Roadmap](#-roadmap)

</div>

---

## 📖 Overview

**InterviewIQ.AI** is a full-stack, AI-powered mock interview platform designed to help job seekers practice technical and HR/behavioral interviews. By combining PDF resume parsing, tailored question generation, synchronized voice-and-video AI avatars with speech-to-text input, instant answer evaluation, interactive analytics, downloadable PDF reports, and Razorpay credit top-ups, InterviewIQ simulates realistic interview rounds from end to end.

---

## ✨ Features

- 🎯 **Tailored Interview Setup**: Customize interview sessions by job role, experience level, and interview mode (`Technical` or `HR`).
- 📄 **Resume PDF Parsing**: Upload your resume PDF; the backend extracts text with `pdfjs-dist` and parses role, experience, projects, and skills via OpenRouter AI to personalize questions.
- 🎙️ **Interactive Voice & Video AI Interviewer**:
  - Animated male/female AI avatars synchronized with browser **Web Speech API** (`speechSynthesis` for spoken questions/feedback and `webkitSpeechRecognition` for live voice-to-text answers, with mic toggle).
  - Timed questions progressing from easy to hard.
- 📊 **Real-Time Evaluation & Analytics Dashboard**:
  - Instant feedback and scoring (`0–10`) across **Confidence**, **Communication**, and **Correctness**.
  - Interactive score trend chart (`Recharts`) and circular overall performance indicator (`react-circular-progressbar`).
- 📑 **Downloadable PDF Performance Reports**: Export structured A4 interview reports with overall score, skill breakdown, advice, and a question-by-question feedback table (`jsPDF` + `jspdf-autotable`).
- 🗄️ **Persistent Interview History**: View all past interviews (`/history`) and reopen full analytics reports (`/report/:id`) stored in MongoDB.
- 🔐 **Google + JWT Cookie Authentication**: Firebase Google Sign-In paired with HTTP-only JWT session cookies.
- 💳 **Credits & Razorpay Payments**: Built-in credit system (50 credits per interview) with a `/pricing` page and Razorpay checkout + HMAC-SHA256 payment verification (`Starter Pack`: ₹100 / 150 credits, `Pro Pack`: ₹500 / 650 credits).

---

## 🛠️ Tech Stack

### Frontend (`/client`)
- **Framework**: [React 19](https://react.dev/) + [Vite 8](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **State Management**: [Redux Toolkit](https://redux-toolkit.js.org/) + React-Redux
- **Routing**: [React Router DOM v7](https://reactrouter.com/)
- **Animations & Icons**: [Motion](https://motion.dev/) & [React Icons](https://react-icons.github.io/react-icons/)
- **Charts & Progress UI**: [Recharts](https://recharts.org/) & [react-circular-progressbar](https://www.npmjs.com/package/react-circular-progressbar)
- **PDF Export**: [jsPDF](https://github.com/parallax/jsPDF) & [jsPDF-AutoTable](https://github.com/simonbengtsson/jsPDF-AutoTable)
- **HTTP Client**: [Axios](https://axios-http.com/)
- **Auth Provider**: [Firebase Authentication](https://firebase.google.com/)
- **Browser APIs**: Web Speech API (`SpeechSynthesis`, `webkitSpeechRecognition`)

### Backend (`/server`)
- **Runtime**: [Node.js](https://nodejs.org/) (ES Modules)
- **Framework**: [Express.js 5](https://expressjs.com/)
- **Database**: [MongoDB](https://www.mongodb.com/) with [Mongoose](https://mongoosejs.com/)
- **AI Integration**: [OpenRouter API](https://openrouter.ai/)
- **Payments**: [Razorpay Node SDK](https://razorpay.com/docs/payments/server-integration/nodejs/) + `crypto` signature verification
- **File Handling & PDF Extraction**: [Multer](https://github.com/expressjs/multer) & [PDF.js (`pdfjs-dist`)](https://mozilla.github.io/pdf.js/)
- **Security & Tokens**: [JSON Web Tokens (JWT)](https://jwt.io/), [Cookie-Parser](https://github.com/expressjs/cookie-parser), [CORS](https://github.com/expressjs/cors)

---

## 📁 Project Structure

```text
interviewIQ.AI/
├── client/                         # Frontend Application (React + Vite)
│   ├── public/                     # Static assets
│   ├── src/
│   │   ├── assets/                 # Images and AI avatar videos (Videos/)
│   │   ├── components/             # UI components (Navbar, Footer, AuthModel, Step1SetUp, Step2Interview, Step3Report, Timer)
│   │   ├── pages/                  # Route pages (Home, Auth, InterviewPage, InterviewHistory, InterviewReport, Pricing)
│   │   ├── redux/                  # Redux store and userSlice
│   │   ├── utils/                  # Firebase config & helpers
│   │   ├── App.jsx                 # App routes and auth hydration
│   │   ├── main.jsx                # React root entry point
│   │   └── index.css               # Global Tailwind CSS styles
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/                         # Backend API (Node.js + Express)
│   ├── config/                     # MongoDB connection & JWT token helper
│   ├── controllers/                # Route controllers (auth, user, interview, payment)
│   ├── middlewares/                # Auth (isAuth) and Multer upload middlewares
│   ├── models/                     # Mongoose schemas (User, Interview, Payment)
│   ├── routes/                     # Express API routes (auth, user, interview, payment)
│   ├── services/                   # OpenRouter AI & Razorpay services
│   ├── index.js                    # Server entry point
│   └── package.json
│
└── README.md                       # Project documentation
```

---

## ⚙️ Getting Started

### Prerequisites

Ensure you have the following installed on your machine:
- [Node.js](https://nodejs.org/) (v18.x or later recommended)
- [MongoDB](https://www.mongodb.com/) (Local instance or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))
- Git

---

### 1. Clone the Repository

```bash
git clone https://github.com/aditya-hariom/interviewIQ.AI.git
cd interviewIQ.AI
```

---

### 2. Setup Backend (`server`)

1. Navigate to the `server` directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file inside the `server/` folder:
   ```env
   PORT=8000
   MONGODB_URL=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   OPENROUTER_API_KEY=your_openrouter_api_key
   RAZORPAY_KEY_ID=your_razorpay_key_id
   RAZORPAY_KEY_SECRET=your_razorpay_key_secret
   ```

4. Start the backend development server:
   ```bash
   npm run dev
   ```
   > Server will run at `http://localhost:8000`.

---

### 3. Setup Frontend (`client`)

1. Open a new terminal and navigate to the `client` directory:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file inside the `client/` folder:
   ```env
   VITE_FIREBASE_APIKEY=your_firebase_api_key
   VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
   ```

4. Start the Vite development server:
   ```bash
   npm run dev
   ```
   > Client will run at `http://localhost:5173`.

---

## 🔐 Environment Variables

### Backend (`server/.env`)
| Variable | Description |
| :--- | :--- |
| `PORT` | Port number on which the Express server runs (default: `8000`) |
| `MONGODB_URL` | MongoDB connection URI string |
| `JWT_SECRET` | Secret key used for signing and verifying JWT tokens |
| `OPENROUTER_API_KEY` | API Key from OpenRouter for resume parsing, question generation & evaluation |
| `RAZORPAY_KEY_ID` | Razorpay Key ID for creating payment orders (optional if not testing payments) |
| `RAZORPAY_KEY_SECRET` | Razorpay Key Secret for order creation and signature verification |

### Frontend (`client/.env`)
| Variable | Description |
| :--- | :--- |
| `VITE_FIREBASE_APIKEY` | Firebase Web API key for Google authentication |
| `VITE_RAZORPAY_KEY_ID` | Public Razorpay Key ID used by the Checkout modal |

---

## 🔌 API Endpoints

| Group | Method & Path | Description |
| :--- | :--- | :--- |
| **Auth** | `POST /api/auth/google` | Authenticate/create user from Google Sign-In and set JWT cookie |
| **Auth** | `GET /api/auth/logout` | Clear auth cookie |
| **User** | `GET /api/user/current-user` | Fetch logged-in user profile and credit balance |
| **Interview** | `POST /api/interview/resume` | Upload & parse PDF resume into role, experience, projects, and skills |
| **Interview** | `POST /api/interview/generate-questions` | Deduct 50 credits and generate 5 tailored interview questions |
| **Interview** | `POST /api/interview/submit-answer` | Evaluate candidate answer and return score & feedback |
| **Interview** | `POST /api/interview/finish` | Finalize interview and compute overall report metrics |
| **Interview** | `GET /api/interview/get-interview` | List past interviews for the authenticated user |
| **Interview** | `GET /api/interview/report/:id` | Fetch detailed report for a specific interview |
| **Payment** | `POST /api/payment/order` | Create a Razorpay order for credit top-up |
| **Payment** | `POST /api/payment/verify` | Verify Razorpay signature and credit user account |

---

## 🛣️ Roadmap

- [x] 🎙️ Voice & Speech-to-Text integration for realistic spoken interviews
- [x] 📑 Downloadable PDF interview performance reports
- [x] 📈 Interview history & analytics dashboard
- [x] 💳 Razorpay credit purchase integration
- [ ] 📹 Webcam-based body language & eye-contact analysis
- [ ] 💻 In-browser coding editor & compiler for live coding rounds

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!
Feel free to check out the [issues page](https://github.com/aditya-hariom/interviewIQ.AI/issues) if you want to contribute.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'feat: Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the [ISC License](https://opensource.org/licenses/ISC).

---

<div align="center">
  <sub>Built with ❤️ by <a href="https://github.com/aditya-hariom">aditya-hariom</a></sub>
</div>
