import { CloudOff, Database } from 'lucide-react';

interface FinanceLoadStateProps { failed: boolean }
export default function FinanceLoadState({ failed }: FinanceLoadStateProps) {
  const Icon = failed ? CloudOff : Database;
  return <section className="panel mx-auto flex min-h-72 max-w-[960px] flex-col items-center justify-center gap-4 p-8 text-center" role="status" aria-live="polite">
    <span className={`rounded-xl p-4 ${failed ? 'bg-destructive/10 text-destructive' : 'bg-secondary text-primary'}`}><Icon size={28} aria-hidden="true" /></span>
    <h1 className="text-xl font-semibold">{failed ? 'Lançamentos ainda não carregados' : 'Carregando seus dados financeiros'}</h1>
    <p className="max-w-lg text-base leading-relaxed text-muted-foreground">{failed ? 'Não é possível calcular os totais sem consultar o banco. Use “Atualizar” no aviso acima para tentar novamente; nenhum saldo zero será apresentado como se fosse um resultado real.' : 'Aguarde a consulta ao banco para ver suas receitas, despesas e totais. Seus lançamentos aparecerão quando o carregamento terminar.'}</p>
  </section>;
}
