import mongoose from 'mongoose';

export default interface IEnrolledElective {
    elective_id: mongoose.Schema.Types.ObjectId;
    priority: number;
}