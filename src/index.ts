import express, { Request, Response } from 'express';
import electiveRoutes from './routes/electives';
import studentRoutes from './routes/students';
import { connectDB } from './database/database';
import { errorHandler } from "./middleware/errorHandler";
import { authMiddleware } from "./middleware/auth";
import AuthController from './controllers/AuthController'

const app = express();
const port = process.env.PORT || 3000;

connectDB();

app.use(express.json());
app.use('/electives', electiveRoutes);
app.use('/students', studentRoutes);

app.use(errorHandler);

app.get('/login', AuthController.login);

app.get('/', (req: Request, res: Response) => {
    res.send('Hello, TypeScript Express!');
});


app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
