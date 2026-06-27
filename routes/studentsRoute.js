import express from 'express';
import { getStudents,createStudent ,updateStudent,updateStudentPatch,deleteStudent,getStudentById} from '../controller/studentController.js';

const route = express.Router();

route.get("/students",getStudents);
route.post("/add-student",createStudent);
route.put("/update-student/:id",updateStudent);
route.patch("/update-student/:id",updateStudentPatch);
route.delete("/delete-student/:id",deleteStudent);
route.get("/student/:id",getStudentById);


export default route;