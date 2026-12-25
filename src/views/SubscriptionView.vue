<template>
  <div class="mx-auto max-w-5xl space-y-6 pb-6 sm:space-y-8">
    <header class="rounded-2xl border border-stone-200 bg-stone-50 px-5 py-6 sm:px-8 sm:py-8">
      <h1 class="text-3xl font-black tracking-tight text-stone-900 sm:text-5xl">Inscriptions 2026–2027</h1>
      <p class="mt-3 font-semibold text-red-800">Les inscriptions pour la saison 2026–2027 sont fermées.</p>
      <p class="mt-2 max-w-2xl text-sm leading-relaxed text-stone-700 sm:text-base">
        Tu peux toujours contacter le secrétariat pour demander un essai. Choisis ta catégorie pour ouvrir le formulaire.
      </p>
    </header>

    <section aria-labelledby="trials-title">
      <h2 id="trials-title" class="mb-3 text-xl font-bold text-stone-900">Demandes d’essai</h2>
      <ul class="grid gap-3 sm:grid-cols-2 sm:gap-4">
        <li v-for="category in categories" :key="category.type"
          class="flex flex-col items-start rounded-xl border border-stone-200 bg-white p-4 sm:p-5">
          <h3 class="text-lg font-bold text-stone-900">{{ category.title }}</h3>
          <p class="mb-3 mt-1 text-sm leading-relaxed text-stone-700">{{ category.description }}</p>
          <RouterLink :to="{ name: 'contact', query: { type: category.type } }"
            :aria-label="`Demander un essai – ${category.title}`"
            class="mt-auto rounded-lg border border-red-700 px-3 py-2 text-sm font-semibold text-red-800 hover:bg-red-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700">
            Demander un essai
          </RouterLink>
        </li>
      </ul>
    </section>

    <p class="text-sm text-stone-700">
      Une question sur ton dossier ?
      <a href="mailto:secretariatsjl@gmail.com" class="font-semibold text-red-800 underline underline-offset-4">
        Contacter le secrétariat
      </a>
    </p>
  </div>
</template>

<script setup lang="ts">
const categories = [
  { type: 'loisir', title: 'Loisir', description: 'Séances encadrées, tous niveaux.' },
  { type: 'competition', title: 'Compétition', description: 'Équipes seniors engagées en championnat FFVB.' },
  { type: 'competlib', title: 'Compet’lib', description: 'Matchs en équipe dans un format de compétition plus souple.' },
  { type: 'jeunes', title: 'Jeunes', description: 'École de volley, M15 et M18.' },
]
</script>
