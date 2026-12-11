# 🚀 InterviewIQ.AI 🤖✨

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

**InterviewIQ.AI** is an AI-powered mock interview preparation platform designed to help candidates build confidence, refine their communication skills, and ace real-world job interviews. By combining AI-driven resume parsing, customized question generation, interactive voice-synchronized avatars, and instant performance feedback, InterviewIQ.AI acts as a personal, 24/7 mock interviewer.

[Key Features](#-key-features) • [Tech Stack](#-tech-stack) • [Project Structure](#-project-structure) • [Environment Variables](#-environment-variables) • [Installation & Setup](#-installation--setup) • [User Journey](#-user-journey--core-flow) • [API Reference](#-api-reference)

</div>

---

## 🌟 Key Features

- **📄 AI Resume Analyzer**: Upload your resume in PDF format. The backend extracts text using `pdfjs-dist` and leverages OpenAI's `gpt-4o-mini` (via OpenRouter) to identify your role, experience level, core projects, and technical skills automatically.
- **⚙️ Customizable Interview Sessions**: Set up tailored mock interviews by choosing your target role, experience level, and mode (**Technical** or **HR**), or use the auto-extracted resume details.
- **🎭 Real-Time Voice & Video Avatars**:
  - Live animated female/male AI avatars (`female-ai.mp4` / `male-ai.mp4`) synchronized with browser Speech Synthesis.
  - Interactive speech support using the **Web Speech API** (`webkitSpeechRecognition` for live speech-to-text response tracking with mic toggle, and `speechSynthesis` for natural voice pacing).
  - Time-limited questions following a structured difficulty curve:
    - *Question 1 & 2* → Easy (`60s` limit)
    - *Question 3 & 4* → Medium (`90s` limit)
    - *Question 5* → Hard (`120s` limit)
- **📊 Real-Time AI Evaluation**: Submissions are graded immediately on a scale of `0–10` across three categories:
  - **Confidence**: Focuses on clarity, speed, and presentation.
  - **Communication**: Evaluates simplicity and structure.
  - **Correctness**: Assesses relevance and accuracy.
  - *Provides instant, constructive, 10–15 word professional feedback.*
- **📈 Rich Analytics Dashboard**: View overall score indicators, skill evaluations, and question-by-question performance trends using interactive charts (`Recharts` and `react-circular-progressbar`).
- **🗂️ History Tracking**: Track past interviews, inspect status and scores, and revisit previous reports anytime.
- **📄 Professional PDF Reports**: Download structured A4 performance reports containing scores, advice, and detailed question-by-question breakdowns using `jsPDF` and `jspdf-autotable`.
- **💳 Built-In Credits & Payments**: New users start with **1000 free credits** (`50` credits consumed per interview) and can top up credits using the integrated **Razorpay Payment Gateway** (`Starter Pack`: ₹100 for 150 credits; `Pro Pack`: ₹500 for 650 credits).

---

## 🛠️ Tech Stack

### Frontend (`/client`)
- **Framework**: React 19 + Vite 8
- **State Management**: Redux Toolkit (auth tracking & profile info)
- **Routing**: React Router DOM (v7)
- **Styling**: Tailwind CSS (v4)
- **Animations**: Motion (`motion`) & React Icons
- **Visual Analytics**: Recharts, React Circular Progressbar
- **PDF Generation**: jsPDF, jsPDF AutoTable
- **HTTP Client**: Axios
- **Browser APIs**: Web Speech API (`SpeechSynthesis`, `webkitSpeechRecognition`)

### Backend (`/server`)
- **Runtime**: Node.js (ES Modules)
- **Framework**: Express.js (v5)
- **Database**: MongoDB (via Mongoose ODM)
- **Authentication**: Firebase Google Authentication (Client SDK) + JWT Cookies (HTTP-only)
- **File Upload**: Multer
- **PDF Parsing**: `pdfjs-dist`
- **Payment Processing**: Razorpay Node SDK + `crypto` signature verification
- **AI Engine**: OpenRouter API (`openai/gpt-4o-mini`)

---

## 📁 Project Structure

```text
interviewIQ.AI/
├── client/                         # Frontend Application (Vite + React)
│   ├── public/                     # Static assets
│   ├── src/
│   │   ├── assets/                 # Images, icons, and AI avatar videos
│   │   │   └── Videos/             # male-ai.mp4 & female-ai.mp4
│   │   ├── components/             # Reusable layouts and step managers
│   │   │   ├── AuthModel.jsx       # Google sign-in modal wrapper
│   │   │   ├── Footer.jsx          # Footer component
│   │   │   ├── Navbar.jsx          # Top navigation, credits & user menu
│   │   │   ├── Step1SetUp.jsx      # Interview configuration & resume parsing
│   │   │   ├── Step2Interview.jsx  # Avatar rendering & Web Speech recognition
│   │   │   ├── Step3Report.jsx     # Analytics dashboard & PDF export
│   │   │   └── Timer.jsx           # Custom circular time tracker
│   │   ├── pages/                  # Main route views
│   │   │   ├── Auth.jsx            # Login gateway using Google OAuth
│   │   │   ├── Home.jsx            # Landing & dashboard view
│   │   │   ├── InterviewHistory.jsx # List of previous sessions
│   │   │   ├── InterviewPage.jsx   # Multi-step interview container
│   │   │   ├── InterviewReport.jsx # Saved report viewer
│   │   │   └── Pricing.jsx         # Credit plans & Razorpay checkout
│   │   ├── redux/                  # Redux slices and global store
│   │   ├── utils/                  # Firebase client helper
│   │   ├── App.jsx                 # Route mapping & user fetcher
│   │   ├── index.css               # Tailwind CSS configuration
│   │   └── main.jsx                # React root entry point
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/                         # Backend API Service (Express)
│   ├── config/                     # DB connector & JWT token generator
│   ├── controllers/                # Route controller layers
│   │   ├── auth.controllers.js
│   │   ├── interview.controller.js
│   │   ├── payment.controller.js
│   │   └── user.controller.js
│   ├── middlewares/                # Auth and upload middlewares
│   │   ├── isAuth.js               # JWT cookie authenticator
│   │   └── multer.js               # Local temporary resume storage
│   ├── models/                     # Mongoose schemas
│   │   ├── interview.model.js
│   │   ├── payment.model.js
│   │   └── user.model.js
│   ├── public/                     # Temporary Multer upload directory
│   ├── routes/                     # Express API routes
│   ├── services/                   # External service integrations
│   │   ├── openRouter.service.js   # AI prompts and OpenRouter API handler
│   │   └── razorpay.service.js     # Razorpay client instance builder
│   ├── index.js                    # Server entry point
│   └── package.json
│
└── README.md                       # Project documentation
```

---

## ⚙️ Environment Variables

Before starting the applications, configure the `.env` files in both the `server` and `client` directories.

### 1. Backend (`/server/.env`)
Create a file named `.env` in the `server/` directory:
```env
PORT=8000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_signing_secret
OPENROUTER_API_KEY=your_openrouter_api_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

### 2. Frontend (`/client/.env`)
Create a file named `.env` in the `client/` directory:
```env
VITE_FIREBASE_APIKEY=your_firebase_api_key
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

---

## 🚀 Installation & Setup

Follow these steps to run the application locally.

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [MongoDB](https://www.mongodb.com/) instance (MongoDB Atlas or local setup)
- Git

### Step 1: Clone the Repository
```bash
git clone https://github.com/aditya-hariom/interviewIQ.AI.git
cd interviewIQ.AI
```

### Step 2: Configure & Start Backend Server
1. Navigate to the `server` folder:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up `server/.env` as described in the [Environment Variables](#-environment-variables) section.
4. Run the server in development mode:
   ```bash
   npm run dev
   ```
   *The server will run on `http://localhost:8000` (or your configured `PORT`).*

### Step 3: Configure & Start Frontend Client
1. Open a new terminal and navigate to the `client` folder:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up `client/.env` as described in the [Environment Variables](#-environment-variables) section.
4. Run the frontend in development mode:
   ```bash
   npm run dev
   ```
   *The app will run on `http://localhost:5173`.*

---

## 🔄 User Journey & Core Flow

```mermaid
graph TD
    A[Sign in with Google OAuth] --> B[Dashboard / Home]
    B --> C[Configure Interview Settings]
    C -->|Optional| D[Upload Resume PDF]
    D -->|AI Extracts Profile| E[Generate Questions]
    C -->|Manual Inputs| E
    E --> F[Start Interactive Session]
    F --> G[Avatar Speaks Question]
    G --> H[Candidate Speaks/Types Response]
    H -->|Submit Answer| I[Real-time AI Feedback]
    I --> J{Next Question?}
    J -->|Yes| G
    J -->|No| K[Finish Session]
    K --> L[Generate Analytics Report]
    L --> M[Export Performance PDF]
```

---

## 📡 API Reference

### 🔐 Authentication (`/api/auth`)
* `POST /google` - Processes Google authentication details from the frontend client, creates or fetches the user, and sets an HTTP-only JWT cookie.
* `GET /logout` - Clears the authentication token cookie.

### 👤 User Information (`/api/user`)
* `GET /current-user` - Fetches profile details and remaining credits for the currently authenticated user.

### 🎙️ Interview Operations (`/api/interview`)
* `POST /resume` - Uploads a PDF resume, extracts text with `pdfjs-dist`, and uses `openai/gpt-4o-mini` to extract role, experience, skills, and projects.
* `POST /generate-questions` - Generates 5 tailored questions (`easy`, `medium`, `hard`) and deducts 50 credits from the user's account.
* `POST /submit-answer` - Submits a candidate's answer for evaluation and returns AI feedback and scores.
* `POST /finish` - Computes aggregate scores (confidence, communication, correctness) and marks the interview as completed.
* `GET /get-interview` - Lists past interviews for the authenticated user.
* `GET /report/:id` - Fetches detailed score breakdowns for a specific interview.

### 💳 Payment Integration (`/api/payment`)
* `POST /order` - Creates a new payment order using the Razorpay SDK.
* `POST /verify` - Validates the HMAC-SHA256 payment signature from Razorpay and increments user credits on success.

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

### Built with ❤️ by [aditya-hariom](https://github.com/aditya-hariom)

</div>
