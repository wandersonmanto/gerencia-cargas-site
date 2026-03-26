import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { 
  signInWithEmailAndPassword, 
  signInWithPopup, 
  signOut,
  onAuthStateChanged 
} from 'firebase/auth'
import { auth, googleProvider } from '../lib/firebase'

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      loading: true,
      error: null,

      // Initialize — call once on app start to subscribe to Firebase auth state
      init: () => {
        const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
          if (firebaseUser) {
            set({
              user: {
                uid: firebaseUser.uid,
                email: firebaseUser.email,
                displayName: firebaseUser.displayName,
                photoURL: firebaseUser.photoURL,
              },
              loading: false,
              error: null,
            })
          } else {
            set({ user: null, loading: false })
          }
        })
        return unsubscribe
      },

      loginWithEmail: async (email, password) => {
        set({ loading: true, error: null })
        try {
          await signInWithEmailAndPassword(auth, email, password)
          set({ loading: false })
        } catch (err) {
          const messages = {
            'auth/user-not-found': 'Usuário não encontrado.',
            'auth/wrong-password': 'Senha incorreta.',
            'auth/invalid-email': 'E-mail inválido.',
            'auth/invalid-credential': 'E-mail ou senha incorretos.',
            'auth/too-many-requests': 'Muitas tentativas. Tente mais tarde.',
          }
          set({ 
            error: messages[err.code] || 'Erro ao fazer login. Tente novamente.',
            loading: false 
          })
          throw err
        }
      },

      loginWithGoogle: async () => {
        set({ loading: true, error: null })
        try {
          await signInWithPopup(auth, googleProvider)
          set({ loading: false })
        } catch (err) {
          set({ 
            error: 'Erro ao fazer login com Google.',
            loading: false 
          })
          throw err
        }
      },

      logout: async () => {
        await signOut(auth)
        set({ user: null })
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: 'auth-store',
      partialize: (state) => ({ user: state.user }),
    }
  )
)
