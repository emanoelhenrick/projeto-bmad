import { Request, Response } from 'express';
import { generateJWT } from '../middleware/auth';

export interface OAuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    name: string;
    role: string;
  };
}

/**
 * Handle Google OAuth callback
 * Generates JWT token and redirects to frontend with token
 */
export async function handleGoogleCallback(req: OAuthRequest, res: Response) {
  try {
    if (!req.user) {
      return res.redirect(`${process.env.FRONTEND_URL}/auth-failed?error=no_user`);
    }

    // Generate JWT token
    const { token, expiresIn } = generateJWT(req.user);

    // Redirect to frontend with token in query parameter
    const successUrl = `${process.env.FRONTEND_URL}/auth-success?token=${token}`;
    return res.redirect(successUrl);
  } catch (error: any) {
    console.error('OAuth callback error:', error);
    return res.redirect(`${process.env.FRONTEND_URL}/auth-failed?error=server_error`);
  }
}

/**
 * Verify JWT token and return user data
 */
export async function verifyToken(req: Request, res: Response) {
  try {
    const user = (req as any).user;

    if (!user) {
      return res.status(401).json({
        success: false,
        data: null,
        error: {
          code: 'INVALID_TOKEN',
          message: 'Token inválido',
        },
        timestamp: new Date().toISOString(),
      });
    }

    return res.json({
      success: true,
      data: {
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        },
      },
      timestamp: new Date().toISOString(),
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      data: null,
      error: {
        code: 'SERVER_ERROR',
        message: 'Erro interno do servidor',
      },
      timestamp: new Date().toISOString(),
    });
  }
}

/**
 * Handle OAuth failure
 */
export async function handleOAuthFailure(req: Request, res: Response) {
  const error = req.query.error || 'unknown_error';
  const errorDescription = req.query.error_description || 'Autenticação falhou';

  console.error('OAuth error:', { error, errorDescription });

  return res.redirect(`${process.env.FRONTEND_URL}/auth-failed?error=${error}`);
}
