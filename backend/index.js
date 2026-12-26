import express from "express";
import dotenv from "dotenv";
import connectToDB from "./config/db.js";
import authRouter from "./routes/auth.routes.js";
import cors from "cors"
import cookieParser from "cookie-parser";
import userRouter from "./routes/user.routes.js";
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin:"http://localhost:5173",
  credentials:true 
}))

app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);


app.get("/", (req, res) => {
  res.send("server started");
});

const startServer = async () => {
  try {
    await connectToDB();
    app.listen(PORT, () => console.log("server started on port" + PORT));
  } catch (error) {
    console.log(error.message);
  }
};
startServer();
