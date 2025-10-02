import mongoose, { Schema, Document } from 'mongoose';
import IElective from '../interfaces/IElective'

const ElectiveSchema: Schema = new Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true,
        maxlength: [100, 'Name cannot exceed 100 characters']
    },
    shortdescription: {
        type: String,
        required: false,
        trim: true,
    },
    description: {
        type: String,
        required: [true, 'Description is required'],
        maxlength: [500, 'Description cannot exceed 500 characters']
    },
    location: {
        type: String,
        required: [true, 'location is required'],
    },
    level: {
        type: String,
        required: [true, 'Level is required'],
    },
    learningoutcomes: {
        type: String,
        required: false,
        trim: true
    },
}, {
    timestamps: true
});

const Elective = mongoose.model<IElective>('Elective', ElectiveSchema);

export default Elective;