import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useEffect } from 'react'

import { useAuthStore } from './store/authStore'
import { PrivateRoute, PublicRoute } from './routes/AuthRoutes'
import { LoginPage } from './pages/LoginPage'
import { ImportacaoPage } from './pages/ImportacaoPage'
import { ProdutosPage } from './pages/ProdutosPage'
import { AuditoriaPage } from './pages/AuditoriaPage'
import { ProcessamentoPage } from './pages/ProcessamentoPage'
import { TabelaFretesPage } from './pages/TabelaFretesPage'
import {
  DashboardPage,
  PromocoesPage,
} from './pages/PlaceholderPages'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 10,   // 10 minutes
      retry: 1,
    },
  },
})

function AuthInit() {
  const init = useAuthStore((s) => s.init)
  useEffect(() => {
    const unsubscribe = init()
    return () => unsubscribe && unsubscribe()
  }, [init])
  return null
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthInit />
        <Routes>
          {/* Public routes (redirect to /produtos if already logged in) */}
          <Route element={<PublicRoute />}>
            <Route path="/login" element={<LoginPage />} />
          </Route>

          {/* Protected routes */}
          <Route element={<PrivateRoute />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/produtos" element={<ProdutosPage />} />
            <Route path="/auditoria" element={<AuditoriaPage />} />
            <Route path="/importacao" element={<ImportacaoPage />} />
            <Route path="/promocoes" element={<PromocoesPage />} />
            <Route path="/processamento" element={<ProcessamentoPage />} />
            <Route path="/fretes" element={<TabelaFretesPage />} />
          </Route>

          {/* Default redirect */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  )
}
