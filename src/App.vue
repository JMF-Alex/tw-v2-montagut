<script setup>
import { computed, ref } from 'vue'
import recipesData from './data/recipes.json'
import RecipeCard from './components/RecipeCard.vue'
import SearchBar from './components/SearchBar.vue'

const recipes = ref(recipesData)
const selectedRecipe = ref(null)
const searchQuery = ref('')

const filteredRecipes = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  if (!query) return recipes.value
  return recipes.value.filter(
    (recipe) =>
      recipe.name.toLowerCase().includes(query) ||
      recipe.ingredients.some((ingredient) => ingredient.name.toLowerCase().includes(query)),
  )
})

function selectRecipe(recipe) {
  selectedRecipe.value = recipe
}
</script>

<template>
  <div class="min-h-screen bg-stone-50 text-stone-800">
    <header class="bg-amber-500 shadow">
      <div class="mx-auto max-w-6xl px-4 py-6">
        <h1 class="text-3xl font-bold text-white">Recipe Book</h1>
        <p class="text-amber-100">Find something delicious to cook today</p>
      </div>
    </header>
    <main class="mx-auto max-w-6xl px-4 py-8">
      <SearchBar v-model="searchQuery" class="mb-6" />
      <p v-if="!filteredRecipes.length" class="py-12 text-center text-stone-500">
        No recipes match your search.
      </p>
      <div v-else class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <RecipeCard
          v-for="recipe in filteredRecipes"
          :key="recipe.id"
          :recipe="recipe"
          @select="selectRecipe"
        />
      </div>
    </main>
  </div>
</template>
