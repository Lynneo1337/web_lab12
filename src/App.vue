<template>
  <div>
    <nav>
      <router-link to="/">Главная</router-link>
      <router-link to="/api">API данные</router-link>
      <router-link to="/form">Форма</router-link>
    </nav>
    
    <router-view />
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  padding: 20px;
  background: #f5f5f5;
}

nav {
  background: #42b983;
  padding: 15px;
  border-radius: 8px;
  margin-bottom: 20px;
  display: flex;
  gap: 15px;
}

nav a {
  color: white;
  text-decoration: none;
  padding: 8px 16px;
  border-radius: 5px;
}

nav a:hover {
  background: rgba(255, 255, 255, 0.2);
}

.router-link-active {
  background: rgba(255, 255, 255, 0.3);
  font-weight: bold;
}

main {
  background: white;
  padding: 20px;
  border-radius: 8px;
}
</style>