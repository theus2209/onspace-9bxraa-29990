import { Upload } from 'lucide-react';
import Modal from '@/components/features/Modal';
import type { FinanceData } from '@/types/finance';

interface BackupRestoreDialogProps { backup: FinanceData; busy: boolean; onCancel: () => void; onConfirm: () => Promise<void> }
export default function BackupRestoreDialog({ backup, busy, onCancel, onConfirm }: BackupRestoreDialogProps) {
  return <Modal title="Importar lançamentos para a nuvem?" onClose={() => { if (!busy) onCancel(); }}><p className="leading-relaxed text-muted-foreground">Serão importados <strong className="text-foreground">{backup.transactions.length} lançamentos</strong> para sua conta. Registros com o mesmo identificador serão preservados, sem duplicação. Nenhum dado existente na nuvem ou neste navegador será apagado.</p>{backup.isDemo && <p className="mt-3 text-sm text-muted-foreground">Este backup está marcado como demonstração. Seus exemplos serão importados como lançamentos da conta.</p>}<div className="mt-6 flex flex-wrap justify-end gap-3"><button type="button" className="secondary-button" disabled={busy} onClick={onCancel}>Cancelar</button><button type="button" className="primary-button" disabled={busy} onClick={onConfirm}><Upload size={17} />{busy ? 'Importando…' : 'Confirmar importação'}</button></div></Modal>;
}
