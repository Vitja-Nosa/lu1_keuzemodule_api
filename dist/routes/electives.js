"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ElectiveController_1 = __importDefault(require("../controllers/ElectiveController"));
const router = (0, express_1.Router)();
router.get('/', ElectiveController_1.default.getAllElectives);
router.get('/:id', ElectiveController_1.default.getElectiveById);
exports.default = router;
