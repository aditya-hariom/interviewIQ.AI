import dotenv from "dotenv"
dotenv.config()
import Razorpay from "razorpay"

// Initialize lazily/safely so server startup does not fail when Razorpay env keys are unset.
const razorpay =
  process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET
    ? new Razorpay({
        key_id: process.env.RAZORPAY_KEY_ID,
        key_secret: process.env.RAZORPAY_KEY_SECRET,
      })
    : null

export default razorpay
