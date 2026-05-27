import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export const AuthSuccess: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user, isLoading } = useAuth();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handleAuthCallback = async () => {
      const token = searchParams.get('token');
      const errorParam = searchParams.get('error');

      if (errorParam) {
        setError('Autenticação com Google falhou. Tente novamente.');
        setTimeout(() => navigate('/login'), 2000);
        return;
      }

      if (!token) {
        setError('Token não recebido. Tente novamente.');
        setTimeout(() => navigate('/login'), 2000);
        return;
      }

      try {
        // Store token in localStorage
        localStorage.setItem('agenda-clean-auth-token', token);

        // Decode JWT to get user role (simple base64 decode)
        const parts = token.split('.');
        if (parts.length !== 3) {
          throw new Error('Token inválido');
        }

        const decoded = JSON.parse(atob(parts[1]));
        const userRole = decoded.role || 'client';

        // Redirect based on role
        if (userRole === 'admin') {
          navigate('/admin');
        } else {
          navigate('/client');
        }
      } catch (err: any) {
        console.error('Auth callback error:', err);
        setError('Erro ao processar autenticação. Tente novamente.');
        setTimeout(() => navigate('/login'), 2000);
      }
    };

    handleAuthCallback();
  }, [searchParams, navigate]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="w-full max-w-md px-6 py-12 bg-white rounded-lg shadow-lg text-center">
        {error ? (
          <>
            <div className="mb-4">
              <svg
                className="mx-auto h-12 w-12 text-red-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <p className="text-red-600 font-semibold">{error}</p>
            <p className="text-gray-600 text-sm mt-2">Redirecionando para login...</p>
          </>
        ) : (
          <>
            <div className="mb-4">
              <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-blue-600 border-r-transparent"></div>
            </div>
            <p className="text-gray-700 font-semibold">Processando autenticação...</p>
            <p className="text-gray-600 text-sm mt-2">Não saia desta página.</p>
          </>
        )}
      </div>
    </div>
  );
};

export default AuthSuccess;
