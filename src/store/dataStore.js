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

  // Tabelas
  tabelaFrete: [
    { id: 1, min: 50.00, max: 150.00, frete: 5.00, pctFaixa1: 10, pctFaixa2: 3 },
    { id: 2, min: 151.00, max: 500.00, frete: 12.00, pctFaixa1: 8, pctFaixa2: 2 },
    { id: 3, min: 501.00, max: 1500.00, frete: 25.00, pctFaixa1: 5, pctFaixa2: 2 },
    { id: 4, min: 1501.00, max: 5000.00, frete: 50.00, pctFaixa1: 3, pctFaixa2: 1 },
    { id: 5, min: 5001.00, max: 10000.00, frete: 100.00, pctFaixa1: 2, pctFaixa2: 1 }
  ],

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
      // Auditoria: Produtos no Estoque NÂO Cadastrados no Site
      // ─────────────────────────────────
      getProdutosNaoCadastrados: () => {
        const { produtos, estoqueFilial } = get()
        
        // Agrupar estoque físico por SKU/Código de barras
        const estoqueMap = {}
        for (const item of estoqueFilial) {
          const key = item.sku || item.codigo_barras || item.produto_nome
          if (!key) continue
          
          if (!estoqueMap[key]) {
             estoqueMap[key] = {
               sku: item.sku,
               codigo_barras: item.codigo_barras,
               nome: item.produto_nome,
               quantidade: 0,
               custo_unitario: item.custo_medio,
               departamento: item.departamento,
               secao: item.secao,
             }
          }
          estoqueMap[key].quantidade += item.disponivel
        }

        const ausentes = []
        for (const [key, itemEstoque] of Object.entries(estoqueMap)) {
           // Skip if zero available
           if (itemEstoque.quantidade <= 0) continue

           // Check if it exists in 'produtos' string matching
           const existe = produtos.some(p => {
              const p_sku = p.sku ? String(p.sku).trim().replace(/^0+/, '') : ''
              const p_ean = p.codigo_barras ? String(p.codigo_barras).trim().replace(/^0+/, '') : ''
              
              const e_sku = itemEstoque.sku ? String(itemEstoque.sku).trim().replace(/^0+/, '') : ''
              const e_ean = itemEstoque.codigo_barras ? String(itemEstoque.codigo_barras).trim().replace(/^0+/, '') : ''
              
              return (p_sku && e_sku && p_sku === e_sku) || 
                     (p_ean && e_ean && p_ean === e_ean) ||
                     (p_ean && e_sku && p_ean === e_sku) ||
                     (p_sku && e_ean && p_sku === e_ean)
           })

           if (!existe) {
             ausentes.push({
               ...itemEstoque,
               valor_total: itemEstoque.quantidade * itemEstoque.custo_unitario
             })
           }
        }

        // Ordena por quantidade (Maior Estoque default)
        return ausentes.sort((a, b) => b.quantidade - a.quantidade)
      },

      // ─────────────────────────────────
      // Limpar dados
      // ─────────────────────────────────
      limparProdutos: () => set({ produtos: [], estoqueFilial: [] }),
      limparHistorico: () => set({ importacoes: [] }),
      
      // ─────────────────────────────────
      // Tabela de Fretes
      // ─────────────────────────────────
      setTabelaFrete: (novaTabela) => set({ tabelaFrete: novaTabela }),
    }),
    {
      name: 'gerencia-cargas-data',
      // só persiste os dados limpos, evite o '__raw' gigantesco!
      partialize: (s) => ({
        produtos: s.produtos.map(p => {
          const { __raw, ...rest } = p
          return rest
        }),
        estoqueFilial: s.estoqueFilial,
        tabelaFrete: s.tabelaFrete,
        importacoes: s.importacoes.slice(0, 5), // Limita também o histórico
      }),
    }
  )
)

