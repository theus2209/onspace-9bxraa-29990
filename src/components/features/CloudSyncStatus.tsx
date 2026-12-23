import { Cloud, CloudOff, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import { useFinance } from '@/components/features/FinanceProvider';
import { cloudErrorMessage } from '@/lib/cloudErrors';

export default function CloudSyncStatus() {
  const { hydrated, saving, saveFailed, syncError, syncErrorMessage, refreshing, lastSynced, refresh } = useFinance();
  const failed = syncError || saveFailed;
  const text = saving ? 'Salvando na nuvem…' : syncError ? `${syncErrorMessage || 'Não foi possível atualizar os lançamentos.'} ${lastSynced ? 'Os dados exibidos podem estar desatualizados.' : 'Seus lançamentos ainda não foram carregados.'}` : !hydrated ? 'Carregando seus lançamentos…' : saveFailed ? 'A última alteração não foi salva. Atualize e tente a ação novamente.' : refreshing ? 'Atualizando os lançamentos…' : 'Dados salvos na nuvem';
  return <section className={`mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-2 ${failed ? 'border-destructive/40 bg-destructive/10' : 'border-border bg-card'}`} aria-label="Sincronização">
    <div className="flex min-w-0 items-center gap-3" role={failed ? 'alert' : 'status'}>{failed ? <CloudOff size={20} className="shrink-0 text-destructive" /> : <Cloud size={20} className="shrink-0 text-primary" />}<div><p className="text-base font-medium">{text}</p><p className="text-sm text-muted-foreground">{lastSynced ? `Última leitura às ${new Date(lastSynced).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}. ` : ''}Atualização automática a cada 10 segundos com a página ativa.</p></div></div>
    <button type="button" className="secondary-button" disabled={saving || refreshing} onClick={() => { void refresh().then(result => { if (result.error) toast.error(cloudErrorMessage(result.error)); else toast.success('Lançamentos atualizados.'); }); }}><RefreshCw size={17} />Atualizar</button>
  </section>;
}
