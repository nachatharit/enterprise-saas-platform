import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  { path: '/', redirect: { name: 'system-status' } },
  {
    path: '/status',
    name: 'system-status',
    component: () => import('@/pages/SystemStatusPage.vue'),
    meta: { title: 'System status' },
  },
  { path: '/:pathMatch(.*)*', redirect: '/' },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.afterEach((to) => {
  const title = typeof to.meta.title === 'string' ? to.meta.title : null;
  document.title = title ? `${title} · Enterprise SaaS` : 'Enterprise SaaS';
});
