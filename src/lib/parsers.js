/**
 * Parsers para os dois formatos de arquivo de importação:
 * 1. CSV Tiendanube (produtos do site) — separador ; latin-1
 * 2. XLSX Estoque (por filial) — gerado pelo sistema de armazém
 */

import Papa from 'papaparse'
import * as XLSX from 'xlsx'

// ─────────────────────────────────────────────────────────────
// 1. PARSER: CSV Tiendanube → produtos
// ─────────────────────────────────────────────────────────────
export function parseTiendanubeCSV(file) {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      delimiter: ';',
      encoding: 'ISO-8859-1',
      skipEmptyLines: true,
      transformHeader: (h) => h.trim(),
      complete: ({ data, errors }) => {
        if (errors.length > 0) {
          console.warn('[CSV Parser] Avisos:', errors.slice(0, 5))
        }
        const produtos = data
          .filter((row) => row['Identificador URL']?.trim())
          .map((row, index) => ({
            _id: index,
            identificador_url: row['Identificador URL']?.trim() ?? '',
            nome: row['Nome']?.trim() ?? '',
            categorias: row['Categorias']?.trim() ?? '',
            variacao1_nome: row['Nome da variação 1']?.trim() ?? '',
            variacao1_valor: row['Valor da variação 1']?.trim() ?? '',
            variacao2_nome: row['Nome da variação 2']?.trim() ?? '',
            variacao2_valor: row['Valor da variação 2']?.trim() ?? '',
            variacao3_nome: row['Nome da variação 3']?.trim() ?? '',
            variacao3_valor: row['Valor da variação 3']?.trim() ?? '',
            preco: parseValorMonetario(row['Preço'] ?? row['Preco'] ?? ''),
            preco_promocional: parseValorMonetario(row['Preço promocional'] ?? row['Preco promocional'] ?? ''),
            preco_custo: parseValorMonetario(row['Custo'] ?? ''),
            codigo_barras: row['Código de barras']?.trim() ?? '',
            sku: row['SKU']?.trim() ?? '',
            descricao: row['Descrição']?.trim() ?? '',
            peso_kg: parseFloat(row['Peso (kg)'] ?? '0') || 0,
            largura_cm: parseFloat(row['Largura (cm)'] ?? '0') || 0,
            altura_cm: parseFloat(row['Altura (cm)'] ?? '0') || 0,
            profundidade_cm: parseFloat(row['Profundidade (cm)'] ?? '0') || 0,
            exibir_na_loja: (row['Exibir na loja'] ?? '').toUpperCase() === 'SIM' ? 'SIM' : 'NÃO',
            frete_gratis: row['Frete grátis']?.trim() ?? row['Frete gratis']?.trim() ?? 'NÃO',
            tags: row['Tags']?.trim() ?? '',
            titulo_seo: row['Título para SEO']?.trim() ?? row['Titulo para SEO']?.trim() ?? '',
            descricao_seo: row['Descrição para SEO']?.trim() ?? row['Descricao para SEO']?.trim() ?? '',
            produto_fisico: row['Produto Físico']?.trim() ?? row['Produto Fisico']?.trim() ?? 'SIM',
            sexo: row['Sexo']?.trim() ?? '',
            faixa_etaria: row['Faixa etária']?.trim() ?? row['Faixa etaria']?.trim() ?? '',
            marca: row['Marca']?.trim() ?? '',
            imagem_url: row['URL da imagem 1']?.trim() ?? '',
            // Estoque principal (Nuvemshop = total consolidado do site)
            estoque: parseInt(row['Estoque (Nuvemshop)'] ?? '0', 10) || 0,
            // Estoque por filial (colunas adicionais que começam com "Estoque (")
            estoques_filial: Object.entries(row)
              .filter(([k]) => k.startsWith('Estoque (') && k !== 'Estoque (Nuvemshop)')
              .map(([k, v]) => ({
                filial: k.replace('Estoque (', '').replace(')', '').trim(),
                quantidade: parseInt(v ?? '0', 10) || 0,
              })),
            status: 'ativo',
            __raw: row, // Guarda o registro original inteiro
          }))
        resolve({ produtos, total: produtos.length, erros: errors.length })
      },
      error: (err) => reject(err),
    })
  })
}

