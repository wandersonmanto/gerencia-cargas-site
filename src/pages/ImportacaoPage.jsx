import { useState, useRef, useCallback } from 'react'
import { AppLayout } from '../components/layout/AppLayout'
import { useDataStore } from '../store/dataStore'

// ─────────────────────────────────────────────────────────────
// DropZone component
// ─────────────────────────────────────────────────────────────
function DropZone({ tipo, accept, onFile, loading, done, count, erro, icon }) {
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef(null)

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault()
      setDragging(false)
      const file = e.dataTransfer.files?.[0]
      if (file) onFile(file)
    },
    [onFile]
  )

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      onClick={() => !loading && inputRef.current?.click()}
      className={`relative flex flex-col items-center justify-center gap-3 rounded-2xl cursor-pointer transition-all duration-200 min-h-[200px] px-6 py-8 select-none
        ${dragging ? 'bg-primary-fixed/40 scale-[1.01]' : done ? 'bg-green-50' : 'bg-surface-container-lowest hover:bg-surface-container'}
        ${loading ? 'cursor-wait opacity-80' : ''}
      `}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => { const f = e.target.files?.[0]; if (f) onFile(f) }}
      />

      {/* Status icon */}
      {loading ? (
        <div className="w-14 h-14 rounded-full bg-primary-fixed/30 flex items-center justify-center">
          <span className="w-7 h-7 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
        </div>
      ) : done ? (
        <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center">
          <span className="material-symbols-outlined text-green-600 text-3xl">check_circle</span>
        </div>
      ) : (
        <div className="w-14 h-14 rounded-full bg-primary-fixed/20 flex items-center justify-center">
          <span className="material-symbols-outlined text-primary text-3xl">{icon}</span>
        </div>
      )}

      <div className="text-center">
        <p className="font-headline font-bold text-base text-on-surface">{tipo}</p>
        {done ? (
          <p className="text-sm text-green-600 font-medium mt-1">
            ✓ {count.toLocaleString('pt-BR')} itens carregados — clique para reimportar
          </p>
        ) : loading ? (
          <p className="text-sm text-primary font-medium mt-1">Processando...</p>
        ) : (
          <p className="text-xs text-on-surface-variant mt-1.5">
            Arraste ou clique para selecionar
            <br />
            <span className="text-[10px] opacity-60">{accept.replace(/\./g, '').toUpperCase()}</span>
          </p>
        )}
        {erro && (
          <p className="text-xs text-error mt-2 font-medium">⚠ {erro}</p>
        )}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────
