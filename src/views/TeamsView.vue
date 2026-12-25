<template>
  <div class="mx-auto max-w-6xl space-y-6 pb-6 sm:space-y-8">
    <header>
      <h1 class="text-3xl font-black tracking-tight text-stone-900 sm:text-5xl">Les équipes</h1>
      <p class="mt-2 text-stone-700">Retrouve les créneaux et l’encadrement de chaque équipe du club.</p>
    </header>

    <div class="grid gap-4 sm:grid-cols-2 sm:gap-6">
      <section v-for="category in directory" :key="category.title"
        class="overflow-hidden rounded-2xl border border-stone-200 bg-white">
        <img :src="category.photo" alt="" loading="lazy"
          class="aspect-[3/1] w-full object-cover object-[center_40%]" />
        <div class="p-4 sm:p-5">
          <h2 class="text-xl font-bold text-stone-900">{{ category.title }}</h2>
          <ul class="mt-2 divide-y divide-stone-200">
            <li v-for="team in category.teams" :key="team.path">
              <RouterLink :to="team.path"
                class="flex items-center justify-between gap-3 rounded-sm py-3 font-medium text-stone-800 hover:text-red-800 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-700">
                {{ team.label }}
                <span aria-hidden="true" class="text-red-700">›</span>
              </RouterLink>
            </li>
          </ul>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { teamCategories } from '@/data/navigationData'
import { teamsData } from '@/data/team'

const categoryPhotos: Record<string, string> = {
  Jeunes: teamsData['ecole-volley'].teamPic,
  Seniors: teamsData['regional-fem'].teamPic,
  "Compet'lib": teamsData['competlib-d'].teamPic,
  Loisir: teamsData.loisir.teamPic,
}

const directory = teamCategories.map(category => ({
  ...category,
  photo: categoryPhotos[category.title],
}))
</script>
