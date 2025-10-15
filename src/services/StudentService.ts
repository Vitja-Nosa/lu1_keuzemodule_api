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
            // const elective = await Elective.findById(elective)
            console.log(elective.elective_id);
            student.enrolled_electives.find(
                e => e.elective_id == elective.elective_id
            )

        })
    }

}