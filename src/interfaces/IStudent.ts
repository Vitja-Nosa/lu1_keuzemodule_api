import { IEnrolledElective } from '../interfaces/IEnrolledElective';

export default interface IStudent {
    name: string;
    email: string;
    password: string;
    student_number: string;
    enrolled_electives: IEnrolledElective[];
}