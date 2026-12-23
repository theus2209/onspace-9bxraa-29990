import type { ReactNode } from 'react';
import { CloudOff } from 'lucide-react';
import { cloudConfigured } from '@/lib/api';

interface CloudConfigurationBoundaryProps { children: ReactNode }
export default function CloudConfigurationBoundary({ children }: CloudConfigurationBoundaryProps) {
  if (cloudConfigured) return <>{children}</>;
  return <main className="flex min-h-screen items-center justify-center p-6"><section className="panel max-w-xl p-8"><CloudOff size={32} className="mb-5 text-primary" /><h1 className="text-2xl font-bold">Configuração da nuvem indisponível</h1><p className="mt-4 leading-relaxed text-muted-foreground">O banco existe, mas as configurações automáticas de conexão não estão disponíveis nesta execução. Abra Cloud no editor e recarregue a prévia após a configuração do projeto.</p><p className="mt-4 leading-relaxed text-muted-foreground">Se o problema persistir, contate contact@onspace.ai. Nenhum lançamento local foi apagado.</p><button type="button" className="secondary-button mt-6" onClick={() => window.location.reload()}>Recarregar aplicação</button></section></main>;
}
