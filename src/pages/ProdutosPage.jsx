import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppLayout } from '../components/layout/AppLayout'
import { useDataStore } from '../store/dataStore'

// ─────────────────────────────────────────────────────────────
// KPI Card
// ─────────────────────────────────────────────────────────────
function KpiCard({ label, value, icon, color = 'primary', onClick, active }) {
  const colorMap = {
    primary: 'text-primary bg-primary-fixed/30',
    error: 'text-error bg-error-container',
    warning: 'text-amber-600 bg-amber-100',
    success: 'text-green-600 bg-green-100',
    neutral: 'text-on-surface-variant bg-surface-container',
  }
  return (
    <button
      onClick={onClick}
      className={`flex flex-col gap-3 p-5 rounded-2xl text-left transition-all duration-200 w-full
        ${active ? 'ring-2 ring-primary bg-primary-fixed/10 shadow-ambient' : 'bg-surface-container-lowest hover:bg-surface-container shadow-ambient'}
      `}
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colorMap[color]}`}>
        <span className="material-symbols-outlined text-[20px]">{icon}</span>
      </div>
      <div>
        <p className="text-2xl font-headline font-black text-on-surface">{value}</p>
        <p className="text-xs text-on-surface-variant mt-0.5 font-body">{label}</p>
      </div>
    </button>
  )
}

// ─────────────────────────────────────────────────────────────
// Stock toggle segmented control
// ─────────────────────────────────────────────────────────────
function StockToggle({ value, onChange }) {
  const options = [
    { key: 'todos', label: 'Todos', icon: 'grid_view' },
    { key: 'com_estoque', label: 'Com estoque', icon: 'check_circle' },
    { key: 'sem_estoque', label: 'Sem estoque', icon: 'error' },
    { key: 'baixo', label: 'Estoque baixo', icon: 'warning' },
  ]
  return (
    <div className="flex gap-1 bg-surface-container p-1 rounded-xl">
      {options.map((o) => (
        <button
          key={o.key}
          onClick={() => onChange(o.key)}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap
            ${value === o.key
              ? 'bg-surface-container-lowest text-primary shadow-ambient font-semibold'
              : 'text-on-surface-variant hover:text-on-surface'
            }`}
        >
          <span className="material-symbols-outlined text-[16px]">{o.icon}</span>
          {o.label}
        </button>
      ))}
    </div>
  )
}

