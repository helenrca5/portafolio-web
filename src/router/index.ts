import Home from "@/pages/home/Home.vue";
import Paintings from "@/pages/paintings/Paintings.vue";
import Info from "@/pages/info/Info.vue";
import { createRouter, createWebHashHistory } from "vue-router";
import CommissionLayout from '@/pages/commissions/CommissionLayout.vue'
import CommissionPrices from '@/pages/commissions/CommissionPrices.vue'
import CommissionProcess from '@/pages/commissions/CommissionProcess.vue'
import CommissionRequest from '@/pages/commissions/CommissionRequest.vue'
import CommissionHome from '@/pages/commissions/CommissionHome.vue'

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
      component: CommissionLayout,
      children: [
        {
          path: '',
          name: 'commission-home',
          component: CommissionHome
        },
        {
          path: 'prices',
          name: 'commission-prices',
          component: CommissionPrices
        },
        {
          path: 'process',
          name: 'commission-process',
          component: CommissionProcess
        },
        {
          path: 'request',
          name: 'commission-request',
          component: CommissionRequest
        }
      ]
    },
    {
      path: '/:patchMatch(.*)',
      redirect: '/'
    }
  ]
})