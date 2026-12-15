
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './style.css'
// import StudentInfo2 from './ch4/StudentInfo2.vue'
// import DisplayMsg from './ch5/DisplayMsg.vue'

createApp(App).use(router).mount('#app')
// App.component('stInfo', StudentInfo2)
// App.component('displayMsg', DisplayMsg)

// createApp(App).mount('#app')