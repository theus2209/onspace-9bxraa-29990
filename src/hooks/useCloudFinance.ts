import { useCallback, useRef, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { fetchTransactions } from '@/lib/cloudFinance';

export function useCloudFinance(userId: string) {
  const queryClient = useQueryClient();
  const queryKey = ['finance-transactions', userId];
  const locked = useRef(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const mutation = useMutation({
    mutationFn: async (action: () => Promise<void>) => { await action(); },
    onSuccess: async () => { await queryClient.invalidateQueries({ queryKey }); },
    onError: (error: Error) => {
      console.error('Falha na operação de nuvem', error.message);
      setSaveFailed(true);
      toast.error(/outro dispositivo|mudou|mudaram/i.test(error.message) ? error.message : 'A alteração não foi salva. Verifique sua conexão e tente novamente.');
      void queryClient.invalidateQueries({ queryKey });
    },
  });
  const query = useQuery({ queryKey, queryFn: () => fetchTransactions(userId), enabled: !!userId, staleTime: 5000, refetchInterval: mutation.isPending ? false : 10000, refetchIntervalInBackground: false, refetchOnWindowFocus: true, retry: 1 });
  const run = useCallback(async (action: () => Promise<void>) => {
    if (locked.current || !userId) return false;
    locked.current = true; setSaveFailed(false);
    return mutation.mutateAsync(action).then(() => true).catch(() => false).finally(() => { locked.current = false; });
  }, [mutation.mutateAsync, userId]);
  return { transactions: query.data || [], hydrated: !query.isPending, storageReady: !!userId && !!query.data && !query.isError && !mutation.isPending, saving: mutation.isPending, saveFailed, syncError: query.isError, refreshing: query.isFetching, lastSynced: query.dataUpdatedAt, refresh: query.refetch, run };
}
