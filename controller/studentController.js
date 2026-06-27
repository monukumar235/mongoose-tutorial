import Student from "../models/studentModels.js";

export const getStudents = async (req,res)=>{
    try{
        const students = await Student.find();
        res.json(students);
    }catch(error){
        console.status(500).json({message : "Error while fatching the student data",error});
    }
}

export const createStudent = async (req,res)=>{
    try {
        console.log(req.body);
        const newStd = new Student(req.body);
        console.log(newStd)
        const result = await newStd.save();
        console.log(result);
        res.status(201).json({
            message : "New Student Created",
            data : result,
            success : true
        })
    } catch (error) {
        res.status(500).json({message : "Error while create new student  data",error});
        
    }
}

export const updateStudent  = async (req,res) =>{
    try {
        const id = req.params.id;
        const updatedStd = await Student.findByIdAndUpdate(id,req.body,{
            new : true,
            overwrite : true
        });
        res.status(200).json({
            message : "Student Updated SuccessFully..",
            success : true,
            data : updatedStd
        })
    } catch (error) {
        res.status(500).json({message :"Error while updating student"});
    }
}

export const updateStudentPatch = async (req,res)=>{
    try {
        const id = req.params.id;
        const updatedStdPatch = await Student.findByIdAndUpdate(id,req.body,{new :true});
        res.status(200).json({
            data : updateStudentPatch,
            message : "Record Updated Successfully",
            success : true
        });
    } catch (error) {
        res.status(500).json({message : "Error while upading the record"});
    }
}

export const deleteStudent = async (req,res)=>{
    try{
        const id = req.params.id;
        const deletedStd = await Student.findByIdAndDelete(id);

        if(!deletedStd){
            res.status(404).json({
                message : "Record Not Found with this id",
                success : false,
                id : id
            });
        }

        res.status(200).json({
            message :"Record Deleted SuccessFully..",
            success : true,
            data : deletedStd
        })
    }catch(error){
        res.status(500).json({message : "error while deleting the record.."});
    }
}

export const getStudentById = async (req,res)=>{
    try {
        const id = req.params.id;
        const result = await Student.findById(id);

        if(!result){
            res.status(404).json({
                message : "Record not found..",
                success : false,
                data : result
            });
        }

        res.status(200).json({
            message : "Record fatched..",
            success : true,
            data : result
        });

    } catch (error) {
        res.status(500).json({
            message : "Error while fatchinng the record.."
        });
    }
}