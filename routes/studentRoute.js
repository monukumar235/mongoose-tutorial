import express from 'express';
import getStudents from '../controller/studentController.js';

const route = express.Router();

route.get("/student",getStudents);

export default route;