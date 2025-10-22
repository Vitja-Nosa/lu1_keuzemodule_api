"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ElectiveService_1 = require("../services/ElectiveService");
const asyncHandler_1 = require("../utils/asyncHandler");
const StudentService_1 = require("../services/StudentService");
const AuthService_1 = require("../services/AuthService");
const { body, validationResult } = require('express-validator');
class ElectiveController {
    constructor() {
        this.getAllElectives = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
            const page = req.query.page ? parseInt(req.query.page) : null;
            const limit = req.query.limit ? parseInt(req.query.limit) : null;
            if (page && limit) {
                const filters = this.getFilters(req);
                const electives = await ElectiveService_1.ElectiveService.paginate(page, limit, filters);
                res.status(200).json({
                    success: true,
                    data: electives,
                });
            }
            else {
                const electives = await ElectiveService_1.ElectiveService.getAllElectives();
                res.status(200).json({
                    success: true,
                    data: electives,
                    count: electives.length
                });
            }
        });
        this.getFilters = (req) => {
            const filters = {};
            if (req.query.location && typeof req.query.location === 'string' && req.query.location.trim()) {
                filters.location = decodeURIComponent(req.query.location.trim());
            }
            if (req.query.level && typeof req.query.level === 'string' && req.query.level.trim()) {
                filters.level = req.query.level.trim();
            }
            if (req.query.studycredit && !isNaN(parseInt(req.query.studycredit))) {
                filters.studycredit = parseInt(req.query.studycredit);
            }
            return filters;
        };
        this.getElectiveById = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
            const { id } = req.params;
            const elective = await ElectiveService_1.ElectiveService.getElectiveById(id);
            if (!elective) {
                res.status(404).json({
                    success: false,
                    message: 'Elective not found'
                });
                return;
            }
            const token = req.headers.authorization?.split(" ")[1];
            const studentId = await AuthService_1.AuthService.isLoggedIn(token);
            if (studentId) {
                const isEnrolled = await StudentService_1.StudentService.IsStudentEnrolled(studentId, id);
                res.status(200).json({
                    success: true,
                    data: elective,
                    enrolled: isEnrolled
                });
            }
            else {
                res.status(200).json({
                    success: true,
                    data: elective,
                });
            }
        });
    }
}
exports.default = new ElectiveController();