// ─────────────────────────────────────────────────────────────
// 2. PARSER: XLSX Estoque → itens por filial
// ─────────────────────────────────────────────────────────────
export async function parseEstoqueXLSX(file) {
  const buffer = await file.arrayBuffer()
  const wb = XLSX.read(buffer, { type: 'array' })
  const ws = wb.Sheets[wb.SheetNames[0]]
  const raw = XLSX.utils.sheet_to_json(ws, { header: 1, defval: null })

  // Linha 0 é cabeçalho
  const [headerRow, ...dataRows] = raw

  // Mapeamento de colunas pelo índice capturado:
  // 0:skip, 1:Filial, 2:Departamento, 3:Seção, 4:Produto,
  // 5:Disponível, 6:Reservada, 7:Total Estoque,
  // 8:Custo Médio, 9:Custo Total Disp, 10:Custo Total Res,
  // 11:Custo Médio (dup), 12:Código Barras,
  // 13:Prod C/ Estoque, 14:Prod S/ Estoque

  const itens = dataRows
    .filter((row) => {
      // Pula linhas de total e linhas vazias
      const filial = String(row[1] ?? '').trim()
      return filial && filial !== 'Filial' && !filial.toUpperCase().startsWith('TOTAL')
    })
    .map((row, index) => {
      const rawProduto = String(row[4] ?? '').trim()
      let sku = ''
      let produto_nome = rawProduto
      const dashMatch = rawProduto.match(/^([a-zA-Z0-9]+)\s*[-–—]\s*(.+)$/)
      if (dashMatch) {
        sku = dashMatch[1].trim()
        produto_nome = dashMatch[2].trim()
      } else {
        const dashIndex = rawProduto.indexOf('-')
        if (dashIndex > 0) {
           sku = rawProduto.substring(0, dashIndex).trim()
           produto_nome = rawProduto.substring(dashIndex + 1).trim()
        }
      }

      return {
        _id: index,
        filial: String(row[1] ?? '').trim(),
        departamento: String(row[2] ?? '').trim(),
        secao: String(row[3] ?? '').trim(),
        sku,
        produto_nome,
        disponivel: parseInt(row[5] ?? 0, 10) || 0,
        reservada: parseInt(row[6] ?? 0, 10) || 0,
        total_estoque: parseInt(row[7] ?? 0, 10) || 0,
        custo_medio: parseFloat(row[8] ?? 0) || 0,
        custo_total_disponivel: parseFloat(row[9] ?? 0) || 0,
        custo_total_reservado: parseFloat(row[10] ?? 0) || 0,
        codigo_barras_old: String(row[12] ?? '').trim(), // antigo
        codigo_barras: String(row[13] ?? '').trim(), // O EAN real segundo o usuário está na coluna 13 
        prod_sem_estoque: parseInt(row[14] ?? 0, 10) || 0,
      }
    })

  return { itens, total: itens.length }
}

// ─────────────────────────────────────────────────────────────
// 3. Cruzar estoque com produtos (por código de barras)
// ─────────────────────────────────────────────────────────────
export function cruzarEstoqueComProdutos(produtos, estoqueItens) {
  // Prepara a lista sintética de estoque removendo zeros à esquerda
  const estoqueList = estoqueItens.map((item) => ({
    ean: item.codigo_barras ? String(item.codigo_barras).trim().replace(/^0+/, '') : null,
    sku: item.sku ? String(item.sku).trim().replace(/^0+/, '') : null,
    disponivel: item.disponivel || 0,
  }))

  return produtos.map((p) => {
    let novoEstoque = 0
    let encontrouMatch = false

    const p_ean = p.codigo_barras ? String(p.codigo_barras).trim().replace(/^0+/, '') : null
    const p_sku = p.sku ? String(p.sku).trim().replace(/^0+/, '') : null

    for (const item of estoqueList) {
      const matchEanEan = p_ean && item.ean && p_ean === item.ean
      const matchSkuSku = p_sku && item.sku && p_sku === item.sku
      const matchEanSku = p_ean && item.sku && p_ean === item.sku
      const matchSkuEan = p_sku && item.ean && p_sku === item.ean

      if (matchEanEan || matchSkuSku || matchEanSku || matchSkuEan) {
        novoEstoque += item.disponivel
        encontrouMatch = true
      }
    }

    return {
      ...p,
      // Caso o valor seja diferente/encontrado no estoque físico, atualiza.
      // Se não encontrou match físico, presera o estoque original do Nuvemshop.
      estoque: encontrouMatch ? novoEstoque : p.estoque,
    }
  })
}

// ─────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────
function parseValorMonetario(str) {
  if (!str) return 0
  // Remove R$, espaços
  const s = String(str).replace(/R\$\s*/g, '').trim()
  
  const lastComma = s.lastIndexOf(',')
  const lastDot = s.lastIndexOf('.')
  
  if (lastComma > -1 && lastDot > -1) {
    if (lastDot > lastComma) {
      // US format: 1,234.56 -> remove vírgula
      return parseFloat(s.replace(/,/g, '')) || 0
    } else {
      // BR format: 1.234,56 -> remove ponto, troca vírgula por ponto
      return parseFloat(s.replace(/\./g, '').replace(',', '.')) || 0
    }
  } else if (lastComma > -1) {
    // Apenas vírgula: 1234,56 -> troca por ponto
    return parseFloat(s.replace(',', '.')) || 0
  }
  
  // Apenas ponto ou sem separador
  return parseFloat(s) || 0
}
