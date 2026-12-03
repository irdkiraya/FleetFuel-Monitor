import { createRouter, createWebHistory } from 'vue-router'
import TrackingView from '../views/TrackingView.vue'
import LoginView from '../views/LoginView.vue'
import PicDashboardView from '../views/PicDashboardView.vue'
import HoApprovalView from '../views/HoApprovalView.vue'

const routes = [
  { path: '/', name: 'Tracking', component: TrackingView },
  { path: '/login', name: 'Login', component: LoginView },
  { path: '/pic-dashboard', name: 'PicDashboard', component: PicDashboardView },
  { path: '/ho-approval', name: 'HoApproval', component: HoApprovalView }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router