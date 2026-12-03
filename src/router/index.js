import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue'),
    meta: {
      title: 'Surf Burguer Lanches — Lanches Artesanais no Alto Boqueirão, Curitiba'
    }
  },
  {
    path: '/sobre',
    name: 'sobre',
    component: () => import('@/views/SobreView.vue'),
    meta: {
      title: 'Sobre Nós — Surf Burguer Lanches'
    }
  },
  {
    path: '/cardapio',
    name: 'cardapio',
    component: () => import('@/views/CardapioView.vue'),
    meta: {
      title: 'Cardápio Completo — Surf Burguer Lanches'
    }
  },
  {
    path: '/combos',
    name: 'combos',
    component: () => import('@/views/CombosView.vue'),
    meta: {
      title: 'Combos Individuais e Família — Surf Burguer Lanches'
    }
  },
  {
    path: '/contato',
    name: 'contato',
    component: () => import('@/views/ContatoView.vue'),
    meta: {
      title: 'Horários e Localização — Surf Burguer Lanches'
    }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0, behavior: 'instant' }
  }
})

router.afterEach((to) => {
  if (to.meta?.title) document.title = to.meta.title
})

export default router
