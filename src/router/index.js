import Admin from '@/layouts/Admin.vue'
import Auth from '@/layouts/Auth.vue'
import { useAuthStore } from '@/stores/auth'
import Dashboard from '@/views/admin/Dashboard.vue'
import TicketList from '@/views/admin/ticket/TicketList.vue'
import TicketDetail from '@/views/admin/ticket/TicketDetail.vue'
import AdminProfile from '@/views/admin/Profile.vue'
import AdminNotifications from '@/views/admin/Notifications.vue'
import AdminUsers from '@/views/admin/Users.vue'
import AdminReports from '@/views/admin/Reports.vue'
import AdminCategories from '@/views/admin/Categories.vue'
import AdminSettings from '@/views/admin/Settings.vue'
import Login from '@/views/auth/Login.vue'
import LandingPage from '@/views/LandingPage.vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from '@/layouts/App.vue'
import AppDashboard from '@/views/app/Dashboard.vue'
import AppTicketDetail from '@/views/app/TicketDetail.vue'
import AppTicketCreate from '@/views/app/TicketCreate.vue'
import AppProfile from '@/views/app/Profile.vue'
import AppNotifications from '@/views/app/Notifications.vue'
import AppTicketHistory from '@/views/app/TicketHistory.vue'
import AppFAQ from '@/views/app/FAQ.vue'
import AppSettings from '@/views/app/Settings.vue'
import Register from '@/views/auth/Register.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'landing',
      component: LandingPage,
    },
    {
      path: '/app',
      component: App,
      redirect: '/app/dashboard',
      children: [
        {
          path: 'dashboard',
          name: 'app.dashboard',
          component: AppDashboard,
          meta: {
            requiresAuth: true,
            title: 'Dashboard',
          },
        },
        {
          path: 'profile',
          name: 'app.profile',
          component: AppProfile,
          meta: {
            requiresAuth: true,
            title: 'Profil Saya',
          },
        },
        {
          path: 'notifications',
          name: 'app.notifications',
          component: AppNotifications,
          meta: {
            requiresAuth: true,
            title: 'Notifikasi',
          },
        },
        {
          path: 'ticket/:code',
          name: 'app.ticket.detail',
          component: AppTicketDetail,
          meta: {
            requiresAuth: true,
            title: 'Ticket Detail',
          },
        },
        {
          path: 'ticket/create',
          name: 'app.ticket.create',
          component: AppTicketCreate,
          meta: {
            requiresAuth: true,
            title: 'Buat Tiket',
          },
        },
        {
          path: 'history',
          name: 'app.history',
          component: AppTicketHistory,
          meta: {
            requiresAuth: true,
            title: 'Riwayat Tiket',
          },
        },
        {
          path: 'faq',
          name: 'app.faq',
          component: AppFAQ,
          meta: {
            requiresAuth: true,
            title: 'FAQ',
          },
        },
        {
          path: 'settings',
          name: 'app.settings',
          component: AppSettings,
          meta: {
            requiresAuth: true,
            title: 'Pengaturan',
          },
        },
      ],
    },
    {
      path: '/admin',
      component: Admin,
      children: [
        {
          path: 'dashboard',
          name: 'admin.dashboard',
          component: Dashboard,
          meta: {
            requiresAuth: true,
            title: 'Dashboard',
          },
        },
        {
          path: 'profile',
          name: 'admin.profile',
          component: AdminProfile,
          meta: {
            requiresAuth: true,
            title: 'Profil Saya',
          },
        },
        {
          path: 'notifications',
          name: 'admin.notifications',
          component: AdminNotifications,
          meta: {
            requiresAuth: true,
            title: 'Notifikasi',
          },
        },
        {
          path: 'ticket',
          name: 'admin.ticket',
          component: TicketList,
          meta: {
            requiresAuth: true,
            title: 'Ticket',
          },
        },
        {
          path: 'ticket/:code',
          name: 'admin.ticket.detail',
          component: TicketDetail,
          meta: {
            requiresAuth: true,
            title: 'Ticket Detail',
          },
        },
        {
          path: 'users',
          name: 'admin.users',
          component: AdminUsers,
          meta: {
            requiresAuth: true,
            title: 'Manajemen Pengguna',
          },
        },
        {
          path: 'reports',
          name: 'admin.reports',
          component: AdminReports,
          meta: {
            requiresAuth: true,
            title: 'Laporan',
          },
        },
        {
          path: 'categories',
          name: 'admin.categories',
          component: AdminCategories,
          meta: {
            requiresAuth: true,
            title: 'Kategori',
          },
        },
        {
          path: 'settings',
          name: 'admin.settings',
          component: AdminSettings,
          meta: {
            requiresAuth: true,
            title: 'Pengaturan',
          },
        },
      ],
    },
    {
      path: '/auth',
      component: Auth,
      children: [
        {
          path: 'login',
          name: 'login',
          component: Login,
        },
        {
          path: 'register',
          name: 'register',
          component: Register,
        },
      ],
    },
    // Catch-all redirect
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
})

router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()

  // Already logged in, redirect away from auth pages
  if ((to.name === 'login' || to.name === 'register') && authStore.token) {
    // Only fetch user if not already loaded
    if (!authStore.user) {
      try {
        await authStore.checkAuth()
      } catch (error) {
        // If auth check fails, clear token and allow to proceed to login
        return next()
      }
    }
    
    if (authStore.user?.role === 'admin') {
      return next({ name: 'admin.dashboard' })
    }
    return next({ name: 'app.dashboard' })
  }

  // Route requires authentication
  if (to.meta.requiresAuth) {
    if (!authStore.token) {
      return next({ name: 'login' })
    }
    
    // If user is already loaded, skip API call
    if (authStore.user) {
      // Role guard: admin routes require admin role
      if (to.path.startsWith('/admin')) {
        if (authStore.user?.role !== 'admin') {
          return next({ name: 'app.dashboard' })
        }
      }
      return next()
    }
    
    // Only fetch user if not loaded yet
    try {
      await authStore.checkAuth()

      // Role guard: admin routes require admin role
      if (to.path.startsWith('/admin')) {
        if (authStore.user?.role !== 'admin') {
          return next({ name: 'app.dashboard' })
        }
      }

      return next()
    } catch (error) {
      return next({ name: 'login' })
    }
  }

  return next()
})

export default router
