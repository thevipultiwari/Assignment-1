import express from 'express';
import courseRoutes from './routes/courseRoutes.js';
import { requestLogger } from './middleware/logger.js';

const app = express();

// Global Middleware
app.use(express.json());
app.use(requestLogger);

// Use Routes
app.use('/', courseRoutes);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
