import mongoose from 'mongoose';

export interface IEnrolledElective {
    elective: mongoose.Schema.Types.ObjectId;
    priority: 1 | 2 | 3;
}