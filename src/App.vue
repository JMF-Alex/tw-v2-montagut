<script setup>
import { computed, ref } from 'vue'
import recipesData from './data/recipes.json'
import RecipeCard from './components/RecipeCard.vue'
import SearchBar from './components/SearchBar.vue'
import CategoryChips from './components/CategoryChips.vue'
import DifficultySelect from './components/DifficultySelect.vue'
import BaseModal from './components/BaseModal.vue'
import RecipeDetail from './components/RecipeDetail.vue'

const recipes = ref(recipesData)
const selectedRecipe = ref(null)
const searchQuery = ref('')
const selectedCategory = ref('')
const selectedDifficulty = ref('')

const difficulties = ['Easy', 'Medium', 'Hard']

const categories = computed(() => [...new Set(recipes.value.map((recipe) => recipe.category))])

const filteredRecipes = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  return recipes.value.filter((recipe) => {
    const matchesQuery =
      !query ||
      recipe.name.toLowerCase().includes(query) ||
      recipe.ingredients.some((ingredient) => ingredient.name.toLowerCase().includes(query))
    const matchesCategory = !selectedCategory.value || recipe.category === selectedCategory.value
    const matchesDifficulty =
      !selectedDifficulty.value || recipe.difficulty === selectedDifficulty.value
    return matchesQuery && matchesCategory && matchesDifficulty
  })
})

const isModalOpen = computed({
  get: () => selectedRecipe.value !== null,
  set: (value) => {
    if (!value) selectedRecipe.value = null
  },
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
      <div class="mb-4 flex flex-col gap-4 sm:flex-row">
        <SearchBar v-model="searchQuery" class="flex-1" />
        <DifficultySelect v-model="selectedDifficulty" :difficulties="difficulties" />
      </div>
      <CategoryChips v-model="selectedCategory" :categories="categories" class="mb-6" />
      <p v-if="!filteredRecipes.length" class="py-12 text-center text-stone-500">
        No recipes match your filters.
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
    <BaseModal v-model="isModalOpen">
      <template #header>{{ selectedRecipe?.name }}</template>
      <RecipeDetail v-if="selectedRecipe" :recipe="selectedRecipe" />
    </BaseModal>
  </div>
</template>
