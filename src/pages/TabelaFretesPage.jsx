import { useState } from 'react'
import { AppLayout } from '../components/layout/AppLayout'
import { useDataStore } from '../store/dataStore'

export function TabelaFretesPage() {
  const { tabelaFrete, setTabelaFrete } = useDataStore()
  
  // Usamos um estado local para facilitar edições antes de salvar, ou editamos direto na store.
  // Criar uma cópia local permite um botão "Salvar Alterações".
  const [faixas, setFaixas] = useState([...tabelaFrete])
  const [salvo, setSalvo] = useState(false)

  const handleAdd = () => {
    const newId = faixas.length > 0 ? Math.max(...faixas.map(f => f.id)) + 1 : 1
    const lastFaixa = faixas.length > 0 ? faixas[faixas.length - 1] : null
    
    setFaixas([
      ...faixas,
      {
        id: newId,
        min: lastFaixa ? lastFaixa.max + 0.01 : 0,
        max: lastFaixa ? lastFaixa.max + 100 : 100,
        frete: 0,
        pctFaixa1: 0,
        pctFaixa2: 0,
      }
    ])
    setSalvo(false)
  }

  const handleRemove = (id) => {
    setFaixas(faixas.filter(f => f.id !== id))
    setSalvo(false)
  }

  const handleChange = (id, field, value) => {
    setFaixas(faixas.map(f => {
      if (f.id === id) {
        return { ...f, [field]: Number(value) }
      }
      return f
    }))
    setSalvo(false)
  }

  const handleSave = () => {
    // Ordenar pelo valor min antes de salvar para evitar inconsistências
    const faixasFormatadas = [...faixas].sort((a, b) => a.min - b.min)
    setFaixas(faixasFormatadas)
    setTabelaFrete(faixasFormatadas)
    setSalvo(true)
    setTimeout(() => setSalvo(false), 3000)
  }

  return (
    <AppLayout>
      <div className="max-w-5xl">
        <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="font-headline font-extrabold text-[32px] text-on-surface tracking-tight mb-2">
              Tabela de Fretes e Comissões
            </h1>
            <p className="font-body text-on-surface-variant text-[15px] leading-relaxed">
              Configure as faixas de preço para cálculo automático de frete na exportação do PDV.
            </p>
          </div>
          
          <button 
            onClick={handleSave}
            className="btn-primary flex items-center gap-2 py-3 px-6 rounded-xl font-bold shadow-md hover:shadow-lg transition-all"
          >
            <span className="material-symbols-outlined text-[20px]">save</span>
            {salvo ? 'Salvo!' : 'Salvar Alterações'}
          </button>
        </div>

        <div className="bg-surface-container-lowest rounded-3xl shadow-ambient border border-outline-variant/10 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low text-on-surface-variant text-sm font-bold uppercase tracking-wider">
                  <th className="p-4 pl-6 border-b border-outline-variant/20">De (R$)</th>
                  <th className="p-4 border-b border-outline-variant/20">Até (R$)</th>
                  <th className="p-4 border-b border-outline-variant/20">Frete (R$)</th>
                  <th className="p-4 border-b border-outline-variant/20">% Primeira Faixa</th>
                  <th className="p-4 border-b border-outline-variant/20">% Segunda Faixa</th>
                  <th className="p-4 pr-6 border-b border-outline-variant/20 text-center">Ações</th>
                </tr>
              </thead>
              <tbody>
                {faixas.map((faixa, index) => (
                  <tr key={faixa.id} className="border-b border-outline-variant/10 hover:bg-surface-container-lowest/50 transition-colors">
                    <td className="p-4 pl-6">
                      <div className="flex items-center gap-2">
                        <span className="text-on-surface-variant">R$</span>
                        <input 
                          type="number" 
                          step="0.01"
                          value={faixa.min} 
                          onChange={(e) => handleChange(faixa.id, 'min', e.target.value)}
                          className="w-24 bg-surface-container/50 border border-outline-variant/30 rounded-lg px-3 py-2 text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                        />
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <span className="text-on-surface-variant">R$</span>
                        <input 
                          type="number" 
                          step="0.01"
                          value={faixa.max} 
                          onChange={(e) => handleChange(faixa.id, 'max', e.target.value)}
                          className="w-24 bg-surface-container/50 border border-outline-variant/30 rounded-lg px-3 py-2 text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                        />
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <span className="text-on-surface-variant">R$</span>
                        <input 
                          type="number" 
                          step="0.01"
                          value={faixa.frete} 
                          onChange={(e) => handleChange(faixa.id, 'frete', e.target.value)}
                          className="w-24 bg-surface-container/50 border border-outline-variant/30 rounded-lg px-3 py-2 text-on-surface font-semibold focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                        />
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <input 
                          type="number" 
                          step="0.1"
                          value={faixa.pctFaixa1} 
                          onChange={(e) => handleChange(faixa.id, 'pctFaixa1', e.target.value)}
                          className="w-20 bg-surface-container/50 border border-outline-variant/30 rounded-lg px-3 py-2 text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-right"
                        />
                        <span className="text-on-surface-variant">%</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <input 
                          type="number" 
                          step="0.1"
                          value={faixa.pctFaixa2} 
                          onChange={(e) => handleChange(faixa.id, 'pctFaixa2', e.target.value)}
                          className="w-20 bg-surface-container/50 border border-outline-variant/30 rounded-lg px-3 py-2 text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-right"
                        />
                        <span className="text-on-surface-variant">%</span>
                      </div>
                    </td>
                    <td className="p-4 pr-6 text-center">
                      <button 
                        onClick={() => handleRemove(faixa.id)}
                        className="w-10 h-10 rounded-full flex items-center justify-center text-error hover:bg-error/10 transition-colors"
                        title="Remover Faixa"
                      >
                        <span className="material-symbols-outlined">delete</span>
                      </button>
                    </td>
                  </tr>
                ))}

                {faixas.length === 0 && (
                  <tr>
                    <td colSpan="6" className="p-8 text-center text-on-surface-variant">
                      Nenhuma faixa configurada. Adicione uma faixa abaixo.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          
          <div className="p-4 bg-surface-container-low border-t border-outline-variant/10">
            <button 
              onClick={handleAdd}
              className="font-bold text-sm text-primary hover:text-primary-dark flex items-center gap-2 py-2 px-4 rounded-lg hover:bg-primary/5 transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">add</span>
              Adicionar Nova Faixa
            </button>
          </div>
        </div>

        <div className="mt-6 p-4 bg-secondary-container/30 text-secondary-onContainer rounded-2xl flex gap-3 text-sm">
          <span className="material-symbols-outlined text-secondary">info</span>
          <p>
            O preço do produto é avaliado contra as faixas acima (<strong>De</strong> e <strong>Até</strong>). 
            A primeira faixa em que o preço se enquadrar (Preço &ge; De e Preço &le; Até) será utilizada para aplicar o custo extra do Frete na Exportação.
          </p>
        </div>
      </div>
    </AppLayout>
  )
}
