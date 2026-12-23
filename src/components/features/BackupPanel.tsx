import { Link } from 'react-router-dom';
import { Database, ChevronDown, Download, Upload, HardDrive } from 'lucide-react';
import { useFinance } from '@/components/features/FinanceProvider';
import { useFinanceBackup } from '@/hooks/useFinanceBackup';
import BackupRestoreDialog from '@/components/features/BackupRestoreDialog';

export default function BackupPanel() {
  const { data, storageReady } = useFinance();
  const { pending, setPending, importing, exportBackup, importBackup, importLocal, confirmRestore } = useFinanceBackup();
  const disabled = !storageReady || importing;
  return <>
    <details className="backup-panel mt-4 border-t border-border">
      <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-3 text-muted-foreground"><span className="flex items-center gap-2"><Database size={18} />Dados e backup</span><span className="flex items-center gap-3 text-sm"><span>{data.transactions.length} {data.transactions.length === 1 ? 'lançamento' : 'lançamentos'} na conta</span><ChevronDown size={16} className="backup-chevron" /></span></summary>
      <div className="panel space-y-4 p-4 sm:p-5"><p className="leading-relaxed text-muted-foreground">As alterações são salvas no OnSpace Cloud. Entre com a mesma conta em outro navegador ou dispositivo para consultar e editar seus lançamentos. Guarde também uma cópia JSON quando desejar.</p>
        <div className="flex flex-wrap gap-3"><button type="button" className="secondary-button" disabled={disabled} onClick={exportBackup}><Download size={17} />Exportar backup</button><label className={`secondary-button cursor-pointer ${disabled ? 'pointer-events-none opacity-40' : ''}`}><Upload size={17} />{importing ? 'Importando…' : 'Importar backup JSON'}<input type="file" accept=".json,application/json" className="sr-only" disabled={disabled} onChange={event => { const file = event.target.files?.[0]; if (file) importBackup(file); event.target.value = ''; }} /></label><button type="button" className="secondary-button" disabled={disabled} onClick={importLocal}><HardDrive size={17} />Importar dados deste navegador</button></div>
        <p className="text-sm leading-relaxed text-muted-foreground">A importação adiciona lançamentos sem substituir os existentes. Seus dados locais não serão apagados. Se falhar parcialmente, repetir a importação não duplica os mesmos registros.</p>
        <Link to="/sobre" className="inline-flex min-h-11 items-center text-base font-medium text-primary hover:opacity-70">Sobre o armazenamento e a privacidade</Link>
      </div>
    </details>
    {pending && <BackupRestoreDialog backup={pending} busy={importing} onCancel={() => setPending(null)} onConfirm={confirmRestore} />}
  </>;
}
