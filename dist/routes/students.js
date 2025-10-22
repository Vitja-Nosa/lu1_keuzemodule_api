"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const StudentController_1 = __importDefault(require("../controllers/StudentController"));
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
router.post('/enroll', auth_1.authMiddleware, StudentController_1.default.enrollStudentValidationRules, StudentController_1.default.validateRequest, StudentController_1.default.enrollStudent);
router.post('/changePriorities', auth_1.authMiddleware, StudentController_1.default.changePriorities);
router.get("/myElectives", auth_1.authMiddleware, StudentController_1.default.getMyElectives);
exports.default = router;
