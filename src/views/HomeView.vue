<template>
  <div class="mx-auto max-w-7xl space-y-8 pb-6 sm:space-y-12">
    <section class="grid overflow-hidden rounded-3xl border border-stone-200 bg-stone-50 lg:grid-cols-[0.95fr_1.05fr]">
      <div class="self-center px-6 py-8 sm:px-10 sm:py-12 lg:px-14">
        <h1 class="max-w-xl text-4xl font-black leading-[1.05] tracking-tight text-stone-900 sm:text-5xl xl:text-6xl">
          Le volley à Lille, du loisir à la compétition
        </h1>
        <p class="mt-4 max-w-md text-base leading-relaxed text-stone-700 sm:text-lg">
          Depuis 1962, Sport Joie Lille accueille des joueuses et joueurs de tous âges à Vauban–Esquermes.
        </p>
        <div class="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          <RouterLink :to="{ name: 'schedule' }"
            class="rounded-lg bg-red-700 px-5 py-3 font-semibold text-white hover:bg-red-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700">
            Horaires et tarifs
          </RouterLink>
          <RouterLink :to="{ name: 'subscription' }"
            class="rounded-sm font-semibold text-stone-800 underline decoration-stone-400 underline-offset-4 hover:text-red-700">
            Inscriptions
          </RouterLink>
        </div>
      </div>
      <img :src="clubPhoto" alt="Photo de groupe de Sport Joie Lille dans le gymnase"
        class="aspect-[16/10] h-full w-full object-cover object-[center_55%] lg:aspect-[5/4]" fetchpriority="high" />
    </section>

    <section aria-label="Résultats et inscriptions" class="grid gap-3 md:grid-cols-3">
      <RouterLink :to="{ name: 'subscription' }"
        class="rounded-xl border border-stone-200 bg-white p-5 hover:border-red-600">
        <span class="font-bold text-stone-900">Inscriptions et essais</span>
        <span class="mt-1 block text-sm text-stone-600">Inscriptions 2026–2027 fermées. Demandes d’essai possibles.</span>
      </RouterLink>
      <a href="https://scorenco.com/volley/clubs/sport-joie-lille-volley-2p3d" target="_blank" rel="noopener noreferrer"
        class="rounded-xl border border-stone-200 bg-white p-5 hover:border-red-600">
        <span class="font-bold text-stone-900">Résultats sur Score’n’co</span>
        <span class="mt-1 block text-sm text-stone-600">Consulter les résultats des équipes du club.</span>
      </a>
      <a href="https://www.ffvbbeach.org/ffvbapp/resu/planning_club.php?aff_semaine=&cnclub=0593506&x=12&y=16"
        target="_blank" rel="noopener noreferrer" class="rounded-xl border border-stone-200 bg-white p-5 hover:border-red-600">
        <span class="font-bold text-stone-900">Calendrier FFVB</span>
        <span class="mt-1 block text-sm text-stone-600">Accéder au planning fédéral du club.</span>
      </a>
    </section>

    <LocationMap />
  </div>
</template>

<script setup lang="ts">
import clubPhoto from '@/assets/images/clubpic1.jpg'
import LocationMap from '@/components/common/LocationMap.vue'
</script>
