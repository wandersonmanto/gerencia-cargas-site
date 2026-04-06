import { useNavigate } from 'react-router-dom'
import { AppLayout } from '../components/layout/AppLayout'
import { useDataStore } from '../store/dataStore'
import { exportarAtualizacaoSite, exportarImportacaoPDV, exportarImportacaoPDVComFrete } from '../lib/exporters'

function ExportCard({ icon, iconColorClass, title, description, buttonLabel, onClick, outlineButton = false, disabled = false }) {
  return (
    <div className="relative overflow-hidden bg-surface-container-lowest rounded-3xl p-6 shadow-ambient flex flex-col h-full border border-outline-variant/10">
      {/* Decoração superior direita (blob/círculo macio) */}
      <div className="absolute -top-12 -right-12 w-32 h-32 bg-surface-container-high/30 rounded-full blur-2xl pointer-events-none"></div>

      {/* Ícone Container */}
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 relative z-10 ${iconColorClass}`}>
        <span className="material-symbols-outlined text-[24px]">{icon}</span>
      </div>

      {/* Textos */}
      <div className="flex-1 relative z-10 mb-6">
        <h3 className="font-headline font-bold text-lg text-on-surface leading-snug mb-2">
          {title}
        </h3>
        <p className="font-body text-sm text-on-surface-variant leading-relaxed">
          {description}
        </p>
      </div>

      {/* Botão */}
      <div className="relative z-10 mt-auto">
        <button
          onClick={onClick}
          disabled={disabled}
          className={`w-full py-3.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all ${
            disabled 
              ? 'bg-surface-container text-on-surface-variant/50 cursor-not-allowed'
              : outlineButton
                ? 'border-2 border-primary text-primary hover:bg-primary/5 hover:border-primary/80'
                : 'btn-primary'
          }`}
        >
          <span className="material-symbols-outlined text-[20px]">table_view</span>
          {buttonLabel}
        </button>
      </div>
    </div>
  )
}

export function ProcessamentoPage() {
  const { produtos, tabelaFrete } = useDataStore()
  const hasData = produtos && produtos.length > 0

  const handleExportarSite = () => {
    if (!hasData) return alert('Importe os produtos e estoques primeiro!')
    exportarAtualizacaoSite(produtos)
  }

  const handleExportarPDV = () => {
    if (!hasData) return alert('Importe os produtos e estoques primeiro!')
    exportarImportacaoPDV(produtos)
  }

  const handleExportarPDVFrete = () => {
    if (!hasData) return alert('Importe os produtos e estoques primeiro!')
    if (!tabelaFrete || tabelaFrete.length === 0) return alert('Por favor, configure sua Tabela de Fretes primeiro!')
    exportarImportacaoPDVComFrete(produtos, tabelaFrete)
  }

  return (
    <AppLayout>
      {/* Header */}
      <div className="mb-10 max-w-3xl">
        <h1 className="font-headline font-extrabold text-[32px] text-on-surface tracking-tight mb-2">
          Processamento de Dados e Exportação
        </h1>
        <p className="font-body text-on-surface-variant text-[15px] leading-relaxed">
          Gerencie e execute fluxos de integração de dados entre canais de venda e ferramentas administrativas com precisão editorial.
        </p>
      </div>

      {/* Grid de Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        
        <ExportCard
          icon="sync_alt"
          iconColorClass="bg-primary-fixed/20 text-primary" // Azul/Primária
          title="Gerar Atualização de Estoque/Site"
          description="Sincronize inventário em tempo real com sua plataforma de e-commerce."
          buttonLabel="Exportar CSV"
          onClick={handleExportarSite}
          disabled={!hasData}
        />

        <ExportCard
          icon="point_of_sale"
          iconColorClass="bg-purple-100 text-purple-700" // Roxo
          title="Gerar Importação para PDV"
          description="Prepare pacotes de dados formatados para sistemas de frente de caixa."
          buttonLabel="Exportar XLSX"
          outlineButton={true}
          onClick={handleExportarPDV}
          disabled={!hasData}
        />

        <ExportCard
          icon="campaign"
          iconColorClass="bg-cyan-100 text-cyan-700" // Ciano/Azul claro
          title="Gerar Lista de Promoções Cadastradas"
          description="Relatório completo de campanhas ativas e agendadas para auditoria."
          buttonLabel="Exportar XLSX"
          onClick={() => {}} // TODO
          disabled={true}
        />

        <ExportCard
          icon="local_shipping"
          iconColorClass="bg-blue-100 text-blue-700" // Azul
          title="Gerar importação para PDV com frete"
          description="Exportação completa incluindo tabelas de frete e regras de entrega."
          buttonLabel="Exportar XLSX"
          onClick={handleExportarPDVFrete}
          disabled={!hasData}
        />

        <ExportCard
          icon="sell"
          iconColorClass="bg-indigo-100 text-indigo-700" // Indigo/Roxo
          title="Gerar Importação de promoção para o PDV"
          description="Sincronize campanhas promocionais e descontos diretamente com os terminais de venda."
          buttonLabel="Exportar XLSX"
          onClick={() => {}} // TODO
          disabled={true}
        />

      </div>
    </AppLayout>
  )
}
