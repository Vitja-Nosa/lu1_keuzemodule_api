import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/AuthService';
import { asyncHandler } from "../utils/asyncHandler";

class AuthController {
    public login = asyncHandler(async (req: Request, res: Response) => {
        console.log(req.body);
        const { email, password } = req.body;
        const token = await AuthService.login(email, password);
        res.status(200).json({ token });
    })
}

export default new AuthController();