"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const electives_1 = __importDefault(require("./routes/electives"));
const students_1 = __importDefault(require("./routes/students"));
const database_1 = require("./database/database");
const errorHandler_1 = require("./middleware/errorHandler");
const AuthController_1 = __importDefault(require("./controllers/AuthController"));
const cors_1 = __importDefault(require("cors"));
const app = (0, express_1.default)();
const port = process.env.PORT || 3000;
(0, database_1.connectDB)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use('/electives', electives_1.default);
app.use('/students', students_1.default);
app.use(errorHandler_1.errorHandler);
app.post('/login', AuthController_1.default.login);
app.get('/', (req, res) => {
    res.send('Hello, TypeScript Express!');
});
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
