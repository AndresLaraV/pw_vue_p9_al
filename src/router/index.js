import { createRouter, createWebHashHistory } from 'vue-router'
import TokenView from '../views/TokenView.vue'
import AutoView from '../views/AutoView.vue'

const routes = [
  {
    path: '/',
    redirect: '/token'
  },
  {
    path: '/token',
    name: 'token',
    component: TokenView
  },
  {
    path: '/auto',
    name: 'auto',
    component: AutoView
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
