import { NavLink, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'

const navItems = [
  { to: '/dashboard', icon: 'dashboard', label: 'Dashboard' },
  { to: '/importacao', icon: 'cloud_upload', label: 'Importação' },
  { to: '/produtos', icon: 'shopping_bag', label: 'Produtos' },
  { to: '/auditoria', icon: 'inventory_2', label: 'Auditoria' },
  { to: '/promocoes', icon: 'sell', label: 'Promoções' },
  { to: '/processamento', icon: 'analytics', label: 'Processamento' },
  { to: '/fretes', icon: 'local_shipping', label: 'Tabela Fretes' },
]

export function Sidebar() {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  const getInitials = (name, email) => {
    if (name) return name.charAt(0).toUpperCase()
    if (email) return email.charAt(0).toUpperCase()
    return 'U'
  }

  return (
    <aside className="h-screen w-64 fixed left-0 top-0 bg-surface-container flex flex-col py-0 z-50 overflow-hidden">
      {/* Brand */}
      <div className="px-6 py-6 mb-2">
        <h2 className="font-headline font-black text-lg text-on-surface leading-tight">
          Gerência de Cargas
        </h2>
        <p className="text-[10px] text-on-surface-variant/60 font-medium uppercase tracking-widest mt-0.5">
          Management Suite
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 space-y-0.5 overflow-y-auto">
        {navItems.map(({ to, icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-150 ${
                isActive
                  ? 'bg-surface-container-lowest text-primary font-semibold shadow-ambient'
                  : 'text-on-surface/70 hover:bg-surface-container-high hover:text-on-surface'
              }`
            }
          >
            <span className="material-symbols-outlined text-[22px]">{icon}</span>
            <span className="font-body">{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Bottom section */}
      <div className="px-3 pb-4 pt-4 border-t border-outline-variant/10 space-y-0.5">
        <button className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-body text-on-surface-variant hover:bg-surface-container-high w-full transition-colors">
          <span className="material-symbols-outlined text-[22px]">contact_support</span>
          Suporte
        </button>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-body text-error hover:bg-error-container w-full transition-colors"
        >
          <span className="material-symbols-outlined text-[22px]">logout</span>
          Sair
        </button>
      </div>

      {/* User info */}
      <div className="px-4 py-4 border-t border-outline-variant/10 flex items-center gap-3">
        {user?.photoURL ? (
          <img
            src={user.photoURL}
            alt="Perfil"
            className="w-9 h-9 rounded-full object-cover ring-2 ring-primary-fixed"
          />
        ) : (
          <div className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center text-sm font-bold font-headline">
            {getInitials(user?.displayName, user?.email)}
          </div>
        )}
        <div className="min-w-0">
          <p className="text-sm font-bold text-on-surface truncate font-headline">
            {user?.displayName || 'Usuário'}
          </p>
          <p className="text-[10px] text-on-surface-variant truncate">{user?.email}</p>
        </div>
      </div>
    </aside>
  )
}
