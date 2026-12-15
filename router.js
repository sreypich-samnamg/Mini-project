import { createRouter, createWebHistory } from 'vue-router'
import Mini from './Mini project/Mini.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: Mini },
    { path: '/about', name: 'about', component: Mini },
    { path: '/products', name: 'products', component: Mini },
    { path: '/products/:id', name: 'product-detail', component: Mini },
    { path: '/categories/:slug', name: 'category', component: Mini },
    { path: '/search', name: 'search', component: Mini },
    { path: '/featured', name: 'featured', component: Mini },
    { path: '/new-arrivals', name: 'new-arrivals', component: Mini },
    { path: '/contact', name: 'contact', component: Mini },
    { path: '/profile', name: 'profile', component: Mini },
    { path: '/register', name: 'register', component: Mini },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: Mini },
  ],
  scrollBehavior: () => ({ top: 0, behavior: 'smooth' }),
})

export default router
