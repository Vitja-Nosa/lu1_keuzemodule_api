import express, { Request, Response } from 'express';
import taskRoutes from './routes/tasks';
import electiveRoutes from './routes/electives';
import { connectDB } from './database/database';

const app = express();
const port = process.env.PORT || 3000;

// making a connection to the database
connectDB();

app.use(express.json());
app.use('/tasks', taskRoutes);
app.use('/electives', electiveRoutes);

app.get('/', (req: Request, res: Response) => {
    res.send('Hello, TypeScript Express!');
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
