import { currentDate } from '@/lib/finance';
import { storedFinanceSchema } from '@/lib/validations';
import type { FinanceData } from '@/types/finance';

export function downloadBackup(data: FinanceData) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url; link.download = `financas-backup-${currentDate()}.json`; link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export async function readBackup(file: File): Promise<FinanceData> {
  if (file.size > 3 * 1024 * 1024) throw new Error('Selecione um backup JSON de até 3 MB.');
  const text = await file.text();
  const result = storedFinanceSchema.safeParse(JSON.parse(text) as unknown);
  if (!result.success) throw new Error('O arquivo não contém um backup válido. Exporte um JSON desta aplicação.');
  return result.data;
}
