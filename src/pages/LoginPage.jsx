import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

export function LoginPage() {
  const navigate = useNavigate()
  const { loginWithEmail, loginWithGoogle, loading, error, clearError } = useAuthStore()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [fieldErrors, setFieldErrors] = useState({})

  const validate = () => {
    const errs = {}
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = 'Por favor, insira um e-mail válido.'
    }
    if (!password) {
      errs.password = 'A senha é obrigatória.'
    }
    setFieldErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    clearError()
    if (!validate()) return
    try {
      await loginWithEmail(email, password)
      navigate('/produtos')
    } catch {
      // error is set in the store
    }
  }

  const handleGoogleLogin = async () => {
    clearError()
    try {
      await loginWithGoogle()
      navigate('/produtos')
    } catch {
      // error is set in the store
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      {/* Top Nav */}
      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-8 py-4 bg-surface/90 backdrop-blur-md border-b border-outline-variant/10">
        <div className="font-headline font-black text-xl text-on-surface tracking-tight">
          Gerência de Cargas
        </div>
        <div className="flex items-center gap-4">
          <a
            href="#"
            className="font-body text-sm text-on-surface/60 hover:bg-surface-container px-3 py-1.5 rounded-lg transition-colors"
          >
            Ajuda
          </a>
          <a
            href="#"
            className="font-body text-sm text-on-surface/60 hover:bg-surface-container px-3 py-1.5 rounded-lg transition-colors"
          >
            Suporte
          </a>
        </div>
      </header>

      {/* Main */}
      <main className="flex-grow flex flex-col md:flex-row pt-16">
        {/* Left hero panel */}
        <section className="hidden md:flex md:w-1/2 relative overflow-hidden">
          {/* Gradient overlay */}
          <div
            className="absolute inset-0 z-10"
            style={{ background: 'linear-gradient(135deg, #003b93 0%, #0050c3 50%, rgba(0,80,195,0.8) 100%)' }}
          />
          {/* Background image */}
          <img
            alt="Armazém logístico moderno"
            className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-40"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBUfn01Dfi6y_XUhKAcWbtW32f2cjdDwbvBTmRcKYNN3O0AET-1v5HGwdKBvU5nEI39sdoZ8qqRLDejAqFDizI3GwOE06zvx-Cb0eBM3FJcF9pFqggdp8zLKof9QTdkEE44wUlGflX8llukcnyukPlPp0Maw7Jff9EIUGgSOPJsQxWXnngOBBk3Lx8L2Sr4qCN2r6SB8E5Nr2pEcgLnig19SN5NYPvqqG3TZNZrYtzGKudR9n9i7BNR7_b_5f6c_MY0SFsbBoBIGxM"
          />
          {/* Decorative circles */}
          <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-white/5 z-10" />
          <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-white/5 z-10" />

          {/* Content */}
          <div className="relative z-20 flex flex-col justify-center px-14 xl:px-20 text-white">
            {/* Status badge */}
            <div className="mb-5">
              <span className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm text-white/90 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse inline-block" />
                Sistema Online
              </span>
            </div>

            <h1 className="font-headline font-extrabold text-5xl lg:text-6xl tracking-tight mb-6 leading-tight">
              Central de<br />Gerência de<br />Cargas
            </h1>
            <p className="text-lg opacity-85 max-w-sm font-body leading-relaxed">
              Gerencie estoque, promoções e operações da sua filial com precisão e controle total.
            </p>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5">
                <p className="text-3xl font-headline font-black">2.4k+</p>
                <p className="text-sm opacity-75 mt-1 font-body">Itens Gerenciados</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5">
                <p className="text-3xl font-headline font-black">98%</p>
                <p className="text-sm opacity-75 mt-1 font-body">Precisão de Estoque</p>
              </div>
            </div>

            {/* Trust */}
            <div className="mt-10 flex items-center gap-4">
              <div className="flex -space-x-2">
                <div className="w-9 h-9 rounded-full border-2 border-white/30 bg-surface-container overflow-hidden">
                  <img
                    alt="Usuário"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBBEs3E8-j7dF4WE_xlsEOCtlEew68EkAkp6mw9--hpQKJXi4UverFSK0Mx28Gs4FEDMZIuBz3yaO9cjAbrzCdoN56jLVnqpjDnBMMpEVxMXJboxrObL8LFhFg6yIc5Xb2sOUZnvvgavKUiS-GaMIUaeXUJwugDicvluhqmgtmLl1nIQfd1WvCXd9jRs5wPo6AGSwDEjpLJoTk6YGcHn65JnDDFhszrU95ujbMKoTkB2Ih9n5xZIv1CRoiytWAvT5pAhpBV38_O8J0"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-9 h-9 rounded-full border-2 border-white/30 bg-surface-container overflow-hidden">
                  <img
                    alt="Usuário"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDlHdJUIXF7o5ktdnFzaCtT9dmdvndUOSIwVKjQ6ZLNsahH0E6V7ZlNvHFEJRhKsfPEBwZJit2wFTB0w7RmQudvRbSJoRLivEIV5sfE3czztQ-nfKdG4Ba6zf2Cph-k3kqH7NADPlFvMZqhMy717EBF7x6OzzwkJuhPmOGEeP2CF6DUKXlPFK3wYEZpNmF2CwU8Sc5godNb-Qk5fVPb3Xl5DfYIifal0IkbQGzTL8woKFYDvlo2O7u4amlAMudwSJ2Akqa9_2HONPc"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <span className="text-sm font-body opacity-80">Confiança de mais de 2.000 marcas</span>
            </div>
          </div>
        </section>

        {/* Right: login form */}
        <section className="w-full md:w-1/2 flex items-center justify-center p-8 bg-surface">
          <div className="w-full max-w-md">
            {/* Mobile-only brand */}
            <div className="md:hidden mb-8 text-center">
              <h1 className="font-headline font-black text-2xl text-on-surface">Gerência de Cargas</h1>
            </div>

            {/* Form header */}
            <div className="mb-10">
              <h2 className="font-headline font-bold text-3xl text-on-background mb-2 tracking-tight">
                Bem-vindo de volta
              </h2>
              <p className="text-on-surface-variant font-body">
                Insira suas credenciais para acessar o painel.
              </p>
            </div>

            {/* Firebase error alert */}
            {error && (
              <div className="mb-5 flex items-start gap-3 bg-error-container text-on-error-container px-4 py-3.5 rounded-xl text-sm font-medium animate-pulse">
                <span className="material-symbols-outlined text-[18px] mt-0.5 shrink-0">error</span>
                <span className="font-body">{error}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* Email */}
              <div className="space-y-1.5">
                <label className="block text-sm font-semibold text-on-surface/80 font-label" htmlFor="email">
                  E-mail
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-outline group-focus-within:text-primary transition-colors">
                    <span className="material-symbols-outlined text-[20px]">mail</span>
                  </div>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="seu@email.com"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); clearError() }}
                    className={`input-field pl-11 ${fieldErrors.email ? 'border-error/50 focus:ring-error/10' : ''}`}
                  />
                </div>
                {fieldErrors.email && (
                  <p className="text-xs text-error font-body">{fieldErrors.email}</p>
                )}
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="block text-sm font-semibold text-on-surface/80 font-label" htmlFor="password">
                    Senha
                  </label>
                  <a className="text-xs font-bold text-primary hover:text-primary-container transition-colors font-label" href="#">
                    Esqueceu a senha?
                  </a>
                </div>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-outline group-focus-within:text-primary transition-colors">
                    <span className="material-symbols-outlined text-[20px]">lock</span>
                  </div>
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); clearError() }}
                    className={`input-field pl-11 pr-12 ${fieldErrors.password ? 'border-error/50 focus:ring-error/10' : ''}`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-outline hover:text-on-surface transition-colors"
                    aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
                {fieldErrors.password && (
                  <p className="text-xs text-error font-body">{fieldErrors.password}</p>
                )}
              </div>

              {/* Remember me */}
              <div className="flex items-center pt-1">
                <input
                  id="remember"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 text-primary border-outline-variant rounded focus:ring-primary/20 transition-all"
                />
                <label className="ml-2.5 text-sm text-on-surface-variant font-body" htmlFor="remember">
                  Manter conectado por 30 dias
                </label>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Entrando...
                  </>
                ) : (
                  <>
                    Entrar no Sistema
                    <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                  </>
                )}
              </button>
            </form>

            {/* Admin link */}
            <div className="mt-8 text-center">
              <p className="text-sm text-on-surface-variant font-body">
                Não tem uma conta?{' '}
                <a className="font-bold text-primary hover:underline decoration-2 underline-offset-4 transition-all" href="#">
                  Falar com o administrador
                </a>
              </p>
            </div>

            {/* Divider */}
            <div className="mt-8 flex items-center gap-4">
              <div className="flex-1 h-px bg-outline-variant/30" />
              <span className="text-xs text-outline font-body">ou continue com</span>
              <div className="flex-1 h-px bg-outline-variant/30" />
            </div>

            {/* SSO buttons */}
            <div className="mt-4">
              <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={loading}
                className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-surface-container-lowest border border-outline-variant/30 rounded-xl text-sm font-medium text-on-surface hover:bg-surface-container transition-colors font-body disabled:opacity-60"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Entrar com Google
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="flex flex-col md:flex-row justify-between items-center px-8 py-5 border-t border-outline-variant/10 bg-surface">
        <div className="font-headline font-bold text-base text-on-surface mb-3 md:mb-0">
          Gerência de Cargas
        </div>
        <div className="flex gap-6 mb-3 md:mb-0">
          <a className="font-body text-xs text-on-surface/60 hover:text-primary transition-colors" href="#">Política de Privacidade</a>
          <a className="font-body text-xs text-on-surface/60 hover:text-primary transition-colors" href="#">Termos de Uso</a>
          <a className="font-body text-xs text-on-surface/60 hover:text-primary transition-colors" href="#">Segurança</a>
        </div>
        <div className="font-body text-xs text-on-surface/60">© 2024 Gerência de Cargas. Todos os direitos reservados.</div>
      </footer>
    </div>
  )
}
