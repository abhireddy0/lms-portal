import express from "express"
import dotenv from "dotenv"
import connectDb from "./config/connectDB.js"
import cookieParser from "cookie-parser"
import cors from "cors"

import userRouter from "./route/userRoute.js"
import authRoute from "./route/authRoute.js" 

dotenv.config();

const port = process.env.PORT || 8000;
const app = express();

app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// ✅ routes
app.use("/api/auth", authRoute);
app.use("/api/user", userRouter);

app.listen(port, () => {
  console.log(`SERVER IS Running on port ${port}`);
  connectDb();
});
