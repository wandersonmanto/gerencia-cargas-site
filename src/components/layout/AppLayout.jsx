import { Sidebar } from './Sidebar'
import { TopBar } from './TopBar'

export function AppLayout({ children, topBarTitle, topBarSubtitle }) {
  return (
    <div className="min-h-screen bg-surface">
      <Sidebar />
      <TopBar title={topBarTitle} subtitle={topBarSubtitle} />
      <main className="ml-64 pt-20 pb-12 px-10 min-h-screen">
        {children}
      </main>
    </div>
  )
}
