import { Component, type ReactNode, type ErrorInfo } from 'react';
import { CircleAlert, RotateCcw } from 'lucide-react';

interface ErrorBoundaryProps { children: ReactNode }
interface ErrorBoundaryState { failed: boolean }
export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { failed: false };
  static getDerivedStateFromError(): ErrorBoundaryState { return { failed: true }; }
  componentDidCatch(error: Error, info: ErrorInfo) { console.error('Falha ao exibir a aplicação', error, info.componentStack); }
  render() {
    if (!this.state.failed) return this.props.children;
    return <main className="flex min-h-screen items-center justify-center bg-background p-6"><section className="panel max-w-lg p-8"><CircleAlert size={32} className="mb-4 text-destructive" /><h1 className="text-2xl font-bold">Não foi possível exibir esta tela</h1><p className="my-4 leading-relaxed text-muted-foreground">Tente novamente. Seus lançamentos na nuvem e os dados locais existentes não foram apagados.</p><button className="primary-button" onClick={() => this.setState({ failed: false })}><RotateCcw size={18} />Tentar novamente</button></section></main>;
  }
}
