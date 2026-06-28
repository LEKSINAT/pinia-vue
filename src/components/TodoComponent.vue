<script setup lang="ts">
import { ref } from 'vue'
import { useTodoStore } from '../stores/todoStore'

const todo = useTodoStore()
const title = ref('')

const addTodo = () => {
  if (!title.value.trim()) return

  todo.addTodo(title.value)
  title.value = ''
}
</script>

<template>
  <div class="card">
    <div class="title">
      📝
      <h2>Todo App</h2>
    </div>

    <div class="add-box">
      <input
        v-model="title"
        placeholder="New todo"
        @keyup.enter="addTodo"
      />

      <button @click="addTodo">
        Add
      </button>
    </div>

    <div class="stats">
      <div class="stat purple">
        <p>Total</p>
        <h2>{{ todo.totalTodos }}</h2>
      </div>

      <div class="stat green">
        <p>Completed</p>
        <h2>{{ todo.completedTodos.length }}</h2>
      </div>

      <div class="stat orange">
        <p>Pending</p>
        <h2>{{ todo.pendingTodos.length }}</h2>
      </div>
    </div>

    <div class="todo-list">

      <div
        v-if="todo.todos.length===0"
        class="empty"
      >
        📋 No todos yet. Add one above!
      </div>

      <div
        class="todo-item"
        v-for="t in todo.todos"
        :key="t.id"
      >

        <span
          :class="{done:t.completed}"
        >
          {{ t.title }}
        </span>

        <div class="actions">

          <button
            class="toggle"
            @click="todo.toggleTodo(t.id)"
          >
            ✓
          </button>

          <button
            class="delete"
            @click="todo.deleteTodo(t.id)"
          >
            ✕
          </button>

        </div>

      </div>

    </div>

  </div>
</template>

<style scoped>

.card{

background:white;

padding:25px;

border-radius:20px;

box-shadow:0 10px 30px rgba(0,0,0,.08);

}

.title{

display:flex;

align-items:center;

gap:12px;

margin-bottom:25px;

font-size:22px;

color:#2563eb;

}

.add-box{

display:flex;

gap:15px;

margin-bottom:25px;

}

.add-box input{

flex:1;

padding:14px;

border:1px solid #ddd;

border-radius:10px;

font-size:15px;

outline:none;

}

.add-box button{

background:#2563eb;

color:white;

border:none;

padding:0 30px;

border-radius:10px;

cursor:pointer;

font-weight:bold;

}

.stats{

display:flex;

gap:15px;

margin-bottom:25px;

}

.stat{

flex:1;

padding:18px;

border-radius:12px;

text-align:center;

}

.stat h2{

margin-top:10px;

font-size:36px;

}

.purple{

background:#f3f0ff;

color:#6d28d9;

}

.green{

background:#ecfdf5;

color:#059669;

}

.orange{

background:#fff7ed;

color:#ea580c;

}

.todo-item{

display:flex;

justify-content:space-between;

align-items:center;

padding:12px;

border:1px solid #eee;

border-radius:10px;

margin-bottom:10px;

}

.done{

text-decoration:line-through;

color:gray;

}

.actions{

display:flex;

gap:8px;

}

.toggle{

background:#10b981;

color:white;

border:none;

padding:8px 12px;

border-radius:8px;

cursor:pointer;

}

.delete{

background:#ef4444;

color:white;

border:none;

padding:8px 12px;

border-radius:8px;

cursor:pointer;

}

.empty{

padding:25px;

text-align:center;

border:2px dashed #ddd;

border-radius:12px;

color:#666;

}

</style>