import { Outlet } from 'react-router-dom';
import { useFinance } from '@/components/features/FinanceProvider';
import CloudSyncStatus from '@/components/features/CloudSyncStatus';
import FinanceLoadState from '@/components/features/FinanceLoadState';

export default function FinanceContent() {
  const { hydrated, syncError } = useFinance();
  return <>
    <CloudSyncStatus />
    {hydrated ? <Outlet /> : <FinanceLoadState failed={syncError} />}
  </>;
}
