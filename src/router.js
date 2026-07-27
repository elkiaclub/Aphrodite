import {createMemoryHistory, createRouter, createWebHistory} from 'vue-router'

import HomeView from './pages/Lander.vue'
import FunView from './pages/Fun.vue'
import AboutView from './pages/About.vue'

const routes = [
  { path: '/', component: HomeView },
  { path: '/fun', component: FunView },
  { path: '/about', component: AboutView },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})
