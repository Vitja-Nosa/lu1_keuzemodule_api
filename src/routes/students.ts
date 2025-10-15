import { Router, Request, Response } from 'express';
import StudentController from '../controllers/StudentController'
import { authMiddleware } from "../middleware/auth";

const router = Router();

router.post('/enroll',
    authMiddleware,
    StudentController.enrollStudentValidationRules,
    StudentController.validateRequest,
    StudentController.enrollStudent
);

router.post('/changePriorities',
    authMiddleware,
    StudentController.changePriorities
)

export default router;
