"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ElectiveService = void 0;
const elective_1 = __importDefault(require("../models/elective"));
class ElectiveService {
    static async getAllElectives(ids) {
        if (ids && ids.length > 0) {
            return await elective_1.default.find({ _id: { $in: ids } }).lean();
        }
        else {
            return [];
        }
    }
    static async paginate(page, limit, filters = {}) {
        const skip = (page - 1) * limit;
        const electives = await elective_1.default.find(filters).skip(skip).limit(limit);
        const totalDocuments = await elective_1.default.find(filters).countDocuments();
        const totalPages = Math.ceil(totalDocuments / limit);
        return { electives, totalDocuments, totalPages };
    }
    static async getElectiveById(id) {
        return await elective_1.default.findById(id);
    }
}
exports.ElectiveService = ElectiveService;
