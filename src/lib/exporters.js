import * as XLSX from 'xlsx'
import Papa from 'papaparse'

/**
 * Utilitário para formatar e forçar o download de um arquivo CSV no navegador.
 */
function downloadCSV(csvContent, fileName) {
  // Adiciona o BOM para corrigir codificação no Excel (opcional mas recomendado)
  const blob = new Blob([new Uint8Array([0xef, 0xbb, 0xbf]), csvContent], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.setAttribute('download', fileName)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

/**
 * Utilitário para salvar e forçar o download de um arquivo XLSX no navegador.
 */
function downloadExcel(worksheet, sheetName, fileName) {
  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, worksheet, sheetName)
  XLSX.writeFile(wb, fileName)
}

/**
 * 1. Gerar Atualização de Estoque/Site
 * Objetivo: Preservar todas as colunas originais do CSV do Tiendanube (Nuvemshop) 
 * no registro '__raw', mas atualizando o valor da coluna "Estoque (Nuvemshop)" com 
 * a quantidade consolidada vinda do `produtos`.
 */
export function exportarAtualizacaoSite(produtos) {
  if (!produtos || produtos.length === 0) return

  // Mapeamos os produtos recriando a tabela exata com base no __raw
  const dataToExport = produtos.map((p) => {
    // Clona o raw se existir, ou cria um fallback base num JSON flat do proprio P
    const rawData = p.__raw ? { ...p.__raw } : {
      'Identificador URL': p.identificador_url,
      'Nome': p.nome,
      'Categorias': p.categorias,
      'Nome da variação 1': p.variacao1_nome,
      'Valor da variação 1': p.variacao1_valor,
      'Nome da variação 2': p.variacao2_nome,
      'Valor da variação 2': p.variacao2_valor,
      'Nome da variação 3': p.variacao3_nome,
      'Valor da variação 3': p.variacao3_valor,
      'Preço': parseFloat(p.preco),
      'Preço promocional': parseFloat(p.preco_promocional),
      'Peso (kg)': p.peso_kg,
      'Altura (cm)': p.altura_cm,
      'Largura (cm)': p.largura_cm,
      'Comprimento (cm)': p.profundidade_cm,
      'Estoque (Nuvemshop)': p.estoque || 0,
      'Estoque (Eletro Pontomax - Centro)': 0,
      'SKU': p.sku || '',
      'Código de barras': p.codigo_barras || '',
      'Exibir na loja': p.exibir_na_loja,
      'Frete gratis': p.frete_gratis,
      'Descrição': p.descricao,
      'Tags': p.tags,
      'Título para SEO': p.titulo_seo,
      'Descrição para SEO': p.descricao_seo,
      'Marca': p.marca,
      'Produto Físico': p.produto_fisico,
      'MPN (Cód. Exclusivo Modelo Fabricante)': p.sku,
      'Sexo': p.sexo,
      'Faixa etária': p.faixa_etaria,
      'Custo': p.custo
    }

    // A coluna chave da Nuvemshop para o estoque é 'Estoque (Nuvemshop)'
    if ('Estoque (Nuvemshop)' in rawData) {
      rawData['Estoque (Nuvemshop)'] = p.estoque
    } else {
      rawData['Estoque (Nuvemshop)'] = p.estoque
    }

    return rawData
  })

  // Converte a lista de volta para CSV
  const csvStr = Papa.unparse(dataToExport, {
    delimiter: ';', // Padrão Brasil/Tiendanube
  })
  
  const dateStr = new Date().toISOString().slice(0, 10)
  downloadCSV(csvStr, `Atualizacao_Site_${dateStr}.csv`)
}

/**
 * 2. Gerar Importação para PDV
 * Objetivo: Tabela que contenha APENAS EAN e PREÇO para o PDV importar fácil.
 * Colunas exatas que o usuário pediu: 'codigo' = código de barras, 'preco' = Preço ou promocional
 */
export function exportarImportacaoPDV(produtos) {
  if (!produtos || produtos.length === 0) return

  const dataToExport = produtos
    .filter(p => !!p.codigo_barras) // PDV precisa de EAN
    .map((p) => {
      const valor = p.preco_promocional > 0 && p.preco_promocional < p.preco ? p.preco_promocional : p.preco
      return {
        codigo: p.codigo_barras,
        preco: valor ? Number(valor).toFixed(2) : '0.00'
      }
    })

  const ws = XLSX.utils.json_to_sheet(dataToExport)
  const dateStr = new Date().toISOString().slice(0, 10)
  downloadExcel(ws, 'Importacao_PDV', `Importacao_PDV_${dateStr}.xlsx`)
}

/**
 * 3. Gerar Importação para PDV c/ Frete
 * Objetivo: Tabela que contenha APENAS EAN e PREÇO (base + valor do frete correspondente à faixa).
 */
export function exportarImportacaoPDVComFrete(produtos, tabelaFrete) {
  if (!produtos || produtos.length === 0) return

  const dataToExport = produtos
    .filter(p => !!p.codigo_barras)
    .map((p) => {
      const valorBase = p.preco_promocional > 0 && p.preco_promocional < p.preco ? p.preco_promocional : p.preco
      const numValorBase = Number(valorBase) || 0

      // Acha valor de frete com base na faixa de preço
      let freteInfo = 0
      for (const faixa of tabelaFrete) {
        if (numValorBase >= faixa.min && numValorBase <= faixa.max) {
          freteInfo = Number(faixa.frete) || 0
          break
        }
      }

      const precoFinal = numValorBase + freteInfo

      return {
        codigo: p.codigo_barras,
        preco: precoFinal ? Number(precoFinal).toFixed(2) : '0.00'
      }
    })

  const ws = XLSX.utils.json_to_sheet(dataToExport)
  const dateStr = new Date().toISOString().slice(0, 10)
  downloadExcel(ws, 'Importacao_PDV_Frete', `Importacao_PDV_Frete_${dateStr}.xlsx`)
}
