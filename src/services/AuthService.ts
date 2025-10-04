import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import Student from "../models/student";

export class AuthService {
    static async login(email: string, password: string) {
        const student = await Student.findOne({ email });
        console.log(student);
        if (!student) throw new Error("Invalid credentials");

        const match = await bcrypt.compare(password, student.password);
        if (!match) throw new Error("Invalid credentials");

        return jwt.sign({
            id: student._id

        }, process.env.JWT_SECRET!, { expiresIn: "1h" });
    }
}