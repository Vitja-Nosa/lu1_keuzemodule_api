import { Request, Response, NextFunction } from 'express';
import { ElectiveService } from '../services/ElectiveService';
import { asyncHandler } from "../utils/asyncHandler";

const { body, validationResult } = require('express-validator');

class ElectiveController {
    public validationRules = [
        body('name')
            .notEmpty()
            .withMessage('Name is required')
            .isLength({ max: 100 })
            .withMessage('Name cannot exceed 100 characters'),
        body('description')
            .notEmpty()
            .withMessage('Description is required')
            .isLength({ max: 500 })
            .withMessage('Description cannot exceed 500 characters'),
        body('location')
            .notEmpty()
            .withMessage('Location is required'),
        body('level')
            .notEmpty()
            .withMessage('Level is required')
    ];

    public validateRequest = (req: Request, res: Response, next: NextFunction): void => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: errors.array()
            });
            return;
        }
        next();
    };

    public getAllElectives = asyncHandler(async (req: Request, res: Response) => {
        const electives = await ElectiveService.getAllElectives();
        res.status(200).json({
            success: true,
            data: electives,
            count: electives.length
        });
    })

    public async getElectiveById(req: Request, res: Response): Promise<void> {
        try {
            const { id } = req.params;
            const elective = await ElectiveService.getElectiveById(id);

            if (!elective) {
                res.status(404).json({
                    success: false,
                    message: 'Elective not found'
                });
                return;
            }

            res.status(200).json({
                success: true,
                data: elective
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Failed to fetch elective',
                error: error instanceof Error ? error.message : 'Unknown error'
            });
        }
    }
}

export default new ElectiveController();