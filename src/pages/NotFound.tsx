import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';

export default function NotFound() {
  return <section className="panel flex min-h-96 flex-col items-center justify-center p-8 text-center"><Compass size={44} className="mb-5 text-primary" strokeWidth={1.5} /><p className="mb-2 text-sm font-semibold text-muted-foreground">Página não encontrada</p><h1 className="text-3xl font-bold">Vamos voltar ao seu espaço?</h1><p className="my-4 leading-relaxed text-muted-foreground">Este endereço não existe. Seus lançamentos continuam na visão geral.</p><Link className="primary-button" to="/"><ArrowLeft size={18} />Voltar ao início</Link></section>;
}
