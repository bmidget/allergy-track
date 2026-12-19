import { createRouter, createWebHistory } from '@ionic/vue-router';
import TabsLayout from '../views/TabsLayout.vue';

const routes = [
  {
    path: '/',
    redirect: '/receive',
  },
  {
    path: '/',
    component: TabsLayout,
    children: [
      {
        path: 'receive',
        component: () => import('../views/ReceiveView.vue'),
      },
      {
        path: 'floor',
        component: () => import('../views/FloorView.vue'),
      },
      {
        path: 'trace',
        component: () => import('../views/TraceView.vue'),
      },
      {
        path: 'catalog',
        component: () => import('../views/CatalogView.vue'),
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
