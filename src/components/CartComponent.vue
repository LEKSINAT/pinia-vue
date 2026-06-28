<script setup lang="ts">
import { useCartStore } from '../stores/cartStore'

const cart = useCartStore()
</script>

<template>
  <div class="cart-container">
    <h2>🛒 Shopping Cart</h2>

    <!-- Products -->
    <div class="section">
      <h3>Products</h3>
      <ul class="list">
        <li v-for="p in cart.products" :key="p.id" class="item">
          <span>{{ p.name }} - ${{ p.price }}</span>
          <button class="btn add" @click="cart.addToCart(p)">Add</button>
        </li>
      </ul>
    </div>

    <!-- Cart -->
    <div class="section">
      <h3>Your Cart</h3>
      <ul class="list">
        <li v-for="item in cart.cart" :key="item.id" class="item">
          <span>{{ item.name }} - ${{ item.price }}</span>
          <button class="btn remove" @click="cart.removeFromCart(item.id)">
            Remove
          </button>
        </li>
      </ul>
    </div>

    <!-- Summary -->
    <div class="summary">
      <p><strong>Total Items:</strong> {{ cart.totalItems }}</p>
      <p><strong>Total Price:</strong> ${{ cart.totalPrice }}</p>
      <button class="btn clear" @click="cart.clearCart()">Clear Cart</button>
    </div>
  </div>
</template>

<style scoped>
.cart-container {
  max-width: 600px;
  margin: 20px auto;
  padding: 20px;
  border-radius: 12px;
  background: #f9fafb;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  font-family: Arial, sans-serif;
}

h2 {
  text-align: center;
  margin-bottom: 20px;
}

.section {
  margin-bottom: 20px;
}

.list {
  list-style: none;
  padding: 0;
}

.item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
  margin-bottom: 8px;
  background: white;
  border-radius: 8px;
  border: 1px solid #ddd;
}

.btn {
  padding: 6px 10px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
}

.add {
  background: #4caf50;
  color: white;
}

.add:hover {
  background: #45a049;
}

.remove {
  background: #f44336;
  color: white;
}

.remove:hover {
  background: #d32f2f;
}

.clear {
  background: #333;
  color: white;
  width: 100%;
  margin-top: 10px;
}

.clear:hover {
  background: #000;
}

.summary {
  padding-top: 10px;
  border-top: 1px solid #ddd;
}

.card {
  background: white;
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.08);
  transition: 0.3s;
}

</style>