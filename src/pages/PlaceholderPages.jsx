import { AppLayout } from '../components/layout/AppLayout'

function ComingSoonPage({ title, description, icon }) {
  return (
    <AppLayout>
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="w-20 h-20 rounded-2xl bg-primary-fixed flex items-center justify-center mb-6">
          <span className="material-symbols-outlined text-primary text-4xl">{icon}</span>
        </div>
        <h1 className="font-headline font-extrabold text-3xl text-on-surface mb-3">{title}</h1>
        <p className="text-on-surface-variant font-body max-w-md">{description}</p>
        <div className="mt-8 px-4 py-2 bg-surface-container rounded-full">
          <span className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Em desenvolvimento</span>
        </div>
      </div>
    </AppLayout>
  )
}

export function DashboardPage() {
  return (
    <ComingSoonPage
      title="Dashboard"
      description="Visão geral de KPIs, vendas e desempenho das filiais."
      icon="dashboard"
    />
  )
}

export function ProdutosPage() {
  return (
    <ComingSoonPage
      title="Produtos e Inventário"
      description="Gerencie seu catálogo, níveis de estoque e preços em todos os canais."
      icon="shopping_bag"
    />
  )
}

export function AuditoriaPage() {
  return (
    <ComingSoonPage
      title="Auditoria de Estoque"
      description="Conciliação automática entre estoque físico e catálogo digital."
      icon="inventory_2"
    />
  )
}

export function ImportacaoPage() {
  return (
    <ComingSoonPage
      title="Importar Dados"
      description="Atualize seu catálogo de produtos e níveis de estoque em massa."
      icon="cloud_upload"
    />
  )
}

export function PromocoesPage() {
  return (
    <ComingSoonPage
      title="Promoções"
      description="Crie e gerencie campanhas sazonais e descontos de produtos."
      icon="sell"
    />
  )
}

export function ProcessamentoPage() {
  return (
    <ComingSoonPage
      title="Processamento de Dados"
      description="Gerencie fluxos de integração de dados entre canais de venda."
      icon="analytics"
    />
  )
}
