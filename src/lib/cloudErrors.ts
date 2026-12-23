interface CloudErrorDetails { code?: string; message?: string; status?: number }

function errorDetails(error: unknown): CloudErrorDetails {
  if (typeof error !== 'object' || error === null) return { message: typeof error === 'string' ? error : '' };
  const source = error as Record<string, unknown>;
  return { code: typeof source.code === 'string' ? source.code : undefined, message: typeof source.message === 'string' ? source.message : '', status: typeof source.status === 'number' ? source.status : undefined };
}

export function cloudErrorMessage(error: unknown): string {
  const { code, message = '', status } = errorDetails(error);
  if (status === 401 || ['PGRST301', 'PGRST302', 'PGRST303'].includes(code || '') || /jwt|token.*expired|autenticação necessária/i.test(message)) return 'Sua sessão não é válida ou expirou. Entre novamente para acessar seus lançamentos.';
  if (code === '42501' || status === 403 || /permission denied|forbidden|row.level security/i.test(message)) return 'O banco recusou o acesso por falta de permissão. Atualize a página e tente novamente; isso não indica falha de internet.';
  if (['PGRST202', 'PGRST205', '42883', '42P01'].includes(code || '') || /schema cache/i.test(message)) return 'Uma função ou tabela financeira não está disponível no banco. Atualize a página; se persistir, verifique a configuração do banco.';
  if (/outro dispositivo|mudou|mudaram|mês inválido|dados do lançamento inválidos|mesmo mês da repetição/i.test(message)) return message;
  if (/fetch|network|failed to fetch|load failed|timeout|connection/i.test(message)) return 'Não foi possível conectar ao banco. Verifique sua internet e tente atualizar novamente.';
  return 'Não foi possível concluir a operação no banco. Tente atualizar novamente; seus lançamentos não foram apagados.';
}
