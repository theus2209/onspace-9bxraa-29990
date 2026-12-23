import { useRef } from 'react';
import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react';
import { monthLabel, shiftMonth } from '@/lib/finance';

interface MonthPickerProps { month: string; onChange: (month: string) => void }
export default function MonthPicker({ month, onChange }: MonthPickerProps) {
  const input = useRef<HTMLInputElement>(null);
  return <div className="flex w-fit items-center gap-2"><button className="icon-button" aria-label="Mês anterior" onClick={() => onChange(shiftMonth(month, -1))}><ChevronLeft size={18} /></button><div className="relative"><label className="flex min-h-11 cursor-pointer items-center justify-between gap-5 rounded-xl border border-border bg-muted px-4 text-base font-medium"><span>{monthLabel(month)}</span><CalendarDays size={16} /><input ref={input} type="month" aria-label="Selecionar mês" value={month} min="1900-01" max="9999-12" className="absolute inset-0 h-full w-full cursor-pointer opacity-0" onChange={event => { if (/^\d{4}-\d{2}$/.test(event.target.value)) onChange(event.target.value); }} /></label></div><button className="icon-button" aria-label="Próximo mês" onClick={() => onChange(shiftMonth(month, 1))}><ChevronRight size={18} /></button></div>;
}
