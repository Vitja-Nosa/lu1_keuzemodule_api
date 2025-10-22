"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const AuthService_1 = require("../services/AuthService");
const asyncHandler_1 = require("../utils/asyncHandler");
class AuthController {
    constructor() {
        this.login = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
            const { email, password } = req.body;
            const token = await AuthService_1.AuthService.login(email, password);
            res.status(200).json({ token });
        });
    }
}
exports.default = new AuthController();