// ─────────────────────────────────────────────────────────────
// Main ProdutosPage
// ─────────────────────────────────────────────────────────────
export function ProdutosPage() {
  const { produtos } = useDataStore()
  const navigate = useNavigate()

  const [busca, setBusca] = useState('')
  const [categoriaFiltro, setCategoriaFiltro] = useState('')
  const [estoqueFiltro, setEstoqueFiltro] = useState('todos')
  const [pagina, setPagina] = useState(1)
  const [ordenacao, setOrdenacao] = useState({ campo: 'nome', dir: 'asc' })
  const POR_PAGINA = 50

  // Derivar categorias únicas
  const categorias = useMemo(() => {
    const set = new Set()
    produtos.forEach((p) => {
      if (p.categorias) {
        // Pega o primeiro nível da hierarquia (ex: "Eletrodomésticos > Fogão" → "Eletrodomésticos")
        const top = p.categorias.split('>')[0].trim()
        if (top) set.add(top)
      }
    })
    return Array.from(set).sort()
  }, [produtos])

  // KPIs
  const kpis = useMemo(() => ({
    total: produtos.length,
    com_estoque: produtos.filter((p) => p.estoque > 0).length,
    sem_estoque: produtos.filter((p) => p.estoque === 0).length,
    baixo: produtos.filter((p) => p.estoque > 0 && p.estoque <= 5).length,
  }), [produtos])

  // Filtros + ordenação
  const produtosFiltrados = useMemo(() => {
    let lista = [...produtos]

    // Filtro de texto
    if (busca.trim()) {
      const q = busca.toLowerCase()
      lista = lista.filter(
        (p) =>
          p.nome?.toLowerCase().includes(q) ||
          p.codigo_barras?.includes(q) ||
          p.sku?.toLowerCase().includes(q)
      )
    }

    // Filtro de categoria
    if (categoriaFiltro) {
      lista = lista.filter((p) => p.categorias?.startsWith(categoriaFiltro))
    }

    // Filtro de estoque
    if (estoqueFiltro === 'com_estoque') lista = lista.filter((p) => p.estoque > 0)
    else if (estoqueFiltro === 'sem_estoque') lista = lista.filter((p) => p.estoque === 0)
    else if (estoqueFiltro === 'baixo') lista = lista.filter((p) => p.estoque > 0 && p.estoque <= 5)

    // Ordenação
    lista.sort((a, b) => {
      let va = a[ordenacao.campo] ?? ''
      let vb = b[ordenacao.campo] ?? ''
      if (typeof va === 'string') va = va.toLowerCase()
      if (typeof vb === 'string') vb = vb.toLowerCase()
      if (va < vb) return ordenacao.dir === 'asc' ? -1 : 1
      if (va > vb) return ordenacao.dir === 'asc' ? 1 : -1
      return 0
    })

    return lista
  }, [produtos, busca, categoriaFiltro, estoqueFiltro, ordenacao])

  const totalPaginas = Math.ceil(produtosFiltrados.length / POR_PAGINA)
  const paginaAtual = produtosFiltrados.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA)

  const handleSort = (campo) => {
    setOrdenacao((prev) =>
      prev.campo === campo ? { campo, dir: prev.dir === 'asc' ? 'desc' : 'asc' } : { campo, dir: 'asc' }
    )
    setPagina(1)
  }

  const handleFiltroChange = (fn) => {
    fn()
    setPagina(1)
  }

  const SortIcon = ({ campo }) => {
    if (ordenacao.campo !== campo) return <span className="material-symbols-outlined text-[14px] opacity-30">unfold_more</span>
    return (
      <span className="material-symbols-outlined text-[14px] text-primary">
        {ordenacao.dir === 'asc' ? 'arrow_upward' : 'arrow_downward'}
      </span>
    )
  }

  // Se não há dados
  if (produtos.length === 0) {
    return (
      <AppLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
          <div className="w-20 h-20 rounded-2xl bg-primary-fixed/20 flex items-center justify-center mb-6">
            <span className="material-symbols-outlined text-primary text-4xl">shopping_bag</span>
          </div>
          <h1 className="font-headline font-extrabold text-3xl text-on-surface mb-3">Nenhum produto importado</h1>
          <p className="text-on-surface-variant max-w-sm font-body">
            Importe o arquivo CSV do Tiendanube para visualizar e gerenciar seus produtos aqui.
          </p>
          <button
            onClick={() => navigate('/importacao')}
            className="btn-primary mt-8 px-8 py-3.5"
          >
            <span className="material-symbols-outlined text-[18px]">cloud_upload</span>
            Ir para Importação
          </button>
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="font-headline font-extrabold text-3xl text-on-surface tracking-tight">
            Produtos e Inventário
          </h1>
          <p className="text-on-surface-variant mt-1 font-body">
            Gerencie seu catálogo, níveis de estoque e preços em todos os canais.
          </p>
        </div>
      </div>

      {/* KPI Cards — clicáveis para filtrar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <KpiCard
          label="Total de Produtos"
          value={kpis.total.toLocaleString('pt-BR')}
          icon="shopping_bag"
          color="primary"
          onClick={() => handleFiltroChange(() => setEstoqueFiltro('todos'))}
          active={estoqueFiltro === 'todos' && !categoriaFiltro && !busca}
        />
        <KpiCard
          label="Com Estoque"
          value={kpis.com_estoque.toLocaleString('pt-BR')}
          icon="check_circle"
          color="success"
          onClick={() => handleFiltroChange(() => setEstoqueFiltro('com_estoque'))}
          active={estoqueFiltro === 'com_estoque'}
        />
        <KpiCard
          label="Sem Estoque"
          value={kpis.sem_estoque.toLocaleString('pt-BR')}
          icon="error"
          color="error"
          onClick={() => handleFiltroChange(() => setEstoqueFiltro('sem_estoque'))}
          active={estoqueFiltro === 'sem_estoque'}
        />
        <KpiCard
          label="Estoque Baixo (≤5)"
          value={kpis.baixo.toLocaleString('pt-BR')}
          icon="warning"
          color="warning"
          onClick={() => handleFiltroChange(() => setEstoqueFiltro('baixo'))}
          active={estoqueFiltro === 'baixo'}
        />
      </div>

      {/* Filters bar */}
      <div className="flex flex-col lg:flex-row gap-3 mb-6">
        {/* Busca */}
        <div className="relative flex-1 max-w-sm">
          <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-outline text-[20px] pointer-events-none">search</span>
          <input
            type="text"
            placeholder="Buscar por nome, SKU ou EAN..."
            value={busca}
            onChange={(e) => handleFiltroChange(() => setBusca(e.target.value))}
            className="w-full pl-11 pr-4 py-2.5 bg-surface-container-lowest border border-outline-variant/20 rounded-full text-sm font-body text-on-surface placeholder:text-outline/50 focus:outline-none focus:ring-2 focus:ring-primary/15 transition-all"
          />
          {busca && (
            <button
              onClick={() => handleFiltroChange(() => setBusca(''))}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          )}
        </div>

        {/* Categoria select */}
        <div className="relative">
          <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-outline text-[18px] pointer-events-none">category</span>
          <select
            value={categoriaFiltro}
            onChange={(e) => handleFiltroChange(() => setCategoriaFiltro(e.target.value))}
            className="pl-10 pr-10 py-2.5 bg-surface-container-lowest border border-outline-variant/20 rounded-full text-sm font-body text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/15 appearance-none cursor-pointer min-w-[200px] transition-all"
          >
            <option value="">Todas as categorias</option>
            {categorias.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <span className="material-symbols-outlined absolute right-3.5 top-1/2 -translate-y-1/2 text-outline text-[18px] pointer-events-none">expand_more</span>
        </div>

        {/* Stock segmented toggle */}
        <div className="lg:ml-auto">
          <StockToggle value={estoqueFiltro} onChange={(v) => handleFiltroChange(() => setEstoqueFiltro(v))} />
        </div>
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm text-on-surface-variant font-body">
          {produtosFiltrados.length > 0
            ? `${(pagina - 1) * POR_PAGINA + 1}–${Math.min(pagina * POR_PAGINA, produtosFiltrados.length)} de ${produtosFiltrados.length.toLocaleString('pt-BR')} produtos`
            : 'Nenhum produto encontrado'}
          {(busca || categoriaFiltro || estoqueFiltro !== 'todos') && (
            <button
              onClick={() => handleFiltroChange(() => { setBusca(''); setCategoriaFiltro(''); setEstoqueFiltro('todos') })}
              className="ml-3 text-primary text-xs font-bold hover:underline"
            >
              Limpar filtros
            </button>
          )}
        </p>
      </div>

      {/* Table */}
      <div className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-ambient">
        {produtosFiltrados.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <span className="material-symbols-outlined text-5xl text-on-surface-variant/30">search_off</span>
            <p className="mt-3 text-on-surface-variant font-body">Nenhum produto encontrado para esses filtros.</p>
            <button
              onClick={() => handleFiltroChange(() => { setBusca(''); setCategoriaFiltro(''); setEstoqueFiltro('todos') })}
              className="mt-4 text-primary text-sm font-bold hover:underline"
            >
              Limpar todos os filtros
            </button>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-surface-container">
                    {[
                      { label: 'Produto', campo: 'nome', className: 'w-[35%]' },
                      { label: 'SKU', campo: 'sku', className: 'w-[14%]' },
                      { label: 'EAN', campo: 'codigo_barras', className: 'w-[12%]' },
                      { label: 'Estoque', campo: 'estoque', className: 'w-[9%] text-right' },
                      { label: 'Preço', campo: 'preco', className: 'w-[11%] text-right' },
                      { label: 'Custo', campo: 'preco_custo', className: 'w-[11%] text-right' },
                      { label: 'Status', campo: 'exibir_na_loja', className: 'w-[8%] text-center' },
                    ].map(({ label, campo, className }) => (
                      <th
                        key={campo}
                        onClick={() => handleSort(campo)}
                        className={`px-5 py-3.5 text-left text-[11px] font-bold uppercase tracking-wider text-on-surface-variant cursor-pointer hover:text-on-surface transition-colors select-none ${className}`}
                      >
                        <span className="inline-flex items-center gap-1">
                          {label} <SortIcon campo={campo} />
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {paginaAtual.map((p, i) => (
                    <tr key={p._id ?? i} className="table-row-hover border-t border-outline-variant/5">
                      {/* Produto */}
                      <td className="px-5 py-3.5">
                        <p className="font-medium text-on-surface leading-snug">{p.nome}</p>
                        {p.categorias && (
                          <p className="text-[11px] text-on-surface-variant mt-0.5">{p.categorias}</p>
                        )}
                        {(p.variacao1_valor || p.variacao2_valor) && (
                          <p className="text-[11px] text-primary/70 mt-0.5">
                            {[p.variacao1_valor, p.variacao2_valor, p.variacao3_valor].filter(Boolean).join(' · ')}
                          </p>
                        )}
                      </td>
                      {/* SKU */}
                      <td className="px-5 py-3.5">
                        {p.sku ? (
                          <span className="font-mono text-[11px] bg-surface-container px-2 py-1 rounded">
                            {p.sku}
                          </span>
                        ) : <span className="text-outline/40">—</span>}
                      </td>
                      {/* EAN */}
                      <td className="px-5 py-3.5 font-mono text-xs text-on-surface-variant">
                        {p.codigo_barras || <span className="text-outline/40">—</span>}
                      </td>
                      {/* Estoque */}
                      <td className="px-5 py-3.5 text-right">
                        <span className={`font-bold text-base ${
                          p.estoque === 0 ? 'text-error' :
                          p.estoque <= 5 ? 'text-amber-600' :
                          'text-on-surface'
                        }`}>
                          {p.estoque}
                        </span>
                        {p.estoque === 0 && (
                          <p className="text-[10px] font-bold text-error/70 uppercase tracking-wide">Esgotado</p>
                        )}
                        {p.estoque > 0 && p.estoque <= 5 && (
                          <p className="text-[10px] font-bold text-amber-600/80 uppercase tracking-wide">Baixo</p>
                        )}
                      </td>
                      {/* Preço */}
                      <td className="px-5 py-3.5 text-right text-sm font-medium">
                        {p.preco > 0
                          ? `R$ ${p.preco.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`
                          : <span className="text-outline/40">—</span>}
                      </td>
                      {/* Custo */}
                      <td className="px-5 py-3.5 text-right text-sm text-on-surface-variant">
                        {p.preco_custo > 0
                          ? `R$ ${p.preco_custo.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`
                          : <span className="text-outline/40">—</span>}
                      </td>
                      {/* Status */}
                      <td className="px-5 py-3.5 text-center">
                        <span className={p.exibir_na_loja ? 'badge-success' : 'badge-neutral'}>
                          {p.exibir_na_loja ? 'Ativo' : 'Oculto'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPaginas > 1 && (
              <div className="flex items-center justify-between px-5 py-4 border-t border-outline-variant/10">
                <p className="text-xs text-on-surface-variant font-body">
                  Página {pagina} de {totalPaginas}
                </p>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setPagina(1)}
                    disabled={pagina === 1}
                    className="p-2 rounded-lg hover:bg-surface-container disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]">first_page</span>
                  </button>
                  <button
                    onClick={() => setPagina((p) => Math.max(1, p - 1))}
                    disabled={pagina === 1}
                    className="p-2 rounded-lg hover:bg-surface-container disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]">chevron_left</span>
                  </button>

                  {/* Page numbers */}
                  {Array.from({ length: Math.min(5, totalPaginas) }, (_, i) => {
                    let page
                    if (totalPaginas <= 5) page = i + 1
                    else if (pagina <= 3) page = i + 1
                    else if (pagina >= totalPaginas - 2) page = totalPaginas - 4 + i
                    else page = pagina - 2 + i
                    return (
                      <button
                        key={page}
                        onClick={() => setPagina(page)}
                        className={`w-9 h-9 rounded-lg text-sm font-medium transition-all ${
                          page === pagina
                            ? 'bg-primary text-white font-bold'
                            : 'hover:bg-surface-container text-on-surface-variant'
                        }`}
                      >
                        {page}
                      </button>
                    )
                  })}

                  <button
                    onClick={() => setPagina((p) => Math.min(totalPaginas, p + 1))}
                    disabled={pagina === totalPaginas}
                    className="p-2 rounded-lg hover:bg-surface-container disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]">chevron_right</span>
                  </button>
                  <button
                    onClick={() => setPagina(totalPaginas)}
                    disabled={pagina === totalPaginas}
                    className="p-2 rounded-lg hover:bg-surface-container disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]">last_page</span>
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </AppLayout>
  )
}
