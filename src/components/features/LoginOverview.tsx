import { Cloud, Laptop, ShieldCheck, TrendingDown } from 'lucide-react';

export default function LoginOverview() {
  return <section className="relative flex flex-col justify-between border-b border-border bg-secondary/30 p-6 sm:p-8 lg:border-b-0 lg:border-r lg:p-12">
    <div><div className="mb-10 flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground"><TrendingDown size={24} /></span><span className="display text-xl font-bold">Finanças</span></div>
      <p className="mb-3 font-medium text-primary">Seu painel, onde você estiver</p><h1 className="max-w-lg text-3xl font-bold tracking-tight lg:text-4xl">As mesmas finanças.<br />Em todos os dispositivos.</h1><p className="mt-5 max-w-md leading-relaxed text-muted-foreground">Registre receitas e despesas, acompanhe o mês e mantenha as alterações salvas em sua conta.</p>
    </div>
    <div className="mt-8 space-y-4 rounded-xl border border-border bg-card p-5"><p className="flex items-center gap-3"><Cloud className="shrink-0 text-primary" size={20} />Salvamento no OnSpace Cloud</p><p className="flex items-center gap-3"><Laptop className="shrink-0 text-primary" size={20} />Acesso pelo navegador do celular ou computador</p><p className="flex items-center gap-3"><ShieldCheck className="shrink-0 text-primary" size={20} />Lançamentos privados por conta</p></div>
  </section>;
}
