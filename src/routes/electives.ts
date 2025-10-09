import { Router, Request, Response } from 'express';
import ElectiveController from '../controllers/ElectiveController'
import { authMiddleware } from "../middleware/auth";

const router = Router();

router.get('/', authMiddleware, ElectiveController.getAllElectives);
router.get('/:id', authMiddleware, ElectiveController.getElectiveById);

export default router;
