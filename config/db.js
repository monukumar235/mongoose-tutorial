import mongoose from "mongoose";

export const connectToDb = async ()=>{
    try {
        await mongoose.connect("mongodb://localhost:27017/StudentDb");
        console.log("Connected SuccessFully....");
    } catch (error) {
        console.log("Error connecting mongoDb..",error);
    }
}