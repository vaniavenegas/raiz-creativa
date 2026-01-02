const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', name: 'home', component: () => import('pages/IndexPage.vue') },
      { path: 'services', name: 'services', component: () => import('pages/ServicesPage.vue') },
      { path: 'method', name: 'method', component: () => import('pages/MethodPage.vue') },
      { path: 'portfolio', name: 'portfolio', component: () => import('pages/PortfolioPage.vue') },
      { path: 'about', name: 'about', component: () => import('pages/AboutPage.vue') },
      { path: 'contact', name: 'contact', component: () => import('pages/ContactPage.vue') },
    ],
  },
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
]

export default routes
