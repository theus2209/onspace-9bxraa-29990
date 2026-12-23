import { useCallback, useState } from 'react';
import { toast } from 'sonner';
import { useFinance } from '@/components/features/FinanceProvider';
import { downloadBackup, readBackup } from '@/lib/backup';
import { loadFinance } from '@/lib/storage';
import type { FinanceData } from '@/types/finance';

export function useFinanceBackup() {
  const { data, restore, storageReady, categoriesReady, categorySaving } = useFinance();
  const [pending, setPending] = useState<FinanceData | null>(null);
  const [importing, setImporting] = useState(false);
  const exportBackup = useCallback(() => { if (!storageReady) return; if (!categoriesReady || categorySaving) { toast.info('Aguarde a atualização das categorias para exportar um backup completo.'); return; } downloadBackup(data); toast.success('Backup JSON preparado para download.'); }, [data, storageReady, categoriesReady, categorySaving]);
  const importBackup = useCallback((file: File) => {
    if (!storageReady) return;
    setImporting(true);
    console.log('Lendo backup local', { bytes: file.size });
    readBackup(file).then(setPending).catch(error => { console.error('Backup inválido', error); toast.error(error instanceof SyntaxError ? 'O arquivo não é um JSON válido.' : error instanceof Error ? error.message : 'Não foi possível ler o arquivo.'); }).finally(() => setImporting(false));
  }, [storageReady]);
  const importLocal = useCallback(() => {
    if (!storageReady) return;
    setImporting(true);
    loadFinance().then(local => {
      if (local.isDemo || !local.transactions.length) { toast.info('Nenhum lançamento pessoal encontrado neste navegador.'); return; }
      setPending(local);
    }).catch(error => { console.error('Falha na leitura local', error); toast.error('Não foi possível ler os dados locais. Eles foram preservados; tente importar um backup JSON.'); }).finally(() => setImporting(false));
  }, [storageReady]);
  const confirmRestore = useCallback(async () => {
    if (!pending || !storageReady) return;
    setImporting(true);
    const success = await restore(pending);
    if (success) setPending(null);
    setImporting(false);
  }, [pending, restore, storageReady]);
  return { pending, setPending, importing, exportBackup, importBackup, importLocal, confirmRestore };
}
