import type { ReactNode } from 'react';
import { CircleAlert } from 'lucide-react';

interface FormFieldProps { id: string; label: string; error?: string; children: ReactNode }
export default function FormField({ id, label, error, children }: FormFieldProps) {
  return <div className="space-y-2"><label htmlFor={id} className="block text-sm font-semibold">{label}</label>{children}{error && <p id={`${id}-error`} className="flex items-start gap-2 text-sm text-destructive" role="alert"><CircleAlert size={16} className="mt-0.5 shrink-0" />{error}</p>}</div>;
}