// Preview table
// ─────────────────────────────────────────────────────────────
function PreviewTable({ produtos, filtro, setFiltro }) {
  const filtered = filtro
    ? produtos.filter(
        (p) =>
          p.nome?.toLowerCase().includes(filtro.toLowerCase()) ||
          p.codigo_barras?.includes(filtro) ||
          p.sku?.toLowerCase().includes(filtro.toLowerCase())
      )
    : produtos

  const colunas = [
    { label: 'Produto', render: (p) => (
      <div>
        <p className="font-medium text-on-surface text-sm">{p.nome}</p>
        <p className="text-[10px] text-on-surface-variant">{p.categorias}</p>
      </div>
    )},
    { label: 'SKU', render: (p) => <span className="text-xs font-mono bg-surface-container px-2 py-0.5 rounded">{p.sku || '—'}</span> },
    { label: 'EAN', render: (p) => <span className="text-xs font-mono text-on-surface-variant">{p.codigo_barras || '—'}</span> },
    { label: 'Estoque', render: (p) => (
      <span className={`font-bold text-sm ${p.estoque === 0 ? 'text-error' : p.estoque <= 5 ? 'text-amber-600' : 'text-on-surface'}`}>
        {p.estoque}
      </span>
    )},
    { label: 'Preço', render: (p) => (
      <span className="text-sm">{p.preco > 0 ? `R$ ${p.preco.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}` : '—'}</span>
    )},
    { label: 'Custo', render: (p) => (
      <span className="text-sm text-on-surface-variant">{p.preco_custo > 0 ? `R$ ${p.preco_custo.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}` : '—'}</span>
    )},
    { label: 'Status', render: (p) => (
      <span className={p.exibir_na_loja ? 'badge-success' : 'badge-neutral'}>
        {p.exibir_na_loja ? 'Ativo' : 'Oculto'}
      </span>
    )},
  ]

  return (
    <div className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-ambient">
      {/* Table header + search */}
      <div className="flex items-center justify-between px-6 py-4">
        <div>
          <h3 className="font-headline font-bold text-lg text-on-surface">
            Pré-visualização
          </h3>
          <p className="text-xs text-on-surface-variant">
            Exibindo {Math.min(filtered.length, 50)} de {filtered.length.toLocaleString('pt-BR')} itens
          </p>
        </div>
        <div className="relative">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">search</span>
          <input
            type="text"
            placeholder="Filtrar por nome, SKU ou EAN..."
            value={filtro}
            onChange={(e) => setFiltro(e.target.value)}
            className="pl-9 pr-4 py-2 text-sm bg-surface-container border border-outline-variant/20 rounded-full focus:outline-none focus:ring-2 focus:ring-primary/15 w-64 font-body"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-surface-container">
              {colunas.map((c) => (
                <th key={c.label} className="text-left px-6 py-3 text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/5">
            {filtered.slice(0, 50).map((p, i) => (
              <tr key={p._id ?? i} className="table-row-hover">
                {colunas.map((c) => (
                  <td key={c.label} className="px-6 py-3.5">
                    {c.render(p)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length > 50 && (
          <p className="text-center text-xs text-on-surface-variant py-4 bg-surface-container/50">
            + {(filtered.length - 50).toLocaleString('pt-BR')} itens adicionais — use o filtro para encontrar itens específicos
          </p>
        )}
        {filtered.length === 0 && (
          <div className="text-center py-12 text-on-surface-variant">
            <span className="material-symbols-outlined text-4xl opacity-30">search_off</span>
            <p className="mt-2 text-sm">Nenhum resultado para "{filtro}"</p>
          </div>
        )}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────
// Histórico de importações
// ─────────────────────────────────────────────────────────────
function HistoricoImportacoes({ importacoes }) {
  const tipoLabel = { produtos_site: 'Produtos (Site)', estoque_filial: 'Estoque (Filial)' }
  const tipoIcon = { produtos_site: 'shopping_bag', estoque_filial: 'inventory_2' }

  if (importacoes.length === 0) return null

  return (
    <div className="mt-8">
      <h3 className="font-headline font-bold text-base text-on-surface mb-3">Histórico recente</h3>
      <div className="space-y-2">
        {importacoes.slice(0, 5).map((imp) => (
          <div key={imp.id} className="flex items-center gap-4 px-5 py-3.5 bg-surface-container-lowest rounded-xl">
            <div className="w-9 h-9 rounded-lg bg-primary-fixed/20 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-primary text-[18px]">{tipoIcon[imp.tipo] ?? 'file_upload'}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-on-surface truncate">{imp.arquivo}</p>
              <p className="text-xs text-on-surface-variant">{tipoLabel[imp.tipo]} • {imp.total.toLocaleString('pt-BR')} itens</p>
            </div>
            <div className="text-right shrink-0">
              <span className="badge-success">Concluído</span>
              <p className="text-[10px] text-on-surface-variant mt-1">
                {new Date(imp.data).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────
// ImportacaoPage principal
// ─────────────────────────────────────────────────────────────
export function ImportacaoPage() {
  const {
    produtos,
    importacoes,
    importandoProdutos,
    importandoEstoque,
    erroProdutos,
    erroEstoque,
    importarProdutos,
    importarEstoque,
    limparProdutos,
  } = useDataStore()

  const [filtro, setFiltro] = useState('')
  const [abaAtiva, setAbaAtiva] = useState('produtos')

  const handleProdutosFile = async (file) => {
    try {
      await importarProdutos(file)
      setAbaAtiva('preview')
    } catch (e) {
      console.error(e)
    }
  }

  const handleEstoqueFile = async (file) => {
    try {
      await importarEstoque(file)
      setAbaAtiva('preview')
    } catch (e) {
      console.error(e)
    }
  }

  const produtosImportados = produtos.length > 0
  const estoqueImportado = importacoes.some((i) => i.tipo === 'estoque_filial')

  return (
    <AppLayout>
      {/* Page header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="font-headline font-extrabold text-3xl text-on-surface tracking-tight">
            Importar Dados
          </h1>
          <p className="text-on-surface-variant mt-1 font-body">
            Atualize seu catálogo e níveis de estoque em massa.
          </p>
        </div>
        {produtosImportados && (
          <button
            onClick={() => { if (confirm('Limpar todos os dados importados?')) limparProdutos() }}
            className="btn-secondary text-error hover:bg-error-container text-sm"
          >
            <span className="material-symbols-outlined text-[18px]">delete_sweep</span>
            Limpar dados
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 bg-surface-container p-1 rounded-xl w-fit">
        {[
          { key: 'produtos', label: 'Importar arquivos', icon: 'cloud_upload' },
          { key: 'preview', label: `Pré-visualização${produtos.length > 0 ? ` (${produtos.length.toLocaleString('pt-BR')})` : ''}`, icon: 'table_view' },
        ].map((t) => (
          <button
            key={t.key}
            onClick={() => setAbaAtiva(t.key)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
              abaAtiva === t.key
                ? 'bg-surface-container-lowest text-primary shadow-ambient font-semibold'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">{t.icon}</span>
            {t.label}
          </button>
        ))}
      </div>

      {/* ── Tab: Importar ── */}
      {abaAtiva === 'produtos' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: drop zones */}
          <div className="lg:col-span-2 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <DropZone
                tipo="Produtos (Site)"
                accept=".csv"
                icon="shopping_bag"
                onFile={handleProdutosFile}
                loading={importandoProdutos}
                done={produtosImportados}
                count={produtos.length}
                erro={erroProdutos}
              />
              <DropZone
                tipo="Estoque (Filial)"
                accept=".xlsx,.xls"
                icon="inventory_2"
                onFile={handleEstoqueFile}
                loading={importandoEstoque}
                done={estoqueImportado}
                count={importacoes.find((i) => i.tipo === 'estoque_filial')?.total ?? 0}
                erro={erroEstoque}
              />
            </div>

            {/* Cross-match status */}
            {produtosImportados && estoqueImportado && (
              <div className="flex items-center gap-3 px-5 py-4 bg-green-50 rounded-xl">
                <span className="material-symbols-outlined text-green-600 text-2xl">sync</span>
                <div>
                  <p className="text-sm font-bold text-green-700">Dados cruzados com sucesso!</p>
                  <p className="text-xs text-green-600/80">
                    Estoque atualizado nos produtos pelo código de barras (EAN).
                  </p>
                </div>
              </div>
            )}

            {/* Histórico */}
            <HistoricoImportacoes importacoes={importacoes} />
          </div>

          {/* Right: tips */}
          <div className="space-y-4">
            <div className="bg-surface-container-lowest rounded-2xl p-5">
              <p className="text-xs font-bold text-primary uppercase tracking-widest mb-3">Dica Pro</p>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Certifique-se de que os arquivos seguem o formato padrão:
              </p>
              <ul className="mt-3 space-y-2 text-sm text-on-surface-variant">
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-primary text-[16px] mt-0.5">check</span>
                  <span><strong>Produtos:</strong> exportado do Tiendanube (.csv, separador ponto-e-vírgula)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-primary text-[16px] mt-0.5">check</span>
                  <span><strong>Estoque:</strong> relatório gerado pelo sistema de armazém (.xlsx)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-amber-500 text-[16px] mt-0.5">warning</span>
                  <span>Importe <strong>Produtos</strong> primeiro, depois o <strong>Estoque</strong> para cruzamento automático.</span>
                </li>
              </ul>
            </div>

            <div className="bg-surface-container-lowest rounded-2xl p-5">
              <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3">Resumo atual</p>
              <div className="space-y-2">
                {[
                  { label: 'Produtos importados', value: produtos.length.toLocaleString('pt-BR'), icon: 'shopping_bag' },
                  { label: 'Com estoque', value: produtos.filter(p => p.estoque > 0).length.toLocaleString('pt-BR'), icon: 'check_circle' },
                  { label: 'Sem estoque', value: produtos.filter(p => p.estoque === 0).length.toLocaleString('pt-BR'), icon: 'error' },
                  { label: 'Estoque baixo (≤5)', value: produtos.filter(p => p.estoque > 0 && p.estoque <= 5).length.toLocaleString('pt-BR'), icon: 'warning' },
                ].map((stat) => (
                  <div key={stat.label} className="flex items-center justify-between py-1.5">
                    <span className="text-sm text-on-surface-variant">{stat.label}</span>
                    <span className="text-sm font-bold text-on-surface">{stat.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Tab: Preview ── */}
      {abaAtiva === 'preview' && (
        <>
          {produtos.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <span className="material-symbols-outlined text-5xl text-on-surface-variant/30">table_view</span>
              <p className="mt-4 text-on-surface-variant">Nenhum dado importado ainda.</p>
              <button
                onClick={() => setAbaAtiva('produtos')}
                className="btn-primary mt-6 px-8 py-3 text-sm"
              >
                <span className="material-symbols-outlined text-[18px]">cloud_upload</span>
                Importar agora
              </button>
            </div>
          ) : (
            <PreviewTable produtos={produtos} filtro={filtro} setFiltro={setFiltro} />
          )}
        </>
      )}
    </AppLayout>
  )
}
