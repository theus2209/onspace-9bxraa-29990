import { TrendingDown, LockKeyhole } from 'lucide-react';

export default function PageFooter() {
  return <footer className="mt-8 flex flex-col justify-between gap-3 border-t border-border py-6 text-xs text-muted-foreground sm:flex-row"><span className="flex items-center gap-2"><TrendingDown size={15} />Finanças · Matheus e Lidi</span><span className="flex items-center gap-2"><LockKeyhole size={13} />Salvamento na nuvem · Sem conexão bancária</span></footer>;
}
