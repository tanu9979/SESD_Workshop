import express from 'express';
import studentRoutes from './routes/students';
import authRoutes from './routes/auth';

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Student Management API' });
});

app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);

export default app;