import { Router, Request, Response } from 'express';
import ElectiveController from '../controllers/ElectiveController'

const router = Router();

router.get('/', ElectiveController.getAllElectives);
router.get('/:id', ElectiveController.getElectiveById);

export default router;
