import { createRouter, createWebHistory } from 'vue-router'

import ContactView from '@/views/ContactView.vue'
import HomeView from '@/views/HomeView.vue'
import ScheduleView from '@/views/ScheduleView.vue'
import TeamsView from '@/views/TeamsView.vue'
import SubscriptionView from '@/views/SubscriptionView.vue'
import TeamPage from '@/views/TeamPage.vue'
import PartnersView from '@/views/PartnersView.vue'
import VolunteersView from '@/views/VolunteersView.vue'
import VolunteerRolesView from '@/views/VolunteerRolesView.vue'
import ShopView from '@/views/ShopView.vue'
import MembersView from '@/views/MembersView.vue'



const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/teams', name: 'teams', component: TeamsView },
    { path: '/infos-inscriptions', name: 'schedule', component: ScheduleView },
    { path: '/shop', name: 'shop', component: ShopView },
    { path: '/espace-membres', name: 'members', component: MembersView },
    { path: '/subscription', name: 'subscription', component: SubscriptionView },
    { path: '/contact', name: 'contact', component: ContactView },
    { path: '/partners', name: 'partners', component: PartnersView },
    { path: '/volunteers', name: 'volunteers', component: VolunteersView },
    { path: '/volunteer-roles', name: 'volunteerRoles', component: VolunteerRolesView },
    { path: '/teams/m13-m15-fem', redirect: '/teams/m15-fem' },
    { path: '/teams/:teamId', name: 'Team', component: TeamPage }
  ],


  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }

    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
        top: 100
      }
    }

    return { top: 0 }
  }
})

export default router
