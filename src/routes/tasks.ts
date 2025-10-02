import { Router, Request, Response } from 'express';
import TaskController from '../controllers/TaskController'

const router = Router();

const taskController: TaskController = new TaskController();

router.post('/', taskController.validationRules, taskController.post);

export default router;
