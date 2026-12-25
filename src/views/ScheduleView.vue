<template>
  <div class="mx-auto max-w-5xl space-y-8 pb-6">
    <header>
      <h1 class="text-3xl font-black tracking-tight text-stone-900 sm:text-5xl">Horaires et tarifs</h1>
      <p class="mt-2 text-stone-700">Créneaux habituels des entraînements pour la saison 2026–2027.</p>
    </header>

    <nav aria-label="Horaires ou tarifs" class="inline-flex max-w-full gap-1 rounded-xl border border-stone-200 bg-stone-100 p-1">
      <RouterLink v-for="view in views" :key="view.label" :to="view.to" custom v-slot="{ href, navigate }">
        <a :href="href" :aria-current="showPrices === view.prices ? 'page' : undefined"
          class="rounded-lg px-4 py-2.5 text-center text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-700 sm:px-6"
          :class="showPrices === view.prices ? 'bg-red-700 text-white shadow-sm' : 'text-stone-800 hover:bg-white'"
          @click="navigate">
          {{ view.label }}
        </a>
      </RouterLink>
    </nav>

    <template v-if="!showPrices">
      <nav aria-label="Jours d’entraînement" class="flex flex-wrap gap-2">
        <RouterLink v-for="group in scheduleByDay" :key="group.day" :to="{ hash: '#' + group.day.toLowerCase() }"
          class="rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-800 hover:border-red-700 hover:text-red-700">
          {{ group.day }}
        </RouterLink>
        <RouterLink :to="{ hash: '#affiche' }"
          class="rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-800 hover:border-red-700 hover:text-red-700">
          Affiche
        </RouterLink>
      </nav>

      <section v-for="group in scheduleByDay" :id="group.day.toLowerCase()" :key="group.day">
        <h2 class="mb-3 text-xl font-bold text-stone-900">{{ group.day }}</h2>
        <ul class="divide-y divide-stone-200 rounded-xl border border-stone-200 bg-white">
          <li v-for="entry in group.entries" :key="entry.name + entry.start"
            class="grid gap-1 px-4 py-3 sm:grid-cols-[9rem_1fr_auto] sm:items-center sm:gap-4 sm:px-5">
            <span class="font-semibold tabular-nums text-red-800">{{ entry.start }} – {{ entry.end }}</span>
            <div>
              <span class="font-semibold text-stone-900">{{ entry.name }}</span>
              <span v-if="entry.note" class="ml-2 text-sm text-stone-600">({{ entry.note }})</span>
            </div>
            <a :href="entry.gym.directions" target="_blank" rel="noopener noreferrer"
              class="w-fit text-sm font-medium text-stone-700 underline decoration-stone-400 underline-offset-4 hover:text-red-700">
              Itinéraire · {{ entry.gym.name }}
            </a>
          </li>
        </ul>
      </section>

      <section id="affiche" aria-labelledby="poster-title">
        <h2 id="poster-title" class="mb-3 text-xl font-bold text-stone-900">Affiche du planning 2026–2027</h2>
        <figure class="mx-auto max-w-4xl overflow-hidden rounded-xl border border-stone-200 bg-white">
          <a :href="posterUrl" target="_blank" rel="noopener noreferrer"
            aria-label="Ouvrir l’affiche du planning en plein format (nouvel onglet)"
            class="block focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-red-700">
            <img :src="posterUrl" alt="Planning hebdomadaire des entraînements de Sport Joie Lille pour la saison 2026–2027"
              width="2000" height="1414" loading="lazy" decoding="async" class="block h-auto w-full" />
          </a>
          <figcaption class="border-t border-stone-200 px-4 py-3 text-sm text-stone-700">
            <a :href="posterUrl" target="_blank" rel="noopener noreferrer"
              class="inline-flex min-h-11 items-center font-semibold text-red-800 underline underline-offset-4">
              Ouvrir en plein format (nouvel onglet)
            </a>
          </figcaption>
        </figure>
      </section>
    </template>

    <section v-else id="tarifs">
      <h2 class="mb-3 text-xl font-bold text-stone-900">Tarifs par section</h2>
      <dl class="divide-y divide-stone-200 rounded-xl border border-stone-200 bg-white">
        <div v-for="team in teams" :key="team.name" class="flex justify-between gap-4 px-4 py-3 sm:px-5">
          <dt class="font-semibold text-stone-900">
            {{ team.name }}
            <span v-if="team.details" class="block text-sm font-normal text-stone-600">{{ team.details }}</span>
            <span v-if="team.matches" class="block text-sm font-normal text-stone-600">{{ team.matches }}</span>
          </dt>
          <dd class="shrink-0 font-semibold text-red-800">{{ team.price }}</dd>
        </div>
      </dl>
    </section>

    <div class="flex flex-wrap gap-x-6 gap-y-3">
      <a href="mailto:secretariatsjl@gmail.com" class="text-stone-700 underline underline-offset-4">
        Contacter le secrétariat
      </a>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const showPrices = computed(() => route.query.vue === 'tarifs' || route.hash === '#tarifs')

