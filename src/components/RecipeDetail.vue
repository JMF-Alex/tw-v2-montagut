<script setup>
import { computed, ref, watch } from 'vue'

const props = defineProps({
  recipe: { type: Object, required: true },
})

const MIN_SERVINGS = 1
const MAX_SERVINGS = 20

const servings = ref(props.recipe.servings)

watch(
  () => props.recipe,
  (recipe) => {
    servings.value = recipe.servings
  },
)

const scaledIngredients = computed(() =>
  props.recipe.ingredients.map((ingredient) => ({
    ...ingredient,
    quantity: formatQuantity((ingredient.quantity * servings.value) / props.recipe.servings),
  })),
)

function formatQuantity(value) {
  return Number(value.toFixed(2))
}

function changeServings(amount) {
  const next = servings.value + amount
  if (next >= MIN_SERVINGS && next <= MAX_SERVINGS) servings.value = next
}
</script>

<template>
  <div class="space-y-6">
    <img
      :src="recipe.image"
      :alt="recipe.name"
      class="h-56 w-full rounded-xl object-cover sm:h-72"
    />
    <div class="flex flex-wrap gap-3 text-sm">
      <span class="rounded-full bg-amber-100 px-3 py-1 font-medium text-amber-700">
        {{ recipe.category }}
      </span>
      <span class="rounded-full bg-stone-100 px-3 py-1 font-medium text-stone-600">
        {{ recipe.time }} min
      </span>
      <span class="rounded-full bg-stone-100 px-3 py-1 font-medium text-stone-600">
        {{ recipe.difficulty }}
      </span>
    </div>
    <section>
      <div class="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h3 class="text-lg font-semibold">Ingredients</h3>
        <div class="flex items-center gap-3">
          <span class="text-sm text-stone-500">Servings</span>
          <button
            type="button"
            class="h-8 w-8 rounded-full border border-stone-300 text-lg leading-none transition hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-40"
            :disabled="servings <= MIN_SERVINGS"
            aria-label="Decrease servings"
            @click="changeServings(-1)"
          >
            -
          </button>
          <span class="w-6 text-center font-semibold">{{ servings }}</span>
          <button
            type="button"
            class="h-8 w-8 rounded-full border border-stone-300 text-lg leading-none transition hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-40"
            :disabled="servings >= MAX_SERVINGS"
            aria-label="Increase servings"
            @click="changeServings(1)"
          >
            +
          </button>
        </div>
      </div>
      <ul class="grid gap-2 sm:grid-cols-2">
        <li
          v-for="ingredient in scaledIngredients"
          :key="ingredient.name"
          class="flex justify-between rounded-lg bg-stone-50 px-3 py-2"
        >
          <span>{{ ingredient.name }}</span>
          <span class="font-medium text-stone-600">
            {{ ingredient.quantity }} {{ ingredient.unit }}
          </span>
        </li>
      </ul>
    </section>
    <section>
      <h3 class="mb-3 text-lg font-semibold">Steps</h3>
      <ol class="space-y-3">
        <li v-for="(step, index) in recipe.steps" :key="index" class="flex gap-3">
          <span
            class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-500 text-sm font-bold text-white"
          >
            {{ index + 1 }}
          </span>
          <p class="pt-0.5">{{ step }}</p>
        </li>
      </ol>
    </section>
  </div>
</template>
