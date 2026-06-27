import mongoose from "mongoose";

const connectToDb = async ()=>{
    try {
        await mongoose.connect("mongodb://localhost:27017/StudentDb");
        console.log("SuccessFully Connected To MongoDb...........");
    } catch (error) {
        console.log("Error While Connecting to MongoDb",error);
    }
}

export default connectToDb;