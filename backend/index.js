import express from "express";
import dotenv from "dotenv";
import connectToDB from "./config/db.js";
import authRouter from "./routes/auth.routes.js";
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;
app.use(express.json());

app.use("/api/auth", authRouter);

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
