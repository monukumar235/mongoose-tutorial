import express from 'express';
import { connectToDb } from './config/db.js';
import studentsRoute from './routes/studentsRoute.js';

const app = express();

connectToDb();

app.use(express.json());

app.use("/api",studentsRoute);

app.listen(3000,()=>{
    console.log("Server running at port 3000");
});
