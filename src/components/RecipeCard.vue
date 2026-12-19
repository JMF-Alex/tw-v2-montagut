<script setup>
import { computed } from 'vue'
import FavoriteButton from './FavoriteButton.vue'

const props = defineProps({
  recipe: { type: Object, required: true },
  isFavorite: { type: Boolean, default: false },
})

const emit = defineEmits(['select', 'toggle-favorite'])

const difficultyClasses = {
  Easy: 'bg-green-100 text-green-700',
  Medium: 'bg-yellow-100 text-yellow-700',
  Hard: 'bg-red-100 text-red-700',
}

const badgeClass = computed(() => difficultyClasses[props.recipe.difficulty])
</script>

<template>
  <article
    class="group flex cursor-pointer flex-col overflow-hidden rounded-xl bg-white shadow transition hover:-translate-y-1 hover:shadow-lg"
    @click="emit('select', recipe)"
  >
    <div class="relative aspect-4/3 overflow-hidden">
      <FavoriteButton
        :active="isFavorite"
        class="absolute top-3 right-3 z-10"
        @toggle="emit('toggle-favorite', recipe.id)"
      />
      <img
        :src="recipe.image"
        :alt="recipe.name"
        loading="lazy"
        class="h-full w-full object-cover transition duration-300 group-hover:scale-105"
      />
    </div>
    <div class="flex flex-1 flex-col gap-3 p-4">
      <span class="text-xs font-semibold tracking-wide text-amber-600 uppercase">
        {{ recipe.category }}
      </span>
      <h2 class="text-lg font-semibold">{{ recipe.name }}</h2>
      <div class="mt-auto flex items-center justify-between text-sm text-stone-500">
        <span>{{ recipe.time }} min</span>
        <span class="rounded-full px-2 py-0.5 text-xs font-medium" :class="badgeClass">
          {{ recipe.difficulty }}
        </span>
      </div>
    </div>
  </article>
</template>
