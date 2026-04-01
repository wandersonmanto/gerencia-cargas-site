import { useMemo, useState } from 'react'
import { AppLayout } from '../components/layout/AppLayout'
import { useDataStore } from '../store/dataStore'

export function AuditoriaPage() {
  const getProdutosNaoCadastrados = useDataStore((s) => s.getProdutosNaoCadastrados)
  const [busca, setBusca] = useState('')
  const [departamentoFiltro, setDepartamentoFiltro] = useState('')
  const [secaoFiltro, setSecaoFiltro] = useState('')
  const [pagina, setPagina] = useState(1)
  const POR_PAGINA = 50

  const itens = useMemo(() => getProdutosNaoCadastrados(), [getProdutosNaoCadastrados])

  const departamentos = useMemo(() => {
    const set = new Set()
    itens.forEach((p) => { if (p.departamento) set.add(p.departamento) })
    return Array.from(set).sort()
  }, [itens])

  const secoes = useMemo(() => {
    const set = new Set()
    itens.forEach((p) => { 
      // Only show sections that belong to the active department if one is selected
      if (p.secao && (!departamentoFiltro || p.departamento === departamentoFiltro)) {
         set.add(p.secao) 
      }
    })
    return Array.from(set).sort()
  }, [itens, departamentoFiltro])

  const itensFiltrados = useMemo(() => {
    let lista = [...itens]
    
    if (departamentoFiltro) {
       lista = lista.filter(p => p.departamento === departamentoFiltro)
    }
    
    if (secaoFiltro) {
       lista = lista.filter(p => p.secao === secaoFiltro)
    }
    
    if (busca.trim()) {
      const q = busca.toLowerCase()
      lista = lista.filter(
        (p) =>
          p.nome?.toLowerCase().includes(q) ||
          p.sku?.toLowerCase().includes(q) ||
          p.codigo_barras?.toLowerCase().includes(q)
      )
    }
    return lista
  }, [itens, busca, departamentoFiltro, secaoFiltro])

  const totalPaginas = Math.ceil(itensFiltrados.length / POR_PAGINA)
  const paginaAtual = itensFiltrados.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA)

  const handleDepartamentoChange = (e) => {
    setDepartamentoFiltro(e.target.value)
    setSecaoFiltro('') // reset secao
    setPagina(1)
  }

  return (
    <AppLayout>
      {/* Editorial Header */}
      <div className="mb-10">
        <nav className="flex gap-2 text-xs font-medium text-outline uppercase tracking-widest mb-2">
          <span>Catálogo</span>
          <span>/</span>
          <span className="text-primary">Auditoria de Estoque</span>
        </nav>
        <h1 className="text-4xl font-extrabold font-headline text-on-surface tracking-tight">Cadastro de Produtos</h1>
        <p className="text-on-surface-variant font-body mt-2 max-w-2xl leading-relaxed">
          Conciliação automática entre estoque físico e catálogo digital. Identifique itens parados no depósito que 
          ainda não foram publicados no seu e-commerce.
        </p>
      </div>

      {/* Metric Bento Cards (Tonal Layering) */}
      <div className="grid grid-cols-1 gap-6 mb-10 max-w-md">
        <div className="bg-surface-container-lowest rounded-2xl p-6 flex flex-col justify-between h-40 group hover:bg-primary-fixed/20 transition-all duration-300 shadow-ambient">
          <div className="flex justify-between items-start">
            <span className="material-symbols-outlined text-primary text-3xl p-2 bg-primary-fixed/50 rounded-xl">inventory</span>
            <span className="text-xs font-bold text-primary bg-primary-fixed/50 px-2 py-1 rounded-full uppercase tracking-wider">Crítico</span>
          </div>
          <div>
            <p className="text-sm font-medium text-on-surface-variant mb-1 font-body">Itens Não Cadastrados</p>
            <h3 className="text-4xl font-black font-headline text-on-surface">
              {itens.length.toLocaleString('pt-BR')} <span className="text-sm font-normal text-on-surface-variant font-body">unidades</span>
            </h3>
          </div>
        </div>
      </div>

      {/* Table Filters & Actions */}
      <div className="bg-surface-container p-6 rounded-t-2xl flex flex-wrap items-center gap-4">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4 flex-1">
          <span className="text-sm font-bold text-on-surface uppercase tracking-wider hidden xl:block">Filtrar:</span>
          
          <div className="relative w-full md:w-64">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-sm">search</span>
            <input 
              value={busca}
              onChange={(e) => { setBusca(e.target.value); setPagina(1); }}
              type="text" 
              placeholder="Buscar SKU, EAN ou Nome..." 
              className="w-full pl-9 pr-4 py-2 bg-surface-container-lowest border border-outline-variant/20 rounded-full text-sm font-body focus:ring-2 focus:ring-primary/20 placeholder:text-outline/50 transition-all"
            />
          </div>

          <div className="relative w-full md:w-48">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px] pointer-events-none">category</span>
            <select
              value={departamentoFiltro}
              onChange={handleDepartamentoChange}
              className="w-full pl-9 pr-8 py-2 bg-surface-container-lowest border border-outline-variant/20 rounded-full text-sm font-body text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20 appearance-none cursor-pointer transition-all"
            >
              <option value="">Departamento (Todos)</option>
              {departamentos.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
            <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline text-[18px] pointer-events-none">expand_more</span>
          </div>

          <div className="relative w-full md:w-48">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px] pointer-events-none">label</span>
            <select
              value={secaoFiltro}
              onChange={(e) => { setSecaoFiltro(e.target.value); setPagina(1) }}
              className="w-full pl-9 pr-8 py-2 bg-surface-container-lowest border border-outline-variant/20 rounded-full text-sm font-body text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20 appearance-none cursor-pointer transition-all"
            >
              <option value="">Seção (Todas)</option>
              {secoes.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline text-[18px] pointer-events-none">expand_more</span>
          </div>

          {(busca || departamentoFiltro || secaoFiltro) && (
            <button
              onClick={() => { setBusca(''); setDepartamentoFiltro(''); setSecaoFiltro(''); setPagina(1) }}
              className="text-primary text-xs font-bold hover:underline"
            >
              Limpar
            </button>
          )}
        </div>

        <div className="flex items-center gap-3 w-full lg:w-auto mt-2 lg:mt-0">
          <button className="bg-primary text-on-primary px-6 py-2.5 rounded-full font-bold flex items-center justify-center gap-2 text-sm hover:brightness-110 transition-all shadow-lg shadow-primary/20 w-full lg:w-auto">
            <span className="material-symbols-outlined text-sm">download</span>
            Exportar Auditoria
          </button>
        </div>
      </div>

      {/* Audit Table */}
      <div className="bg-surface-container-lowest rounded-b-2xl overflow-hidden shadow-ambient mb-8">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container/50 text-xs font-bold text-on-surface-variant uppercase tracking-widest">
                <th className="px-6 py-5 whitespace-nowrap">SKU / EAN</th>
                <th className="px-6 py-5">Descrição do Produto (Estoque)</th>
                <th className="px-6 py-5 text-right">Quantidade</th>
                <th className="px-6 py-5 text-right">Custo Unitário</th>
                <th className="px-6 py-5 text-right">Valor Total</th>
                <th className="px-6 py-5 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container/30">
              {paginaAtual.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-on-surface-variant font-body">
                    {itens.length === 0 
                      ? "Nenhum item divergente. Seu catálogo está 100% sincronizado com o estoque!" 
                      : "Nenhum item encontrado para sua busca."}
                  </td>
                </tr>
              ) : (
                paginaAtual.map((item, index) => (
                  <tr key={index} className="group hover:bg-primary-fixed/10 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1">
                        <span className="font-mono text-xs font-bold text-primary">{item.sku || 'N/A'}</span>
                        <span className="font-mono text-[10px] text-on-surface-variant bg-surface-container px-2 py-0.5 rounded w-fit">{item.codigo_barras || 'Sem EAN'}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded bg-surface-container flex items-center justify-center text-outline/50">
                            <span className="material-symbols-outlined text-xl">imagesmode</span>
                        </div>
                        <span className="font-medium text-on-surface text-sm max-w-sm truncate" title={item.nome}>
                          {item.nome}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="px-2.5 py-1 bg-error-container text-on-error-container rounded-md text-xs font-bold">
                        {item.quantidade} un.
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right text-on-surface-variant font-medium text-sm">
                      R$ {item.custo_unitario.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="px-6 py-4 text-right font-bold text-on-surface text-sm">
                      R$ {item.valor_total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="flex items-center gap-1 ml-auto bg-primary-container/10 text-primary-container hover:bg-primary-container hover:text-white px-4 py-2 rounded-full text-xs font-bold transition-all">
                        <span className="material-symbols-outlined text-sm">add</span>
                        Cadastrar no Site
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination Footer */}
      {totalPaginas > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-2 mb-10">
          <p className="text-xs font-medium text-on-surface-variant italic">
            Mostrando página {pagina} de {totalPaginas}
          </p>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setPagina(Math.max(1, pagina - 1))}
              disabled={pagina === 1}
              className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:bg-primary-fixed/30 transition-colors disabled:opacity-50"
            >
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <div className="flex items-center gap-1">
              <span className="w-8 h-8 flex items-center justify-center rounded-full bg-primary text-on-primary text-xs font-bold">
                {pagina}
              </span>
            </div>
            <button 
              onClick={() => setPagina(Math.min(totalPaginas, pagina + 1))}
              disabled={pagina === totalPaginas}
              className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:bg-primary-fixed/30 transition-colors disabled:opacity-50"
            >
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
      )}
    </AppLayout>
  )
}
