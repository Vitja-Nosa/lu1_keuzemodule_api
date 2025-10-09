import { Request, Response, NextFunction } from 'express';
import { ElectiveService } from '../services/ElectiveService';
import { asyncHandler } from "../utils/asyncHandler";
import { ElectiveFilter } from "../interfaces/IElectiveFilter"
import { StudentService } from "../services/StudentService";

const { body, validationResult } = require('express-validator');

class StudentController {
    public enrollStudent = asyncHandler(async (req: Request, res: Response) => {

        // auth user
        const id = (req as any).student.id;
        console.log(id)
        const student = await StudentService.getStudentById(id);
        console.log(student);

        //id enrollment


    })
}

export default new StudentController();
