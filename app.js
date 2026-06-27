import mongoose from "mongoose";

const connectToDb = async ()=>{
    try {
        await mongoose.connect("mongodb://localhost:27017/StudentDb");
        console.log("SuccessFully Connected To DataBase....");
        
    } catch (error) {
        console.log("Error while connecting to database",error);
    }
}
connectToDb();

const studentSchema = new mongoose.Schema({
    name : String,
    age : Number,
    email : String,
    city : String,
    isActive : Boolean
});

const studentModel = new mongoose.model('students',studentSchema);

const getStuddents = async ()=>{
    const students = await studentModel.find({});
    console.log(students);
}

getStuddents();