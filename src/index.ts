import express, { Application } from 'express';
import helloRouter from './routes/hello';
import todosRouter from './routes/todos';

const app: Application = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/hello', helloRouter);
app.use('/todos', todosRouter);

// Start server only if not in test environment
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`🚀 DevFlow server running on http://localhost:${PORT}`);
  });
}

export default app;
