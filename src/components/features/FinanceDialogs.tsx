import { Trash2 } from 'lucide-react';
import { useFinance } from '@/components/features/FinanceProvider';
import Modal from '@/components/features/Modal';
import TransactionForm from '@/components/forms/TransactionForm';

export default function FinanceDialogs() {
  const { formOpen, deleteTarget, setDeleteTarget, remove, saving, storageReady } = useFinance();
  return <>
    {formOpen && <TransactionForm />}
    {deleteTarget && <Modal title={deleteTarget.type === 'income' ? 'Excluir receita?' : 'Excluir despesa?'} onClose={() => { if (!saving) setDeleteTarget(null); }}><p className="mb-6 leading-relaxed text-muted-foreground">O lançamento <strong className="text-foreground">{deleteTarget.description}</strong> será excluído da sua conta em todos os dispositivos. {deleteTarget.installmentId ? ' Apenas esta parcela será excluída; as outras parcelas da compra serão preservadas. Essa ação não pode ser desfeita.' : deleteTarget.recurrenceId ? ' Apenas a ocorrência deste mês será removida; os meses seguintes continuarão. Para encerrar a repetição, edite a despesa e marque “Interromper lançamentos futuros”.' : ' Essa ação não pode ser desfeita.'}</p><div className="flex justify-end gap-3"><button type="button" className="secondary-button" disabled={saving} onClick={() => setDeleteTarget(null)}>Cancelar</button><button type="button" className="primary-button !bg-destructive" disabled={!storageReady || saving} onClick={remove}><Trash2 size={18} />{saving ? 'Excluindo…' : deleteTarget.type === 'income' ? 'Excluir receita' : 'Excluir despesa'}</button></div></Modal>}
  </>;
}
