import { defineStore } from 'pinia'

export const useTodoStore = defineStore('todo', {
  state: () => ({
    todos: [] as { id: number; title: string; completed: boolean }[],
    nextId: 1
  }),

  getters: {
    completedTodos: (state) => state.todos.filter(t => t.completed),
    pendingTodos: (state) => state.todos.filter(t => !t.completed),
    totalTodos: (state) => state.todos.length
  },

  actions: {
    addTodo(title: string) {
      this.todos.push({
        id: this.nextId++,
        title,
        completed: false
      })
    },

    deleteTodo(id: number) {
      this.todos = this.todos.filter(t => t.id !== id)
    },

    toggleTodo(id: number) {
      const todo = this.todos.find(t => t.id === id)
      if (todo) todo.completed = !todo.completed
    }
  }
})