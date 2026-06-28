<script setup lang="ts">
import CounterComponent from './components/CounterComponent.vue'
import UserComponent from './components/UserComponent.vue'
import TodoComponent from './components/TodoComponent.vue'
import CartComponent from './components/CartComponent.vue'
import ThemeComponent from './components/ThemeComponent.vue'

import { useThemeStore } from './stores/themeStore'

const theme = useThemeStore()
</script>

<template>
  <div class="app" :class="{ dark: theme.darkMode }">
    <header class="header">
      <h1>🟢 Pinia Vue.js Store Dashboard</h1>
    </header>

    <div class="grid">
      <CounterComponent />
      <UserComponent />
      <TodoComponent />
      <CartComponent />
      <ThemeComponent />
    </div>
  </div>
</template>

<style scoped>
.app {
  background: #f4f6fb;
  min-height: 100vh;
  transition: 0.3s;
  padding-bottom: 30px;
}

.app.dark {
  background: #111827;
  color: white;
}

.header {
  background: #111827;
  color: white;
  padding: 20px;
  text-align: center;
  font-size: 20px;
  font-weight: bold;
  box-shadow: 0 5px 15px rgba(0,0,0,.1);
}

.app.dark .header {
  background: #000;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(450px, 1fr));
  gap: 20px;
  padding: 20px;
}
</style>