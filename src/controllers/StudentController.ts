import { Request, Response, NextFunction } from 'express';
import { ElectiveService } from '../services/ElectiveService';
import { asyncHandler } from "../utils/asyncHandler";
import ElectiveFilter from "../interfaces/IElectiveFilter"
import IEnrolledElective from "../interfaces/IEnrolledElective"
import { StudentService } from "../services/StudentService";

const { body, validationResult } = require('express-validator');

class StudentController {
    public enrollStudentValidationRules = [
        body('elective_id')
            .notEmpty()
            .withMessage('Elective ID is required'),
        body('priority')
            .isInt({ min: 1, max: 3 })
            .withMessage('Priority must be 1, 2, or 3')
    ];

    public validateRequest = (req: Request, res: Response, next: NextFunction): void => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: errors.array()
            });
            return;
        }
        next();
    };

    public enrollStudent = asyncHandler(async (req: Request, res: Response) => {
        const studentId = (req as any).student.id;
        const { elective_id } = req.body

        const student = await StudentService.getStudentById(studentId);
        if (!student) {
            res.status(404).json({
                success: false,
                message: "Student not found",
            });
            return;
        }

        const elective = await ElectiveService.getElectiveById(elective_id);
        if (!elective) {
            res.status(404).json({
                success: false,
                message: "Elective not found",
            });
            return;
        }

        console.log(student)
        const isAlreadyEnrolled = student.enrolled_electives.some(
            enrolled => enrolled.elective_id === elective_id
        );

        if (isAlreadyEnrolled) {
            res.status(400).json({
                success: false,
                message: "Student is already enrolled in this elective",
            });
            return;
        }

        const enrolledElective: IEnrolledElective = {
            elective_id: elective_id,
            priority: student.enrolled_electives.length + 1
        }

        const updatedStudent = await StudentService.enrollStudent(studentId, enrolledElective);

        res.status(200).json({
            success: true,
            message: "Student successfully enrolled in elective",
            data: updatedStudent
        });
    })
}

export default new StudentController();
