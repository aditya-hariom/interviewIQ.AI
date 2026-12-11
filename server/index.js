import express from "express"
import dotenv from "dotenv"
import connectDb from "./config/connectDb.js"  // file ka name .js hai isliye
import cookieParser from "cookie-parser"
dotenv.config()
import cors from "cors"
import authRouter from "./routes/auth.route.js"
import userRouter from "./routes/user.route.js"
import interviewRouter from "./routes/interview.route.js"
import paymentRouter from "./routes/payment.route.js"


const app = express()
const allowedOrigins = [
    "http://localhost:5173",
    "https://interviewiq-frontend-7jk1.onrender.com",
    ...(process.env.CLIENT_URL ? process.env.CLIENT_URL.split(",").map((u) => u.trim()) : []),
]

const corsOptions = {
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin) || /^https:\/\/interviewiq.*\.onrender\.com$/.test(origin)) {
            return callback(null, true)
        }
        return callback(new Error("Not allowed by CORS"))
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
}

app.use(cors(corsOptions))
app.options(/.*/, cors(corsOptions))

app.use(express.json())
app.use(cookieParser())

app.get("/", (req, res) => {
    res.status(200).json({ status: "ok", message: "InterviewIQ.AI Server is running" })
})

app.use("/api/auth",authRouter)
app.use("/api/user", userRouter)
app.use("/api/interview", interviewRouter)
app.use("/api/payment", paymentRouter)


const PORT = process.env.PORT || 8000
app.listen(PORT , ()=>{
    console.log(`server running on port ${PORT}`)
    connectDb()    // jo export kiye hai wo yaha par connect kar denge
})