<script setup lang="ts">
import { ref } from 'vue'
import { useUserStore } from '../stores/userStore'

const user = useUserStore()

const name = ref('')
const age = ref(0)
const email = ref('')

function updateName(){
  if(name.value.trim()){
    user.updateName(name.value)
    name.value=''
  }
}

function updateAge(){
  user.updateAge(Number(age.value))
  age.value=0
}

function updateEmail(){
  if(email.value.trim()){
    user.updateEmail(email.value)
    email.value=''
  }
}
</script>

<template>

<div class="card">

<div class="title">

<span class="icon">👤</span>

<h2>User Store</h2>

</div>

<div class="content">

<div class="info">

<div class="item">

<h4>👤 Name:</h4>

<p>{{ user.name || 'No Name' }}</p>

</div>

<div class="item">

<h4>📅 Age:</h4>

<p>{{ user.age }}</p>

</div>

<div class="item">

<h4>✉️ Email:</h4>

<p>{{ user.email || 'No Email' }}</p>

</div>

</div>

<div class="form">

<div class="row">

<input
v-model="name"
placeholder="Name"
/>

<button @click="updateName">
Update Name
</button>

</div>

<div class="row">

<input
type="number"
v-model="age"
placeholder="Age"
/>

<button @click="updateAge">
Update Age
</button>

</div>

<div class="row">

<input
v-model="email"
placeholder="Email"
/>

<button @click="updateEmail">
Update Email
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

}

.icon{

font-size:35px;

background:#dcfce7;

padding:12px;

border-radius:12px;

}

.title h2{

color:#15803d;

}

.content{

display:flex;

gap:20px;

}

.info{

width:35%;

background:#f0fdf4;

border-radius:15px;

padding:20px;

}

.item{

margin-bottom:30px;

}

.item h4{

color:#15803d;

margin-bottom:10px;

}

.item p{

font-size:20px;

font-weight:bold;

color:#374151;

word-break:break-word;

}

.form{

flex:1;

display:flex;

flex-direction:column;

gap:20px;

}

.row{

display:flex;

gap:10px;

}

.row input{

flex:1;

padding:14px;

border-radius:10px;

border:1px solid #ddd;

outline:none;

}

.row button{

background:#16a34a;

border:none;

padding:14px 18px;

color:white;

border-radius:10px;

cursor:pointer;

font-weight:bold;

transition:.3s;

}

.row button:hover{

background:#15803d;

}

</style>