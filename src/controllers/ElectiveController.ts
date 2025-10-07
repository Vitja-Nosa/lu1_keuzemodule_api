import { Request, Response, NextFunction } from 'express';
import { ElectiveService } from '../services/ElectiveService';
import { asyncHandler } from "../utils/asyncHandler";
import { IAuthRequest } from "../interfaces/IAuthRequest"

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
        const page = req.query.page ? parseInt(req.query.page as string) : null;
        const limit = req.query.page ? parseInt(req.query.limit as string) : null;
        if (page && limit) {
            const filters = {
                location: req.query.category as string,
                level: req.query.level as string,
                // studycredit: IntParse(req.query.studycredit as string)
            };

            const electives = await ElectiveService.paginate(page, limit, filters);
            res.status(200).json({
                success: true,
                data: electives,
            });
        } else {
            const electives = await ElectiveService.getAllElectives();
            res.status(200).json({
                success: true,
                data: electives,
                count: electives.length
            });
        }

    })

    public getElectiveById = asyncHandler(async (req: Request, res: Response) => {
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
    })
}

export default new ElectiveController();