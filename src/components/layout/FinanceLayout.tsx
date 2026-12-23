import { Outlet } from 'react-router-dom';
import { useAuth } from '@/components/features/AuthProvider';
import FinanceProvider from '@/components/features/FinanceProvider';
import FinanceDialogs from '@/components/features/FinanceDialogs';
import CloudSyncStatus from '@/components/features/CloudSyncStatus';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';

export default function FinanceLayout() {
  const { user } = useAuth();
  return <FinanceProvider key={user?.id}>
    <a href="#main-content" className="skip-link">Ir para o conteúdo</a>
    <Sidebar />
    <div className="min-h-screen min-w-0 lg:pl-[218px]">
      <Header />
      <main id="main-content" className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 lg:py-7" tabIndex={-1}>
        <CloudSyncStatus /><Outlet />
      </main>
    </div>
    <FinanceDialogs />
  </FinanceProvider>;
}
