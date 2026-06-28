import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    name: '',
    age: 0,
    email: ''
  }),

  actions: {
    updateName(name: string) {
      this.name = name
    },

    updateAge(age: number) {
      this.age = age
    },

    updateEmail(email: string) {
      this.email = email
    }
  }
})