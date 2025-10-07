import { Router, Request, Response } from 'express';
import ElectiveController from '../controllers/ElectiveController'
import { authMiddleware } from "../middleware/auth";
import { IAuthRequest } from "../interfaces/IAuthRequest"

const router = Router();

router.get('/', authMiddleware, ElectiveController.getAllElectives);
router.get('/:id', authMiddleware, ElectiveController.getElectiveById);

export default router;
