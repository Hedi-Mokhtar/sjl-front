<template>
  <header class="sticky top-0 z-50 bg-white text-red-600 shadow-xl border-b-4 border-red-600">
    <div class="px-4">
      <div class="flex items-center justify-between">

        <!-- Logo -->
        <RouterLink to="/" class="flex items-center flex-shrink-0">
          <img src="/src/assets/images/logo.png" alt="Logo Club"
            class="h-20 w-20 md:h-24 md:w-24 lg:h-28 lg:w-28 object-contain drop-shadow-2xl hover:scale-105 transition-transform" />
        </RouterLink>

        <!-- Titre -->
        <h1 class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-red-600 leading-tight"
          style="font-family: 'Bebas Neue', sans-serif; text-shadow: 2px 2px 8px rgba(220, 38, 38, 0.2); letter-spacing: 0.08em;">
          SPORT JOIE
          <span class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-gray-700">LILLE</span>
        </h1>

        <!-- Burger Menu (Mobile) -->
        <button type="button" :aria-label="menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'" :aria-expanded="menuOpen"
          @click="menuOpen = !menuOpen" class="rounded p-2 text-red-600 focus-visible:outline focus-visible:outline-2 xl:hidden">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path v-if="!menuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M4 6h16M4 12h16M4 18h16" />
            <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <!-- NAVIGATION DESKTOP -->
        <DesktopNav />

      </div>
    </div>

    <!-- Barre de transition décorative -->
    <div class="h-2 bg-gradient-to-r from-red-500 via-red-600 to-red-700"></div>

    <!-- MENU MOBILE -->
    <MobileNav :menu-open="menuOpen" @close="menuOpen = false" />
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import DesktopNav from './DekstopHeader.vue'
import MobileNav from './MobileHeader.vue'

const menuOpen = ref(false)

// Déclarer le nom du composant
defineOptions({
  name: 'AppHeader',
})
</script>
