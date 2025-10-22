"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ElectiveService_1 = require("../services/ElectiveService");
const asyncHandler_1 = require("../utils/asyncHandler");
const StudentService_1 = require("../services/StudentService");
const { body, validationResult } = require('express-validator');
class StudentController {
    constructor() {
        this.enrollStudentValidationRules = [
            body('elective_id')
                .notEmpty()
                .withMessage('Elective ID is required'),
        ];
        this.validateRequest = (req, res, next) => {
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
        this.enrollStudent = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
            const studentId = req.student.id;
            const { elective_id } = req.body;
            const elective = await ElectiveService_1.ElectiveService.getElectiveById(elective_id);
            if (!elective) {
                res.status(404).json({
                    success: false,
                    message: "Elective not found",
                });
                return;
            }
            const updatedStudent = await StudentService_1.StudentService.enrollStudent(studentId, elective);
            res.status(200).json({
                success: true,
                message: "You successfully enrolled in the elective",
                data: updatedStudent
            });
        });
        this.changePriorities = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
            const studentId = req.student.id;
            const { newPriorities } = req.body;
            if (!Array.isArray(newPriorities) ||
                !newPriorities.every((e) => e &&
                    typeof e.elective_id === "string" &&
                    typeof e.priority === "number")) {
                return res.status(400).json({ message: "Invalid body format" });
            }
            const updatedStudent = await StudentService_1.StudentService.changePriorities(studentId, newPriorities);
            res.status(200).json({
                success: true,
                message: "You successfully changed your choice order",
                data: updatedStudent
            });
        });
        this.getMyElectives = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
            const studentId = req.student.id;
            const student = await StudentService_1.StudentService.getStudentById(studentId);
            if (student) {
                const myElectivesIds = student.enrolled_electives.map(e => e.elective_id.toString());
                const myElectives = await ElectiveService_1.ElectiveService.getAllElectives(myElectivesIds);
                const merged = myElectives.map(elective => {
                    const match = student.enrolled_electives.find(en => en.elective_id.toString() === elective._id.toString());
                    return match ? { ...elective ?? elective, priority: match.priority } : elective;
                });
                res.status(200).json({
                    success: true,
                    data: merged
                });
            }
        });
    }
}
exports.default = new StudentController();
