import { ShieldCheck } from 'lucide-react';

export default function LocalNotice() {
  return <p className="mb-6 flex items-center gap-2 text-sm text-muted-foreground"><ShieldCheck size={18} className="shrink-0 text-primary" />Seus lançamentos são privados por conta e estão disponíveis em todos os dispositivos após o login.</p>;
}
