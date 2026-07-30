import {createRouter, createWebHistory} from 'vue-router'

import HomeView from './pages/Lander.vue'
import SeasonView from './pages/Season.vue'
import Landmarks from "./pages/Landmarks.vue";

const routes = [
    { path: '/', name: 'home', component: HomeView },
    { path: '/seasons', name: 'seasons', component: Landmarks },
    { path: '/seasons/:season', name: 'season', component: SeasonView },
]

export const router = createRouter({
    history: createWebHistory(),
    routes,
})
