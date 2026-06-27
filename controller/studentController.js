import studentModel from "../models/studentModel.js";

const getStudents = async (req,res)=>{
    try {
        const student = await studentModel.find();
        res.status(200).json(student);
    } catch (error) {
        console.log("Error Occured while fetching student data..",error);
    }
}


export default getStudents;