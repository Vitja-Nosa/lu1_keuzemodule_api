import express, { Request, Response } from 'express';
import taskRoutes from './routes/tasks';
import electiveRoutes from './routes/electives';
import { connectDB } from './database/database';
import { errorHandler } from "./middleware/errorHandler";

const app = express();
const port = process.env.PORT || 3000;

connectDB();

app.use(express.json());
app.use('/tasks', taskRoutes);
app.use('/electives', electiveRoutes);

app.use(errorHandler);

app.get('/', (req: Request, res: Response) => {
    res.send('Hello, TypeScript Express!');
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
