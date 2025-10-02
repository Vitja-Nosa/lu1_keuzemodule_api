import { Request, Response, NextFunction } from 'express';
import { Task } from '../interfaces/task';

const { body, validationResult } = require('express-validator');

let tasks: Task[] = [];

class TaskController {
    public validationRules = [
        body('title').notEmpty().withMessage('Title is required'),
        body('description').notEmpty().withMessage('Description is required'),
        body('completed').isBoolean().withMessage('Completed must be a boolean'),
        (req: Request, res: Response, next: NextFunction) => {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ errors: errors.array() });
            }
            next();
        }
    ];

    public post(req: Request, res: Response) {

        const task: Task = {
            id: tasks.length + 1,
            title: req.body.title,
            description: req.body.description,
            completed: false,
        };

        tasks.push(task);
        res.status(201).json(task);
    }

    public sayHello(req: Request, res: Response) {
        res.send("hello");
    }
}

export default TaskController;