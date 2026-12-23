import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '@/components/features/AuthProvider';

export default function RequireAuth() {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (loading) return <main className="flex min-h-screen items-center justify-center p-6" role="status">Verificando sua conta…</main>;
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />;
  return <Outlet />;
}
