"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StudentService = void 0;
const student_1 = __importDefault(require("../models/student"));
class StudentService {
    static async getStudentById(id) {
        const student = await student_1.default.findById(id);
        return student;
    }
    static async enrollStudent(studentId, elective) {
        const student = await student_1.default.findById(studentId);
        if (!student) {
            throw new Error("Student was not found");
        }
        const isAlreadyEnrolled = student.enrolled_electives.some(enrolled => enrolled.elective_id == elective._id);
        if (isAlreadyEnrolled) {
            throw new Error("You are already enrolled in this elective");
        }
        if (student.enrolled_electives.length >= 3) {
            throw new Error("A student cannot be enrolled in more than 3 electives.");
        }
        student.enrolled_electives.push({ elective_id: elective._id, priority: student.enrolled_electives.length + 1 });
        student.save();
    }
    static async changePriorities(studentId, newPriorities) {
        const student = await student_1.default.findById(studentId);
        if (!student) {
            throw new Error("Student was not found");
        }
        newPriorities.forEach((elective) => {
            let enrolledElective = student.enrolled_electives.find(e => e.elective_id == elective.elective_id);
            if (enrolledElective) {
                enrolledElective.priority = elective.priority;
            }
            else {
                throw new Error("Student has not enrolled in one or more of the given electives");
            }
        });
        const priorities = newPriorities.map(p => p.priority);
        const uniquePriorities = new Set(priorities);
        if (uniquePriorities.size !== priorities.length) {
            throw new Error("Invalid body format");
        }
        const expectedPriorities = Array.from({ length: newPriorities.length }, (_, i) => i + 1);
        const missing = expectedPriorities.filter(p => !priorities.includes(p));
        if (missing.length > 0) {
            throw new Error("Invalid body format");
        }
        student.save();
    }
    static async IsStudentEnrolled(studentId, electiveId) {
        const student = await student_1.default.findById(studentId);
        if (student) {
            const isAlreadyEnrolled = student.enrolled_electives.some(enrolled => enrolled.elective_id.toString() == electiveId);
            return isAlreadyEnrolled;
        }
        return null;
    }
}
exports.StudentService = StudentService;
