import Student from '../models/student';
import IStudent from '../interfaces/IStudent';
import IEnrolledElective from '../interfaces/IEnrolledElective';

export class StudentService {
    static async getStudentById(id: string): Promise<IStudent | null> {
        const student = await Student.findById(id);
        return student
    }

    static async enrollStudent(studentId: string, enrolledElective: IEnrolledElective): Promise<IStudent | null> {
        const updatedStudent = await Student.findByIdAndUpdate(
            studentId,
            {
                $push: {
                    enrolled_electives: enrolledElective
                }
            },
            { new: true }
        );

        return updatedStudent;
    }

    static async changeEleticvePriority() {

    }

}