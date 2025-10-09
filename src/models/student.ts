import mongoose, { Schema, Document } from 'mongoose';
import IStudent from '../interfaces/IStudent'

const StudentSchema: Schema = new Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true,
        maxlength: [100, 'Name cannot exceed 100 characters']
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        trim: true,
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
    },
    student_number: {
        type: String,
        required: [true, 'Student number is required'],
        trim: true
    },
    enrolled_electives: {
        type: [{
            elective_id: {
                type: String,
                required: true,
            },
            priority: {
                type: Number,
                enum: [1, 2, 3],
                required: true,
            }
        }],
        default: [],
        validate: {
            validator: function (arr: any[]) {
                return arr.length <= 3;
            },
            message: 'A student cannot be enrolled in more than 3 electives.'
        }
    }
}, {
    timestamps: true
});

const Student = mongoose.model<IStudent>('Student', StudentSchema);

export default Student;