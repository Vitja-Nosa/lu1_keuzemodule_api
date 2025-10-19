import { Request, Response, NextFunction } from 'express';
import { ElectiveService } from '../services/ElectiveService';
import { asyncHandler } from "../utils/asyncHandler";
import { StudentService } from "../services/StudentService";
import ElectiveFilter from "../interfaces/IElectiveFilter"
import { AuthService } from "../services/AuthService";

const { body, validationResult } = require('express-validator');

class ElectiveController {
    public getAllElectives = asyncHandler(async (req: Request, res: Response) => {
        const page = req.query.page ? parseInt(req.query.page as string) : null;
        const limit = req.query.limit ? parseInt(req.query.limit as string) : null;
        if (page && limit) {
            const filters = this.getFilters(req);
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

    private getFilters = (req: Request): ElectiveFilter => {
        const filters: ElectiveFilter = {};

        if (req.query.location && typeof req.query.location === 'string' && req.query.location.trim()) {
            filters.location = decodeURIComponent(req.query.location.trim());
        }

        if (req.query.level && typeof req.query.level === 'string' && req.query.level.trim()) {
            filters.level = req.query.level.trim();
        }

        if (req.query.studycredit && !isNaN(parseInt(req.query.studycredit as string))) {
            filters.studycredit = parseInt(req.query.studycredit as string);
        }

        return filters;
    }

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

        const token = (req.headers.authorization as string)?.split(" ")[1];
        const studentId = await AuthService.isLoggedIn(token);
        if (studentId) {
            const isEnrolled = await StudentService.IsStudentEnrolled(studentId, id);
            res.status(200).json({
                success: true,
                data: elective,
                enrolled: isEnrolled
            });
        } else {
            res.status(200).json({
                success: true,
                data: elective,
            });
        }
    })
}

export default new ElectiveController();