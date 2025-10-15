import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import Student from "../models/student";

export class AuthService {
    static async login(email: string, password: string) {
        const student = await Student.findOne({ email });
        if (!student) throw new Error("Invalid credentials");

        const match = await bcrypt.compare(password, student.password);
        if (!match) throw new Error("Invalid credentials");

        return jwt.sign({
            id: student._id

        }, process.env.JWT_SECRET!, { expiresIn: "1h" });
    }

    static async isLoggedIn(token?: string) {
        if (!token) return false;

        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { id: string };
            const student = await Student.findById(decoded.id);
            if (!student) return false;

            return student.id;
        } catch {
            return false;
        }
    }
}