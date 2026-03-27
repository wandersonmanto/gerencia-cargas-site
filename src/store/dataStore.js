/**
 * Zustand store para dados importados.
 * Persiste em localStorage para sobreviver a refresh de página.
 * Supabase será adicionado depois — por enquanto tudo é local.
 */

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import {
  parseTiendanubeCSV,
  parseEstoqueXLSX,
  cruzarEstoqueComProdutos,
} from '../lib/parsers'

const estado_inicial = {
  // Dados importados
  produtos: [],           // produtos do site (Tiendanube CSV)
  estoqueFilial: [],      // itens de estoque por filial (XLSX)

  // Metadados de importação
  importacoes: [],        // histórico [{tipo, arquivo, total, erros, data}]

  // Estado de carregamento
  importandoProdutos: false,
  importandoEstoque: false,
  erroProdutos: null,
  erroEstoque: null,
}

export const useDataStore = create(
  persist(
    (set, get) => ({
      ...estado_inicial,

      // ─────────────────────────────────
      // Importar CSV Tiendanube (produtos)
      // ─────────────────────────────────
      importarProdutos: async (file) => {
        set({ importandoProdutos: true, erroProdutos: null })
        try {
          const { produtos: novos, total, erros } = await parseTiendanubeCSV(file)

          // Se já tem estoque importado, cruza os dados imediatamente
          const { estoqueFilial } = get()
          const produtosComEstoque =
            estoqueFilial.length > 0
              ? cruzarEstoqueComProdutos(novos, estoqueFilial)
              : novos

          const log = {
            id: Date.now(),
            tipo: 'produtos_site',
            arquivo: file.name,
            total,
            erros,
            data: new Date().toISOString(),
          }

          set((s) => ({
            produtos: produtosComEstoque,
            importandoProdutos: false,
            importacoes: [log, ...s.importacoes.slice(0, 19)],
          }))
          return log
        } catch (err) {
          set({ importandoProdutos: false, erroProdutos: err.message })
          throw err
        }
      },

      // ─────────────────────────────────
      // Importar XLSX Estoque
      // ─────────────────────────────────
      importarEstoque: async (file) => {
        set({ importandoEstoque: true, erroEstoque: null })
        try {
          const { itens, total } = await parseEstoqueXLSX(file)

          // Atualiza estoque nos produtos já importados
          const { produtos } = get()
          const produtosAtualizados =
            produtos.length > 0
              ? cruzarEstoqueComProdutos(produtos, itens)
              : produtos

          const log = {
            id: Date.now(),
            tipo: 'estoque_filial',
            arquivo: file.name,
            total,
            erros: 0,
            data: new Date().toISOString(),
          }

          set((s) => ({
            estoqueFilial: itens,
            produtos: produtosAtualizados,
            importandoEstoque: false,
            importacoes: [log, ...s.importacoes.slice(0, 19)],
          }))
          return log
        } catch (err) {
          set({ importandoEstoque: false, erroEstoque: err.message })
          throw err
        }
      },

      // ─────────────────────────────────
      // KPIs computados
      // ─────────────────────────────────
      getKPIs: () => {
        const { produtos } = get()
        return {
          total: produtos.length,
          ativos: produtos.filter((p) => p.status === 'ativo').length,
          inativos: produtos.filter((p) => p.status !== 'ativo').length,
          sem_estoque: produtos.filter((p) => p.estoque === 0).length,
          estoque_baixo: produtos.filter((p) => p.estoque > 0 && p.estoque <= 5).length,
          valor_total_estoque: produtos.reduce(
            (acc, p) => acc + p.estoque * (p.preco_custo || 0),
            0
          ),
        }
      },

      // ─────────────────────────────────
      // Limpar dados
      // ─────────────────────────────────
      limparProdutos: () => set({ produtos: [], estoqueFilial: [] }),
      limparHistorico: () => set({ importacoes: [] }),
    }),
    {
      name: 'gerencia-cargas-data',
      // só persiste os dados, não os estados de loading
      partialize: (s) => ({
        produtos: s.produtos,
        estoqueFilial: s.estoqueFilial,
        importacoes: s.importacoes,
      }),
    }
  )
)
