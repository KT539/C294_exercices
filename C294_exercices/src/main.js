import { createApp } from 'vue'
import App from './App.vue'

App.data = function (){
    return {
        product: 'Chaussettes'
    }
}

createApp(App).mount('#app')

const product = "Socks"