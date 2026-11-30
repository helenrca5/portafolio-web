import Home from "@/pages/home/Home.vue";
import Paintings from "@/pages/paintings/Paintings.vue";
import Info from "@/pages/info/Info.vue";
import { createRouter, createWebHashHistory } from "vue-router";
import Comm from "@/pages/commissions/CommissionHome.vue";


export const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
    {
      path: '/paintings',
      name: 'paintings',
      component: Paintings
    },
    {
      path: '/info',
      name: 'info',
      component: Info
    },
    {
      path: '/commissions',
      name: 'commissions',
      component: Comm
    },
    {
      path: '/:patchMatch(.*)',
      redirect: '/'
    }
  ]
})