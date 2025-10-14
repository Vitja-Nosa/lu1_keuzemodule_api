import mongoose from 'mongoose';

export default interface IElective {
    _id: mongoose.Schema.Types.ObjectId;
    name: string;
    shortdescription: string;
    description: string;
    content: string;
    studycredit: number;
    location: number;
    level: string;
    learningoutcomes: string;
}