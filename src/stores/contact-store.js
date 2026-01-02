import { defineStore, acceptHMRUpdate } from 'pinia'

export const useContactStore = defineStore('contact', {
  state: () => ({
    whatsapp: '+56952240471',
    instagram: '@raiz.creativa.marketing',
  }),

  getters: {
    whatsappUrl: (state) => `https://wa.me/${state.whatsapp.replace(/\D/g, '')}`,
    instagramUrl: (state) => `https://instagram.com/${state.instagram.replace('@', '')}`,
  },
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useContactStore, import.meta.hot))
}
