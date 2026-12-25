<template>
  <div class="mx-auto max-w-5xl space-y-6 pb-6 sm:space-y-8">
    <header class="rounded-2xl border border-red-900 bg-gradient-to-br from-red-950 to-red-800 px-5 py-6 text-white shadow-sm sm:px-8 sm:py-8">
      <h1 class="text-3xl font-black tracking-tight sm:text-5xl">Inscriptions 2026–2027</h1>
      <p class="mt-3 inline-block rounded-md border border-white/30 bg-white/10 px-3 py-1.5 text-sm font-semibold text-white">Les inscriptions pour la saison 2026–2027 sont fermées.</p>
      <p class="mt-3 max-w-2xl text-sm leading-relaxed text-red-50 sm:text-base">
        Tu peux toujours contacter le secrétariat pour demander un essai. Choisis ta catégorie pour ouvrir le formulaire.
      </p>
    </header>

    <section aria-labelledby="trials-title">
      <h2 id="trials-title" class="mb-3 text-xl font-bold text-stone-900">Demandes d’essai</h2>
      <ul class="grid gap-3 sm:grid-cols-2 sm:gap-4">
        <li v-for="category in categories" :key="category.type"
          class="flex flex-col items-start rounded-xl border border-t-4 p-4 shadow-sm sm:p-5"
          :class="category.frame">
          <h3 class="text-lg font-bold" :class="category.heading">{{ category.title }}</h3>
          <p class="mb-3 mt-1 text-sm leading-relaxed text-stone-700">{{ category.description }}</p>
          <RouterLink :to="{ name: 'contact', query: { type: category.type } }"
            :aria-label="`Demander un essai – ${category.title}`"
            class="mt-auto rounded-lg border bg-white px-3 py-2 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
            :class="category.action">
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
  {
    type: 'loisir',
    title: 'Loisir',
    description: 'Séances encadrées, tous niveaux.',
    frame: 'border-sky-200 border-t-sky-600 bg-sky-50',
    heading: 'text-sky-950',
    action: 'border-sky-400 text-sky-900 hover:bg-sky-100',
  },
  {
    type: 'competition',
    title: 'Compétition',
    description: 'Équipes seniors engagées en championnat FFVB.',
    frame: 'border-rose-200 border-t-rose-600 bg-rose-50',
    heading: 'text-rose-950',
    action: 'border-rose-400 text-rose-900 hover:bg-rose-100',
  },
  {
    type: 'competlib',
    title: 'Compet’lib',
    description: 'Matchs en équipe dans un format de compétition plus souple.',
    frame: 'border-amber-200 border-t-amber-600 bg-amber-50',
    heading: 'text-amber-950',
    action: 'border-amber-500 text-amber-950 hover:bg-amber-100',
  },
  {
    type: 'jeunes',
    title: 'Jeunes',
    description: 'École de volley, M15 et M18.',
    frame: 'border-emerald-200 border-t-emerald-600 bg-emerald-50',
    heading: 'text-emerald-950',
    action: 'border-emerald-500 text-emerald-950 hover:bg-emerald-100',
  },
]
</script>
