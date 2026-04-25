<template>
  <div>
    <h1>Данные с API (JSONPlaceholder)</h1>
    
    <button @click="store.fetchData()" :disabled="store.loading">
      {{ store.loading ? 'Загрузка...' : 'Загрузить посты' }}
    </button>
    
    <div v-if="store.error">
      Ошибка: {{ store.error }}
    </div>
    
    <div v-if="store.apiData" class="posts">
      <div v-for="post in store.apiData" :key="post.id" class="post">
        <h3>{{ post.title }}</h3>
        <p>{{ post.body }}</p>
      </div>
    </div>
    
  </div>
</template>

<script setup>
import { useMainStore } from '../stores/counter'

const store = useMainStore()
</script>

<style scoped>
button {
  background-color: #42b983;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
  margin-bottom: 20px;
}
.post {
  border: 1px solid #ddd;
  padding: 15px;
  margin: 10px 0;
  border-radius: 5px;
}
.error {
  color: red;
  margin: 10px 0;
}
.info {
  color: gray;
  margin: 20px 0;
}
</style>