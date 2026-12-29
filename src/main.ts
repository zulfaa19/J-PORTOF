import { createApp } from 'vue'
import App from './App.vue'
import './styles/main.css'
import { applyDocumentTheme } from './stores/osStore'

applyDocumentTheme()
createApp(App).mount('#app')
