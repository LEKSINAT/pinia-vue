import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', {
  state: () => ({
    products: [
      { id: 1, name: 'Football', price: 10 },
      { id: 2, name: 'Basketball', price: 15 }
    ],
    cart: [] as { id: number; name: string; price: number }[]
  }),

  getters: {
    totalItems: (state) => state.cart.length,
    totalPrice: (state) =>
      state.cart.reduce((sum, item) => sum + item.price, 0)
  },

  actions: {
    addToCart(product: any) {
      this.cart.push(product)
    },

    removeFromCart(id: number) {
      this.cart = this.cart.filter(p => p.id !== id)
    },

    clearCart() {
      this.cart = []
    }
  }
})