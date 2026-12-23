import { useState } from 'react';
import { Cloud, LogOut } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { useAuth } from '@/components/features/AuthProvider';
import { authError } from '@/lib/auth';

export default function AccountPanel() {
  const { user, signOut } = useAuth();
  const [busy, setBusy] = useState(false);
  const logout = () => {
    setBusy(true);
    void signOut().then(() => toast.success('Sessão encerrada. Seus dados permanecem na nuvem.')).catch(error => { toast.error(authError(error)); setBusy(false); });
  };
  return <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-border p-3 lg:flex-col lg:items-stretch">
    <div className="min-w-0"><p className="truncate text-sm font-semibold" title={user?.email}>{user?.email}</p><Link to="/sobre" className="flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><Cloud size={16} />Dados na nuvem</Link></div>
    <button type="button" className="secondary-button" disabled={busy} onClick={logout}><LogOut size={17} />{busy ? 'Saindo…' : 'Sair da conta'}</button>
  </div>;
}
