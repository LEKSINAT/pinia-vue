<script setup lang="ts">
import { useCounterStore } from '../stores/counterStore'

const counter = useCounterStore()
</script>

<template>
  <div class="card">
    <div class="title">
      <span class="icon">🧮</span>
      <h2>Counter Store</h2>
    </div>

    <div class="counter-boxes">
      <div class="counter-box">
        <p>Current Count</p>
        <h1>{{ counter.count }}</h1>
      </div>

      <div class="counter-box">
        <p>Double Count</p>
        <h1>{{ counter.doubleCount }}</h1>
      </div>
    </div>

    <div class="buttons">
      <button class="green" @click="counter.increment()">
        ➕ Increment
      </button>

      <button class="red" @click="counter.decrement()">
        ➖ Decrement
      </button>

      <button class="orange" @click="counter.reset()">
        🔄 Reset
      </button>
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
}

.icon{
font-size:35px;
background:#ede9fe;
padding:12px;
border-radius:12px;
}

.title h2{
color:#6d28d9;
}

.counter-boxes{
display:flex;
gap:20px;
margin-bottom:25px;
}

.counter-box{
flex:1;
background:#fafbff;
border:1px solid #e5e7eb;
padding:25px;
border-radius:15px;
text-align:center;
}

.counter-box p{
color:#555;
margin-bottom:20px;
}

.counter-box h1{
font-size:52px;
color:#2563eb;
}

.buttons{
display:flex;
gap:15px;
}

.buttons button{
flex:1;
padding:15px;
border:none;
border-radius:10px;
font-size:16px;
font-weight:bold;
cursor:pointer;
color:white;
transition:.3s;
}

.buttons button:hover{
transform:translateY(-2px);
}

.green{
background:#10b981;
}

.red{
background:#ef4444;
}

.orange{
background:#f59e0b;
}

</style>