const views = [
  { label: 'Horaires', prices: false, to: { name: 'schedule' } },
  { label: 'Tarifs', prices: true, to: { name: 'schedule', query: { vue: 'tarifs' } } },
]

const posterUrl = 'https://github.com/user-attachments/assets/59f83651-5eda-4f0d-a0b5-49d8cfa9846c'

const gyms = {
  pacome: {
    name: 'Salle Pacôme',
    directions: 'https://www.google.com/maps/dir/?api=1&destination=50.6245898%2C3.0298099',
  },
  lestiboudois: {
    name: 'Salle Lestiboudois',
    directions: 'https://www.google.com/maps/dir/?api=1&destination=Salle+Lestiboudois%2C+Lille',
  },
}

interface TrainingSlot {
  day: string
  start: string
  end: string
  gym?: keyof typeof gyms
  note?: string
}

interface ScheduleSection {
  name: string
  details: string
  schedules: TrainingSlot[]
  matches?: string
  price: string
}

const teams: ScheduleSection[] = [
  {
    name: 'École de volley',
    details: 'M7, M9, M11 (né(e)s entre 2015 et 2020)',
    schedules: [{ day: 'Mercredi', start: '18h00', end: '19h00', note: 'MIXTE' }],
    price: '45€',
  },
  {
    name: 'Minimes Filles',
    details: 'M15 (né(e)s entre 2011 et 2014)',
    schedules: [
      { day: 'Mercredi', start: '18h00', end: '19h00' },
      { day: 'Jeudi', start: '18h00', end: '19h30' }
    ],
    price: '55€',
  },
  {
    name: 'Minimes Garçons',
    details: 'M15 (né(e)s entre 2011 et 2014)',
    schedules: [
      { day: 'Mercredi', start: '18h00', end: '19h00' },
      { day: 'Jeudi', start: '18h00', end: '19h30' }
    ],
    price: '55€',
  },
  {
    name: 'Cadets Masculins',
    details: 'M18 (nés en 2008, 2009, 2010)',
    schedules: [
      { day: 'Mardi', start: '19h30', end: '21h00' },
      { day: 'Jeudi', start: '18h00', end: '19h30', note: 'une semaine sur deux' }
    ],
    price: '80€',
  },
  {
    name: 'Cadettes Féminines',
    details: 'M18 (nées en 2008, 2009, 2010)',
    schedules: [
      { day: 'Mardi', start: '19h00', end: '20h30' },
      { day: 'Jeudi', start: '18h00', end: '19h30', note: 'une semaine sur deux' }
    ],
    price: '80€',
  },
  {
    name: 'Section Loisir',
    details: '',
    schedules: [
      { day: 'Mercredi', start: '19h00', end: '20h45', note: 'encadré' },
      { day: 'Mercredi', start: '20h45', end: '22h30' },
      { day: 'Samedi', start: '15h00', end: '17h30', gym: 'lestiboudois', note: 'jeu libre' },
    ],
    price: '90€',
  },
  {
    name: "Section Compet'Lib",
    details: 'Mixte, 4 équipes',
    schedules: [
      { day: 'Lundi', start: '20h00', end: '22h30' },
      { day: 'Jeudi', start: '21h00', end: '22h30', note: '2 terrains' },
    ],
    matches: "Matchs à domicile le lundi, à l’extérieur en semaine",
    price: '115€',
  },
  {
    name: 'Seniors 1 féminines',
    details: 'Prénationale',
    schedules: [
      { day: 'Mardi', start: '21h00', end: '22h30' },
      { day: 'Jeudi', start: '19h30', end: '20h30' }
    ],
    matches: 'Matchs le week-end',
    price: '125€',
  },
  {
    name: 'Seniors 2 féminines',
    details: 'Régionale',
    schedules: [
      { day: 'Mardi', start: '19h30', end: '21h00' },
      { day: 'Jeudi', start: '21h00', end: '22h30' }
    ],
    matches: 'Matchs le week-end',
    price: '125€',
  },
  {
    name: 'Seniors 1 masculins',
    details: 'Régionale',
    schedules: [
      { day: 'Mardi', start: '21h00', end: '22h30' },
      { day: 'Jeudi', start: '19h30', end: '20h30' }
    ],
    matches: 'Matchs le week-end',
    price: '125€',
  },
]

const scheduleByDay = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Samedi'].map(day => ({
  day,
  entries: teams.flatMap(team => team.schedules
    .filter(slot => slot.day === day)
    .map(slot => ({ ...slot, name: team.name, gym: gyms[slot.gym ?? 'pacome'] })))
    .sort((a, b) => a.start.localeCompare(b.start)),
}))
</script>
