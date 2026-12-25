<template>
  <div class="flex flex-col items-center w-full min-h-screen bg-gray-50">

    <!-- BANNIÈRE TITRE -->
    <div class="w-full bg-red-900 text-white py-12 sm:py-16 text-center">
      <h1 class="text-3xl sm:text-4xl md:text-5xl font-bold mb-2"
        style="font-family: 'Bebas Neue', sans-serif; letter-spacing: 0.05em;">
        INSCRIPTIONS 2026–2027
      </h1>
      <p class="text-base sm:text-lg text-red-100">
        Les inscriptions pour la saison 2026–2027 sont fermées.
      </p>
      <p class="mt-2 px-4 text-sm text-red-100 sm:text-base">
        Pour demander un essai, contacte le secrétariat via le formulaire de ta catégorie ci-dessous.
      </p>
    </div>

    <SportEasyAccess />

    <!-- SECTIONS DU CLUB -->
    <section class="mt-8 sm:mt-12 w-full max-w-6xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 pb-12">

      <!-- LOISIR -->
      <div
        class="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group flex flex-col">
        <div class="bg-gradient-to-r from-blue-500 to-blue-600 p-6 sm:p-8">
          <h2 class="text-2xl sm:text-3xl font-bold text-white flex items-center gap-3">
            🏐 Loisir
          </h2>
          <p class="text-blue-50 text-sm mt-2">Pour tous niveaux</p>
        </div>

        <div class="p-6 sm:p-8 space-y-4 flex-1 flex flex-col">
          <p class="text-gray-700 leading-relaxed">
            La section loisir propose des séances encadrées par des bénévoles, dans une ambiance conviviale.
          </p>

          <div class="space-y-2 text-sm text-gray-600">
            <div class="flex items-center">
              <svg class="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
              Aucun niveau requis
            </div>
            <div class="flex items-center">
              <svg class="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
              Ambiance conviviale
            </div>
            <div class="flex items-center">
              <svg class="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
              Cours encadrés
            </div>
          </div>

          <RouterLink :to="{ name: 'contact', query: { type: 'loisir' } }"
            class="mt-auto block w-full bg-blue-600 text-white text-center py-3 sm:py-4 rounded-lg font-semibold shadow-md hover:bg-blue-700 hover:shadow-lg transition-all duration-200">
            Demander un essai →
          </RouterLink>
        </div>
      </div>

      <!-- COMPÉTITIONS -->
      <div
        class="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group flex flex-col">
        <div class="bg-gradient-to-r from-red-600 to-red-700 p-6 sm:p-8">
          <h2 class="text-2xl sm:text-3xl font-bold text-white flex items-center gap-3">
            🏆 Compétition
          </h2>
          <p class="text-red-50 text-sm mt-2">Championnats FFVB</p>
        </div>

        <div class="p-6 sm:p-8 space-y-4 flex-1 flex flex-col">
          <p class="text-gray-700 leading-relaxed">
            Les équipes de compétition représentent le club dans les championnats officiels de la FFVB.
          </p>

          <div class="space-y-2 text-sm text-gray-600">
            <div class="flex items-center">
              <svg class="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
              Matchs officiels FFVB
            </div>
            <div class="flex items-center">
              <svg class="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
              Entraînements réguliers
            </div>
            <div class="flex items-center">
              <svg class="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
              Esprit d'équipe
            </div>
          </div>

          <RouterLink :to="{ name: 'contact', query: { type: 'competition' } }"
            class="mt-auto block w-full bg-red-600 text-white text-center py-3 sm:py-4 rounded-lg font-semibold shadow-md hover:bg-red-700 hover:shadow-lg transition-all duration-200">
            Demander un essai →
          </RouterLink>
        </div>
      </div>

      <!-- COMPET'LIB -->
      <div
        class="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group flex flex-col">
        <div class="bg-gradient-to-r from-orange-500 to-orange-600 p-6 sm:p-8">
          <h2 class="text-2xl sm:text-3xl font-bold text-white flex items-center gap-3">
            ⚡ Compet'lib
          </h2>
          <p class="text-orange-50 text-sm mt-2">Compétition flexible</p>
        </div>

        <div class="p-6 sm:p-8 space-y-4 flex-1 flex flex-col">
          <p class="text-gray-700 leading-relaxed">
            La Compet’lib propose des matchs dans un format de compétition plus souple.
          </p>

          <div class="space-y-2 text-sm text-gray-600">
            <div class="flex items-center">
              <svg class="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
              Flexibilité des engagements
            </div>
            <div class="flex items-center">
              <svg class="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
              Matchs réguliers
            </div>
            <div class="flex items-center">
              <svg class="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
              Ambiance conviviale
            </div>
          </div>

          <RouterLink :to="{ name: 'contact', query: { type: 'competlib' } }"
            class="mt-auto block w-full bg-orange-600 text-white text-center py-3 sm:py-4 rounded-lg font-semibold shadow-md hover:bg-orange-700 hover:shadow-lg transition-all duration-200">
            Demander un essai →
          </RouterLink>
        </div>
      </div>

      <!-- JEUNES -->
      <div
        class="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group flex flex-col">
        <div class="bg-gradient-to-r from-green-500 to-green-600 p-6 sm:p-8">
          <h2 class="text-2xl sm:text-3xl font-bold text-white flex items-center gap-3">
            👦👧 Jeunes
          </h2>
          <p class="text-green-50 text-sm mt-2">École de volley, M15 et M18</p>
        </div>

        <div class="p-6 sm:p-8 space-y-4 flex-1 flex flex-col">
          <p class="text-gray-700 leading-relaxed">
            L’école de volley propose une initiation. En M15 et M18, les équipes féminines et masculines
            se perfectionnent et participent aux compétitions.
          </p>

          <div class="space-y-2 text-sm text-gray-600">
            <div class="flex items-center">
              <svg class="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
              Formation adaptée par âge
            </div>
            <div class="flex items-center">
              <svg class="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
              Encadrement qualifié
            </div>
            <div class="flex items-center">
              <svg class="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
              Esprit éducatif
            </div>
          </div>

          <RouterLink :to="{ name: 'contact', query: { type: 'jeunes' } }"
            class="mt-auto block w-full bg-green-600 text-white text-center py-3 sm:py-4 rounded-lg font-semibold shadow-md hover:bg-green-700 hover:shadow-lg transition-all duration-200">
            Demander un essai →
          </RouterLink>
        </div>
      </div>

    </section>

    <!-- INFORMATIONS COMPLÉMENTAIRES -->
    <section class="w-full bg-white py-12 px-4 sm:px-6 border-t border-gray-200">
      <div class="max-w-4xl mx-auto">
        <div class="text-center mb-8">
          <h2 class="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">
            Besoin d'aide ?
          </h2>
          <p class="text-gray-700 text-base sm:text-lg leading-relaxed">
            Pour une question sur ton dossier, contacte le secrétariat à <a href="mailto:secretariatsjl@gmail.com"
              class="text-red-600 hover:underline font-semibold">secretariatsjl@gmail.com</a>
          </p>
        </div>

      </div>
    </section>

  </div>
</template>

<script setup lang="ts">
import SportEasyAccess from '@/components/common/SportEasyAccess.vue'
</script>
