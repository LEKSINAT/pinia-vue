<script setup lang="ts">
import { useThemeStore } from '../stores/themeStore'

const theme = useThemeStore()
</script>

<template>

<div class="card">

<div class="title">

🎨

<h2>Theme</h2>

</div>

<div class="content">

<div class="icon">

{{ theme.darkMode ? '🌙' : '☀️' }}

</div>

<h2>

{{ theme.darkMode ? 'Dark Mode' : 'Light Mode' }}

</h2>

<p>

Click the button below to toggle theme

</p>

<button @click="theme.toggleTheme">

{{ theme.darkMode ? 'Light Mode' : 'Toggle Theme' }}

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

height:100%;

}

.title{

display:flex;

gap:12px;

align-items:center;

font-size:22px;

color:#f97316;

margin-bottom:20px;

}

.content{

display:flex;

flex-direction:column;

justify-content:center;

align-items:center;

height:420px;

}

.icon{

font-size:90px;

margin-bottom:20px;

background:#fff7ed;

width:180px;

height:180px;

display:flex;

justify-content:center;

align-items:center;

border-radius:50%;

}

.content h2{

font-size:38px;

margin-bottom:15px;

}

.content p{

color:#666;

margin-bottom:30px;

}

button{

background:#f97316;

color:white;

border:none;

padding:16px 35px;

border-radius:10px;

font-size:18px;

cursor:pointer;

transition:.3s;

}

button:hover{

background:#ea580c;

transform:translateY(-2px);

}

</style>