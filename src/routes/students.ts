import { Router, Request, Response } from 'express';
import StudentController from '../controllers/StudentController'
import { authMiddleware } from "../middleware/auth";

const router = Router();

router.post('/enroll', authMiddleware, StudentController.enrollStudent);

export default router;
