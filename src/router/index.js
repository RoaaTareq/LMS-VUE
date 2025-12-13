// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'

// Pages
import Home from '../modules/dashboard/pages/DashboardHome.vue'
import Login from '../modules/auth/pages/Login.vue'
import CoursesList from '../modules/courses/pages/CoursesList.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/courses',
    name: 'Courses',
    component: CoursesList
  },
  {
    path: '/:pathMatch(.*)*', // 404
    name: 'NotFound',
    component: () => import('../views/NotFound.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
