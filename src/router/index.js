import Vue from 'vue'
import VueRouter from 'vue-router'

import HeroView from '@/views/HeroView.vue'
import OurCoffeView from '@/views/OurCoffeView.vue'
import ForYourPleasure from '@/views/ForYourPleasure.vue'
import ContactUsView from '@/views/ContactUsView.vue'
import ThankYouView from '@/views/ThankYouView.vue'

Vue.use(VueRouter)

const routes = [
  { path: '/', component: HeroView },
  { path: '/our-coffee', component: OurCoffeView },
  { path: '/for-your-pleasure', component: ForYourPleasure },
  { path: '/contacts', component: ContactUsView },
  { path: '/thank-you', component: ThankYouView },
]

const router = new VueRouter({
  mode: 'history',
  routes
})

export default router