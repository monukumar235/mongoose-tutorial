
import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
    name : String,
    age : Number,
    email : String,
    city : String,
    isActive : Boolean
});

const studentModel = mongoose.model('students',studentSchema);

export default studentModel;