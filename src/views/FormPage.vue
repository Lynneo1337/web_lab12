<template>
  <div>
    <h1>Отправить данные на сервер</h1>
    
    <div>
      <label>Заголовок:</label>
      <input 
        type="text" 
        v-model="store.formData.title"
        placeholder="Введите заголовок..."
      />
    </div>
    
    <div>
      <label>Содержание:</label>
      <textarea 
        v-model="store.formData.body"
        placeholder="Введите текст..."
        rows="5"
      ></textarea>
    </div>
    
    <button @click="store.submitForm()" :disabled="store.submitStatus === 'loading'">
      {{ store.submitStatus === 'loading' ? 'Отправка...' : 'Отправить' }}
    </button>
    
    <div v-if="store.submitStatus === 'success'" class="success">
      Данные успешно отправлены!
    </div>
    
    <div v-if="store.submitStatus === 'error'" class="error">
      Ошибка при отправке
    </div>
  </div>
</template>

<script setup>
import { useMainStore } from '../stores/counter'

const store = useMainStore()
</script>

<style scoped>
label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
}
input, textarea {
  width: 100%;
  max-width: 500px;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
}
button {
  background-color: #42b983;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
}
</style>