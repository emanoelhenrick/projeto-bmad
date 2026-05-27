import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
    name: string;
    role: string;
    iat: number;
    exp: number;
  };
}

/**
 * Middleware to verify JWT token from Authorization header or body
 * Attaches user data to req.user if valid
 */
export function verifyJWT(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  try {
    // Get token from Authorization header (Bearer <token>) or body
    let token = '';

    if (req.headers.authorization) {
      const parts = req.headers.authorization.split(' ');
      if (parts.length === 2 && parts[0] === 'Bearer') {
        token = parts[1];
      }
    } else if ((req.body as any).token) {
      token = (req.body as any).token;
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        data: null,
        error: {
          code: 'NO_TOKEN',
          message: 'Token não fornecido',
        },
        timestamp: new Date().toISOString(),
      });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || '');
    req.user = decoded as any;
    next();
  } catch (error: any) {
    return res.status(401).json({
      success: false,
      data: null,
      error: {
        code: 'INVALID_TOKEN',
        message: error.message || 'Token inválido',
      },
      timestamp: new Date().toISOString(),
    });
  }
}

/**
 * Generate JWT token for authenticated user
 */
export function generateJWT(user: { id: string; email: string; name: string; role: string }) {
  const expiresIn = '24h';
  const token = jwt.sign(
    {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    },
    process.env.JWT_SECRET || '',
    { expiresIn }
  );

  // Calculate expiration timestamp
  const decoded = jwt.decode(token) as any;
  const expiresAt = decoded?.exp ? new Date(decoded.exp * 1000) : null;

  return {
    token,
    expiresIn: 86400, // 24 hours in seconds
    expiresAt,
  };
}
