import { defineStore } from 'pinia'

export const useMainStore = defineStore('main', {
  state: () => ({
    // Для страницы 2
    apiData: null,
    loading: false,
    error: null,
    
    // Для страницы 3
    formData: {
      title: '',
      body: '',
      userId: 1
    },
    submitStatus: null
  }),
  
  actions: {
    async fetchData() {
      this.loading = true
      this.error = null
      
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
        const data = await response.json()
        this.apiData = data
      } catch (err) {
        this.error = err.message
      } finally {
        this.loading = false
      }
    },

    async submitForm() {
      this.submitStatus = 'loading'
      
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
          method: 'POST',
          body: JSON.stringify(this.formData),
          headers: {
            'Content-type': 'application/json; charset=UTF-8'
          }
        })
        
        const result = await response.json()
        this.submitStatus = 'success'
        console.log('Отправлено:', result)
      
        this.formData = { title: '', body: '', userId: 1 }
        
      } catch (err) {
        this.submitStatus = 'error'
        console.error('Ошибка:', err)
      }
    }
  }
})