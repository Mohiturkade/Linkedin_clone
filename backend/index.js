import express from "express";
import dotenv from "dotenv";
import connectToDB from "./config/db.js"
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("server started");
});

const startServer = async () => {
    try {
        await connectToDB();
        app.listen(PORT , () => console.log("server started on port" + PORT));

    } catch (error) {
        console.log(error.message)
    }
}
startServer();


