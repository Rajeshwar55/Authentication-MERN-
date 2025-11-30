import express from "express";
import cors from "cors";
import "dotenv/config";
import cookieParser from "cookie-parser";
import connectDB from "./config/mongodb.js";
import authRouter from "./routes/authRoutes.js"
const app = express();
const port = process.env.PORT || 4000;
connectDB();
app.use(express.json());
app.use(cookieParser());
app.use(cors({credentials:true}));
app.use('/api/auth',authRouter)
app.use('/',(req,res)=>{
  res.send("api is activated")
})

app.listen(port,()=>{
  console.log(`my server is running at http://localhost:${port}`)
})