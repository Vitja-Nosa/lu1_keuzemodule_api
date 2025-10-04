export default interface IStudent {
    name: string;
    email: string;
    password: string;
    student_number: string;
    enrolled_electives: {
        id: string,
        priority: 1 | 2 | 3
    }[]
}