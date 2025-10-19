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

        const elective = await ElectiveService.getElectiveById(elective_id);
        if (!elective) {
            res.status(404).json({
                success: false,
                message: "Elective not found",
            });
            return;
        }

        const updatedStudent = await StudentService.enrollStudent(studentId, elective);

        res.status(200).json({
            success: true,
            message: "You successfully enrolled in the elective",
            data: updatedStudent
        });
    })

    public changePriorities = asyncHandler(async (req: Request, res: Response) => {
        const studentId = (req as any).student.id;
        const { newPriorities } = req.body

        if (
            !Array.isArray(newPriorities) ||
            !newPriorities.every(
                (e) =>
                    e &&
                    typeof e.elective_id === "string" &&
                    typeof e.priority === "number"
            )
        ) {
            return res.status(400).json({ message: "Invalid body format" });
        }

        const updatedStudent = await StudentService.changePriorities(studentId, newPriorities);

        res.status(200).json({
            success: true,
            message: "You successfully changed your choice order",
            data: updatedStudent
        });

    })

    public getMyElectives = asyncHandler(async (req: Request, res: Response) => {
        const studentId = (req as any).student.id

        const student = await StudentService.getStudentById(studentId);

        if (student) {

            const myElectivesIds = student.enrolled_electives.map(e => e.elective_id.toString());
            const myElectives = await ElectiveService.getAllElectives(myElectivesIds)


            const merged = myElectives.map(elective => {
                const match = student.enrolled_electives.find(
                    en => en.elective_id.toString() === elective._id.toString()
                );
                return match ? { ...elective ?? elective, priority: match.priority } : elective;
            });

            res.status(200).json({
                success: true,
                data: merged
            });
        }
    })
}

export default new StudentController();
