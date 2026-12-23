import { Link } from 'react-router-dom';
import { Cloud, ShieldCheck, Download, ArrowRight, Smartphone } from 'lucide-react';
import { toast } from 'sonner';
import { useFinance } from '@/components/features/FinanceProvider';
import { useAuth } from '@/components/features/AuthProvider';
import { exportCsv } from '@/lib/finance';
import BackupPanel from '@/components/features/BackupPanel';

export default function About() {
  const { transactions, storageReady } = useFinance();
  const { user } = useAuth();
  return <>
    <div className="mb-8"><p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-primary">Dados e privacidade</p><h1 className="text-3xl font-bold tracking-tight">Suas finanças, em todos os dispositivos.</h1><p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">Organize receitas e despesas com salvamento no banco de dados, sem conexão com sua conta bancária.</p></div>
    <div className="grid items-start gap-6 lg:grid-cols-[1.5fr_1fr]">
      <section className="panel space-y-8 p-6 sm:p-8">
        <div className="flex gap-4"><Cloud size={25} className="shrink-0 text-primary" /><div><h2 className="text-lg font-bold">Onde os dados ficam?</h2><p className="mt-2 leading-relaxed text-muted-foreground">Os lançamentos ficam no banco de dados do OnSpace Cloud, vinculados à sua conta. Cadastro, edição, pagamento e exclusão são salvos na nuvem. É necessário estar conectado à internet.</p></div></div>
        <div className="flex gap-4"><Smartphone size={25} className="shrink-0 text-primary" /><div><h2 className="text-lg font-bold">Como acessar em outro dispositivo?</h2><p className="mt-2 leading-relaxed text-muted-foreground">Publique a aplicação pelo botão Publish do editor. Abra o mesmo endereço no navegador do celular, tablet ou computador e entre com o mesmo e-mail e senha. A página consulta alterações a cada 10 segundos enquanto estiver ativa.</p></div></div>
        <div className="flex gap-4"><ShieldCheck size={25} className="shrink-0 text-primary" /><div><h2 className="text-lg font-bold">Quem pode acessar?</h2><p className="mt-2 leading-relaxed text-muted-foreground">As regras do banco permitem consultar e editar apenas os lançamentos da própria conta. A consulta demonstrativa mostra somente dados fictícios; seus lançamentos não são publicados. Alterações simultâneas são verificadas para evitar sobrescrever uma versão mais recente.</p></div></div>
        <div className="flex gap-4"><Cloud size={25} className="shrink-0 text-primary" /><div><h2 className="text-lg font-bold">Como funcionam as despesas fixas?</h2><p className="mt-2 leading-relaxed text-muted-foreground">Ao marcar “Despesa fixa”, o lançamento se repete nos meses seguintes, sem prazo final. Cada mês tem seu próprio pagamento e pode ser editado sem alterar os demais. Se o dia não existir, será usado o último dia do mês. Ao editar, marque “Interromper lançamentos futuros” e salve: o mês editado e o histórico permanecem, e os seguintes deixam de aparecer. Excluir uma ocorrência remove apenas aquele mês.</p></div></div>
      </section>
      <aside className="panel p-6"><h2 className="text-lg font-bold">Sua conta</h2><p className="mt-2 break-all text-base text-muted-foreground">{user?.email}</p><p className="mt-3 leading-relaxed text-muted-foreground">{transactions.length} lançamentos registrados. Exporte uma cópia ou importe seus dados antigos em “Dados e backup”.</p><button type="button" className="secondary-button mt-5 w-full" disabled={!storageReady || !transactions.length} onClick={() => { exportCsv(transactions); toast.success('Cópia CSV preparada para download.'); }}><Download size={18} />Exportar todos em CSV</button><Link to="/" className="mt-5 flex min-h-11 items-center gap-2 text-base font-semibold text-primary hover:opacity-70">Voltar às despesas<ArrowRight size={16} /></Link><Link to="/receitas" className="flex min-h-11 items-center gap-2 text-base font-semibold text-primary hover:opacity-70">Abrir receitas<ArrowRight size={16} /></Link><Link to="/consulta" className="flex min-h-11 items-center gap-2 text-base font-semibold text-primary hover:opacity-70">Ver consulta fictícia<ArrowRight size={16} /></Link></aside>
    </div>
    <BackupPanel />
  </>;
}
