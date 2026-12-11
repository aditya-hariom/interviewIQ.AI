# InterviewIQ.AI

<div align="center">

![InterviewIQ.AI Banner](https://img.shields.io/badge/InterviewIQ.AI-AI%20Mock%20Interviews-10b981?style=for-the-badge)

[![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Express](https://img.shields.io/badge/Express-5.x-000000?style=flat-square&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47a248?style=flat-square&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![OpenRouter](https://img.shields.io/badge/AI-OpenRouter-7c3aed?style=flat-square)](https://openrouter.ai/)
[![Razorpay](https://img.shields.io/badge/Payments-Razorpay-3395ff?style=flat-square&logo=razorpay&logoColor=white)](https://razorpay.com/)

**Practice technical and HR interviews with an AI interviewer that speaks, listens, scores your answers, and gives you a full PDF report.**

[What It Does](#-what-it-does) • [Built With](#-built-with) • [How It Works](#-how-it-works) • [Folder Guide](#-folder-guide) • [Run Locally](#-run-locally) • [API Routes](#-api-routes)

</div>

---

## What It Does

**InterviewIQ.AI** helps you prepare for job interviews without needing another person. You can upload your resume (or enter your role manually), talk or type your answers to an AI interviewer, get quick feedback after every question, and view your full score report at the end.

---

## Main Features

- **Smart Resume Reader:** Upload a PDF resume and the app pulls out your role, experience, skills, and projects automatically using `pdfjs-dist` and OpenRouter AI (`openai/gpt-4o-mini`).
- **Custom Interview Setup:** Pick your target job role, experience level, and interview type (**Technical** or **HR**).
- **Speaking AI Avatar & Voice Input:**
  - Plays a male or female AI avatar video that matches the browser's text-to-speech voice.
  - Lets you speak your answer into your mic (using `webkitSpeechRecognition`) or type it directly.
  - Includes 5 timed questions that get harder step by step:
    - Questions 1 & 2: Easy (`60` seconds each)
    - Questions 3 & 4: Medium (`90` seconds each)
    - Question 5: Hard (`120` seconds)
- **Instant Scoring & Short Feedback:** Every answer is scored from `0` to `10` on **Confidence**, **Communication**, and **Correctness**, along with brief advice on how to improve.
- **Score Charts & PDF Download:** After finishing, you get an analytics screen with progress charts (`Recharts`) and a **Download PDF** button (`jsPDF`) to save your report.
- **Past Interview History:** All completed interviews are saved in MongoDB so you can check your old scores and reopen any report from `/history`.
- **Google Login & Credit System:**
  - Sign in with Google (Firebase + HTTP-only JWT cookies).
  - New accounts start with **1000 free credits**, and each interview uses **50 credits**.
  - Buy extra credits anytime on `/pricing` using **Razorpay** (`Starter Pack`: ₹100 for 150 credits, `Pro Pack`: ₹500 for 650 credits).

---

## Built With

### Frontend (`/client`)
- **UI & Build:** React 19, Vite 8, Tailwind CSS v4
- **State & Routing:** Redux Toolkit, React Router DOM v7
- **Animations & Icons:** Motion, React Icons
- **Charts & PDF:** Recharts, `react-circular-progressbar`, `jsPDF`, `jspdf-autotable`
- **Auth & API:** Firebase Google Auth, Axios
- **Voice Features:** Browser Web Speech API (`speechSynthesis` and `webkitSpeechRecognition`)

### Backend (`/server`)
- **Server:** Node.js (ES Modules), Express 5
- **Database:** MongoDB with Mongoose
- **AI & PDF:** OpenRouter API (`openai/gpt-4o-mini`), `pdfjs-dist`, Multer
- **Auth & Security:** JSON Web Tokens (JWT), `cookie-parser`, CORS
- **Payments:** Razorpay Node SDK + Node `crypto` signature check

---

## How It Works

```mermaid
flowchart TD
    A[Login with Google] --> B[Open Home Dashboard]
    B --> C[Enter Role & Experience or Upload PDF Resume]
    C --> D[Generate 5 AI Questions - Uses 50 Credits]
    D --> E[AI Avatar Reads Question]
    E --> F[Speak or Type Your Answer]
    F --> G[Get Instant Score & Feedback]
    G --> H{More Questions Left?}
    H -->|Yes| E
    H -->|No| I[View Score Charts & Report]
    I --> J[Download Report as PDF]
```

---

## Folder Guide

```text
interviewIQ.AI/
├── client/                         # React + Vite frontend
│   ├── public/
│   ├── src/
│   │   ├── assets/                 # Images and avatar videos (Videos/)
│   │   ├── components/
│   │   │   ├── AuthModel.jsx       # Login popup modal
│   │   │   ├── Footer.jsx          # Page footer
│   │   │   ├── Navbar.jsx          # Header with credits and account menu
│   │   │   ├── Step1SetUp.jsx      # Role, mode & resume upload form
│   │   │   ├── Step2Interview.jsx  # Live AI video, voice & answer screen
│   │   │   ├── Step3Report.jsx     # Final charts, breakdown & PDF export
│   │   │   └── Timer.jsx           # Countdown circle timer
│   │   ├── pages/
│   │   │   ├── Auth.jsx            # Google sign-in page
│   │   │   ├── Home.jsx            # Main landing page
│   │   │   ├── InterviewHistory.jsx # List of your past interviews
│   │   │   ├── InterviewPage.jsx   # Controls Step 1 -> Step 2 -> Step 3
│   │   │   ├── InterviewReport.jsx # Loads a saved report by ID
│   │   │   └── Pricing.jsx         # Credit packs & Razorpay checkout
│   │   ├── redux/                  # Redux store and user slice
│   │   ├── utils/                  # Firebase setup
│   │   ├── App.jsx                 # App routes and user check
│   │   └── main.jsx                # React entry file
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/                         # Node + Express backend
│   ├── config/                     # MongoDB connection & JWT helper
│   ├── controllers/                # Logic for auth, user, interview & payment
│   ├── middlewares/                # Auth guard (isAuth) & Multer upload
│   ├── models/                     # MongoDB schemas (User, Interview, Payment)
│   ├── public/                     # Temporary folder for uploaded resumes
│   ├── routes/                     # API route files
│   ├── services/                   # OpenRouter AI & Razorpay helpers
│   ├── index.js                    # Backend entry point
│   └── package.json
│
└── README.md
```

---

## Run Locally

### What You Need First
- [Node.js](https://nodejs.org/) (v18 or newer)
- [MongoDB](https://www.mongodb.com/) (MongoDB Atlas cloud or local MongoDB)
- API keys for [OpenRouter](https://openrouter.ai/), [Firebase](https://firebase.google.com/), and [Razorpay](https://razorpay.com/) (for payment testing)

### 1. Download the Project
```bash
git clone https://github.com/aditya-hariom/interviewIQ.AI.git
cd interviewIQ.AI
```

### 2. Set Up the Backend (`/server`)
```bash
cd server
npm install
```

Create a `.env` file inside `server/` and add:
```env
PORT=8000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
OPENROUTER_API_KEY=your_openrouter_api_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

Start the backend:
```bash
npm run dev
```
> Backend runs at `http://localhost:8000`.

### 3. Set Up the Frontend (`/client`)
Open a new terminal:
```bash
cd client
npm install
```

Create a `.env` file inside `client/` and add:
```env
VITE_FIREBASE_APIKEY=your_firebase_api_key
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

Start the frontend:
```bash
npm run dev
```
> Frontend runs at `http://localhost:5173`.

---

## API Routes

### Auth (`/api/auth`)
- `POST /google` — Logs in or creates a user from Google Auth and sets a JWT cookie.
- `GET /logout` — Clears the login cookie.

### User (`/api/user`)
- `GET /current-user` — Returns the logged-in user's details and credit balance.

### Interview (`/api/interview`)
- `POST /resume` — Uploads a PDF resume and pulls out role, experience, skills, and projects.
- `POST /generate-questions` — Deducts 50 credits and creates 5 tailored interview questions.
- `POST /submit-answer` — Checks your answer and sends back scores and short feedback.
- `POST /finish` — Saves final average scores and marks the interview as completed.
- `GET /get-interview` — Gets all interviews for the logged-in user.
- `GET /report/:id` — Gets the full report for one interview.

### Payment (`/api/payment`)
- `POST /order` — Creates a Razorpay payment order.
- `POST /verify` — Checks the Razorpay payment signature and adds credits to the user's account.

---

## Contributing

Pull requests and issue reports are always welcome! Check the [issues page](https://github.com/aditya-hariom/interviewIQ.AI/issues) if you want to suggest an improvement.

---

## License

Licensed under the [ISC License](https://opensource.org/licenses/ISC).

---

<div align="center">
  Made by <a href="https://github.com/aditya-hariom">aditya-hariom</a>
</div>
