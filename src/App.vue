<script setup>
import { ref } from 'vue'
import recipesData from './data/recipes.json'
import RecipeCard from './components/RecipeCard.vue'

const recipes = ref(recipesData)
const selectedRecipe = ref(null)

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
      <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <RecipeCard
          v-for="recipe in recipes"
          :key="recipe.id"
          :recipe="recipe"
          @select="selectRecipe"
        />
      </div>
    </main>
  </div>
</template>
