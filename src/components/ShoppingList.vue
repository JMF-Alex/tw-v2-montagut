<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  recipes: { type: Array, required: true },
})

const checked = ref([])

const items = computed(() => {
  const totals = new Map()
  for (const recipe of props.recipes) {
    for (const ingredient of recipe.ingredients) {
      const key = `${ingredient.name}|${ingredient.unit}`
      const current = totals.get(key)
      if (current) {
        current.quantity += ingredient.quantity
      } else {
        totals.set(key, { key, ...ingredient })
      }
    }
  }
  return [...totals.values()].sort((a, b) => a.name.localeCompare(b.name))
})
</script>

<template>
  <div>
    <p v-if="!items.length" class="py-6 text-center text-stone-500">
      Mark some recipes as favorites to build your shopping list.
    </p>
    <template v-else>
      <p class="mb-4 text-sm text-stone-500">
        Ingredients for {{ recipes.length }} favorite recipe{{ recipes.length === 1 ? '' : 's' }},
        using the default servings.
      </p>
      <ul class="space-y-2">
        <li v-for="item in items" :key="item.key">
          <label
            class="flex cursor-pointer items-center gap-3 rounded-lg bg-stone-50 px-3 py-2 transition hover:bg-amber-50"
          >
            <input v-model="checked" type="checkbox" :value="item.key" class="h-4 w-4 accent-amber-500" />
            <span class="flex-1" :class="{ 'text-stone-400 line-through': checked.includes(item.key) }">
              {{ item.name }}
            </span>
            <span class="font-medium text-stone-600">{{ item.quantity }} {{ item.unit }}</span>
          </label>
        </li>
      </ul>
    </template>
  </div>
</template>
