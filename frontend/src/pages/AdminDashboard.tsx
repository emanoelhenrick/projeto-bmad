import React from 'react';
import { useAuth } from '../hooks/useAuth';

export const AdminDashboard: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-900">Agenda Clean - Administração</h1>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-gray-700">
                Bem-vindo, <strong>{user?.name}</strong>
              </span>
              <button
                onClick={logout}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
              >
                Sair
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Dashboard Administrativo</h2>
          <p className="text-gray-600">
            Aqui você pode visualizar e gerenciar todos os agendamentos do sistema.
          </p>
          <p className="text-gray-500 text-sm mt-4">
            Email: {user?.email}
          </p>
          <p className="text-gray-500 text-sm">
            Função: {user?.role === 'admin' ? 'Administrador' : 'Cliente'}
          </p>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
