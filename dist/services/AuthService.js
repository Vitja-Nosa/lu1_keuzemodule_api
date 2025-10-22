"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const student_1 = __importDefault(require("../models/student"));
class AuthService {
    static async login(email, password) {
        const student = await student_1.default.findOne({ email });
        if (!student)
            throw new Error("Invalid credentials");
        const match = await bcrypt_1.default.compare(password, student.password);
        if (!match)
            throw new Error("Invalid credentials");
        return jsonwebtoken_1.default.sign({
            id: student._id
        }, process.env.JWT_SECRET, { expiresIn: "1h" });
    }
    static async isLoggedIn(token) {
        if (!token)
            return false;
        try {
            const decoded = jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET);
            const student = await student_1.default.findById(decoded.id);
            if (!student)
                return false;
            return student.id;
        }
        catch {
            return false;
        }
    }
}
exports.AuthService = AuthService;
