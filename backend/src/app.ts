import express, { Express } from 'express';
import cors from 'cors';
import passport from 'passport';
import dotenv from 'dotenv';
import { initializePassport } from './config/passport';
import authRoutes from './routes/auth';

dotenv.config({ path: '.env.local' });

const app: Express = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS configuration
app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true,
  })
);

// Initialize Passport.js
initializePassport();
app.use(passport.initialize());

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    data: {
      status: 'healthy',
      timestamp: new Date().toISOString(),
    },
    timestamp: new Date().toISOString(),
  });
});

// Auth routes
app.use('/api/auth', authRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    data: null,
    error: {
      code: 'NOT_FOUND',
      message: 'Rota não encontrada',
    },
    timestamp: new Date().toISOString(),
  });
});

// Error handler
app.use((err: any, req: any, res: any, next: any) => {
  console.error('Server error:', err);
  res.status(500).json({
    success: false,
    data: null,
    error: {
      code: 'SERVER_ERROR',
      message: 'Erro interno do servidor',
    },
    timestamp: new Date().toISOString(),
  });
});

export default app;
