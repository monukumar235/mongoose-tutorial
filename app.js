import express from "express";
import route from "./routes/studentRoute.js";
import connectToDb from "./config/db.js";

const app = express();

app.use(express.json());

connectToDb();

app.use("/api",route);

app.listen(80,()=>{
    console.log("Server is running on port:80");
})
