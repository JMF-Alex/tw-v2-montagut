<script setup>
defineProps({
  recipe: { type: Object, required: true },
})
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
      <h3 class="mb-3 text-lg font-semibold">Ingredients</h3>
      <ul class="grid gap-2 sm:grid-cols-2">
        <li
          v-for="ingredient in recipe.ingredients"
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
