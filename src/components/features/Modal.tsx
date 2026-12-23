import { useEffect, useId, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

interface ModalProps { title: string; children: ReactNode; onClose: () => void }
export default function Modal({ title, children, onClose }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useEffect(() => { const dialog = ref.current; dialog?.showModal(); return () => dialog?.close(); }, []);
  return createPortal(<dialog ref={ref} className="clara-dialog" aria-labelledby={titleId} onCancel={event => { event.preventDefault(); onClose(); }} onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
    <div className="bg-card p-6 sm:p-8">
      <div className="mb-6 flex items-center justify-between gap-4"><h2 id={titleId} className="text-xl font-bold">{title}</h2><button type="button" className="icon-button" onClick={onClose} aria-label="Fechar janela"><X size={20} /></button></div>
      {children}
    </div>
  </dialog>, document.body);
}
