import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'sonner';
import { queryClient } from '@/lib/queryClient';
import ErrorBoundary from '@/components/features/ErrorBoundary';
import CloudConfigurationBoundary from '@/components/features/CloudConfigurationBoundary';
import AuthProvider from '@/components/features/AuthProvider';
import RequireAuth from '@/components/features/RequireAuth';
import FinanceLayout from '@/components/layout/FinanceLayout';
import NotFound from '@/pages/NotFound';

const Dashboard = lazy(() => import('@/pages/Dashboard'));
const MonthlyBalance = lazy(() => import('@/pages/MonthlyBalance'));
const Transactions = lazy(() => import('@/pages/Transactions'));
const Reports = lazy(() => import('@/pages/Reports'));
const DemoConsultation = lazy(() => import('@/pages/DemoConsultation'));
const About = lazy(() => import('@/pages/About'));
const Incomes = lazy(() => import('@/pages/Incomes'));
const Categories = lazy(() => import('@/pages/Categories'));
const Login = lazy(() => import('@/pages/Login'));

export default function App() {
  return <ErrorBoundary><QueryClientProvider client={queryClient}><BrowserRouter>
    <CloudConfigurationBoundary><AuthProvider>
      <Suspense fallback={<main className="flex min-h-screen items-center justify-center p-8 text-muted-foreground" role="status">Carregando seu espaço financeiro…</main>}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/consulta" element={<DemoConsultation />} />
          <Route element={<RequireAuth />}><Route element={<FinanceLayout />}>
            <Route path="/" element={<Transactions />} />
            <Route path="/despesas" element={<Transactions />} />
            <Route path="/lancamentos" element={<Transactions />} />
            <Route path="/receitas" element={<Incomes />} />
            <Route path="/balanco-mensal" element={<MonthlyBalance />} />
            <Route path="/regra" element={<Navigate to="/receitas" replace />} />
            <Route path="/categorias" element={<Categories />} />
            <Route path="/visao-geral" element={<Dashboard />} />
            <Route path="/relatorios" element={<Reports />} />
            <Route path="/sobre" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Route></Route>
        </Routes>
      </Suspense>
    </AuthProvider></CloudConfigurationBoundary>
    <Toaster theme="dark" position="top-right" closeButton richColors />
  </BrowserRouter></QueryClientProvider></ErrorBoundary>;
}
