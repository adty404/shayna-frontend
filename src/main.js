import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// Vue Router 4 treats a click on a placeholder <a href="#"> as navigation to "/"
document.addEventListener('click', event => {
  const link = event.target.closest('a')
  if (link && link.getAttribute('href') === '#') event.preventDefault()
})

createApp(App).use(router).mount('#app')
