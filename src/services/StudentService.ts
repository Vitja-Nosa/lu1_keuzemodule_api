import Student from '../models/student';
import IStudent from '../interfaces/IStudent';

export class StudentService {
    static async getStudentById(id: string): Promise<IStudent | null> {
        const student = await Student.findById({ id: id });
        return student
    }

    static async enrollStudent() { }

    static async changeEleticvePriority() {

    }

}