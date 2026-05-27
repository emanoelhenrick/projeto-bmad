import { Router, Request, Response } from 'express';
import passport from 'passport';
import { handleGoogleCallback, verifyToken, handleOAuthFailure } from '../controllers/authController';
import { verifyJWT } from '../middleware/auth';

const router = Router();

/**
 * GET /api/auth/google
 * Initiates Google OAuth flow
 */
router.get(
  '/google',
  passport.authenticate('google', {
    scope: ['profile', 'email'],
    session: false,
  })
);

/**
 * GET /api/auth/google/callback
 * Google OAuth callback URL
 * Generates JWT and redirects to frontend
 */
router.get(
  '/google/callback',
  passport.authenticate('google', {
    session: false,
    failureRedirect: '/api/auth/failure',
  }),
  handleGoogleCallback
);

/**
 * GET /api/auth/failure
 * Handle OAuth failure
 */
router.get('/failure', handleOAuthFailure);

/**
 * POST /api/auth/verify
 * Verify JWT token and return user data
 * Requires: JWT token in Authorization header or body
 */
router.post('/verify', verifyJWT, verifyToken);

export default router;
