import { useEffect, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { getSupabaseClient } from '@/lib/api';
import { authError, authService, mapSupabaseUser } from '@/lib/auth';
import type { AuthUser } from '@/types/auth';

export function useAuthState() {
  const queryClient = useQueryClient();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let mounted = true;
    let authEventReceived = false;
    const supabase = getSupabaseClient();
    supabase.auth.getSession().then(({ data, error }) => {
      if (!mounted) return;
      if (error) toast.error(authError(error));
      if (!authEventReceived) setUser(data.session?.user ? mapSupabaseUser(data.session.user) : null);
      setLoading(false);
    }).catch(error => { if (mounted) { toast.error(authError(error)); setLoading(false); } });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (!mounted) return;
      authEventReceived = true;
      if (session?.user) setUser(mapSupabaseUser(session.user));
      if (event === 'SIGNED_OUT') {
        setUser(null);
        void queryClient.cancelQueries({ queryKey: ['finance-transactions'] }).then(() => queryClient.removeQueries({ queryKey: ['finance-transactions'] }));
      }
      setLoading(false);
    });
    return () => { mounted = false; subscription.unsubscribe(); };
  }, [queryClient]);
  return { user, loading, signIn: authService.signIn, sendOtp: authService.sendOtp, verifyRegistration: authService.verifyRegistration, signOut: authService.signOut };
}
