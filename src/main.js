import { createApp } from 'vue'
import App from './App.vue'

// 引入Vant组件和样式
import { NavBar, Form, CellGroup, Field, Button, Toast } from 'vant'
import 'vant/lib/index.css'

const app = createApp(App)

// 注册Vant组件
app.use(NavBar)
app.use(Form)
app.use(CellGroup)
app.use(Field)
app.use(Button)
app.use(Toast)

app.mount('#app')