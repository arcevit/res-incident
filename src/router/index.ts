import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import IncidentView from '@/features/incidents/pages/IncidentView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/incidents/:id',
      name: 'incidentDetails',
      component: IncidentView,
    },
  ],
})

export default router
