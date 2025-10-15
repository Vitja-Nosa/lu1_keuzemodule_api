import Student from '../models/student';
import Elective from '../models/elective';
import IStudent from '../interfaces/IStudent';
import IEnrolledElective from '../interfaces/IEnrolledElective';
import IElective from '../interfaces/IElective';

export class StudentService {
    static async getStudentById(id: string): Promise<IStudent | null> {
        const student = await Student.findById(id);
        return student
    }

    static async enrollStudent(studentId: string, elective: IElective): Promise<void> {
        const student = await Student.findById(studentId);

        if (!student) {
            throw new Error("Student was not found");
        }

        const isAlreadyEnrolled = student.enrolled_electives.some(
            enrolled => enrolled.elective_id == elective._id
        );

        if (isAlreadyEnrolled) {
            throw new Error("You are already enrolled in this elective")
        }

        if (student.enrolled_electives.length >= 3) {
            throw new Error("A student cannot be enrolled in more than 3 electives.")
        }

        student.enrolled_electives.push({ elective_id: elective._id, priority: student.enrolled_electives.length + 1 })
        student.save();
    }

    static async changePriorities(studentId: string, newPriorities: IEnrolledElective[]) {
        const student = await Student.findById(studentId);

        if (!student) {
            throw new Error("Student was not found");
        }

        newPriorities.forEach((elective) => {
            let enrolledElective = student.enrolled_electives.find(
                e => e.elective_id == elective.elective_id
            )

            if (enrolledElective) {
                enrolledElective.priority = elective.priority
            }
            else {
                throw new Error("Student has not enrolled in one or more of the given electives");
            }

        })

        const priorities = newPriorities.map(p => p.priority);

        const uniquePriorities = new Set(priorities);
        if (uniquePriorities.size !== priorities.length) {
            throw new Error("Invalid body format")
        }

        const expectedPriorities = Array.from({ length: newPriorities.length }, (_, i) => i + 1);
        const missing = expectedPriorities.filter(p => !priorities.includes(p));

        if (missing.length > 0) {
            throw new Error("Invalid body format")
        }

        student.save();
    }

    static async IsStudentEnrolled(studentId: string, electiveId: string) {
        const student = await Student.findById(studentId);

        if (student) {
            const isAlreadyEnrolled = student.enrolled_electives.some(
                enrolled => enrolled.elective_id.toString() == electiveId
            );
            return isAlreadyEnrolled
        }

        return null;
    }

}