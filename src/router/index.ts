import Home from "@/pages/home/Home.vue";
import Paintings from "@/pages/paintings/Paintings.vue";
import { createRouter, createWebHashHistory } from "vue-router";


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
      path: '/:patchMatch(.*)',
      redirect: '/'
    }
  ]
})