<script setup>
import { computed, ref } from 'vue'
import recipesData from './data/recipes.json'
import RecipeCard from './components/RecipeCard.vue'
import SearchBar from './components/SearchBar.vue'
import CategoryChips from './components/CategoryChips.vue'
import DifficultySelect from './components/DifficultySelect.vue'
import BaseModal from './components/BaseModal.vue'
import RecipeDetail from './components/RecipeDetail.vue'
import FavoriteButton from './components/FavoriteButton.vue'
import ShoppingList from './components/ShoppingList.vue'
import { useFavorites } from './composables/useFavorites'

const recipes = ref(recipesData)
const selectedRecipe = ref(null)
const searchQuery = ref('')
const selectedCategory = ref('')
const selectedDifficulty = ref('')
const { favoriteIds, isFavorite, toggleFavorite } = useFavorites()
const showOnlyFavorites = ref(false)
const isShoppingListOpen = ref(false)

const difficulties = ['Easy', 'Medium', 'Hard']

const categories = computed(() => [...new Set(recipes.value.map((recipe) => recipe.category))])

const favoriteRecipes = computed(() =>
  recipes.value.filter((recipe) => favoriteIds.value.includes(recipe.id)),
)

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
    const matchesFavorites = !showOnlyFavorites.value || favoriteIds.value.includes(recipe.id)
    return matchesQuery && matchesCategory && matchesDifficulty && matchesFavorites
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
      <div class="mx-auto max-w-6xl px-4 py-4 sm:py-6">
        <h1 class="text-2xl font-bold text-white sm:text-3xl">Recipe Book</h1>
        <p class="text-amber-100">Find something delicious to cook today</p>
      </div>
    </header>
    <main class="mx-auto max-w-6xl px-4 py-6 sm:py-8">
      <div class="mb-4 flex flex-col gap-4 sm:flex-row">
        <SearchBar v-model="searchQuery" class="flex-1" />
        <DifficultySelect v-model="selectedDifficulty" :difficulties="difficulties" />
      </div>
      <div class="mb-6 flex flex-wrap items-center justify-between gap-4">
        <CategoryChips v-model="selectedCategory" :categories="categories" />
        <div class="flex flex-wrap items-center gap-4">
          <label class="flex cursor-pointer items-center gap-2 text-sm font-medium">
            <input v-model="showOnlyFavorites" type="checkbox" class="h-4 w-4 accent-amber-500" />
            Only favorites ({{ favoriteIds.length }})
          </label>
          <button
            type="button"
            class="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-40"
            :disabled="!favoriteRecipes.length"
            @click="isShoppingListOpen = true"
          >
            Shopping list
          </button>
        </div>
      </div>
      <p class="mb-4 text-sm text-stone-500">
        {{ filteredRecipes.length }} of {{ recipes.length }} recipes
      </p>
      <Transition
        enter-active-class="transition duration-300"
        enter-from-class="opacity-0"
        leave-active-class="transition duration-150"
        leave-to-class="opacity-0"
      >
        <p v-if="!filteredRecipes.length" class="py-12 text-center text-stone-500">
          No recipes match your filters.
        </p>
      </Transition>
      <TransitionGroup
        tag="div"
        class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        enter-active-class="transition duration-300 ease-out"
        enter-from-class="scale-95 opacity-0"
        leave-active-class="transition duration-200 ease-in"
        leave-to-class="scale-95 opacity-0"
        move-class="transition duration-300"
      >
        <RecipeCard
          v-for="recipe in filteredRecipes"
          :key="recipe.id"
          :recipe="recipe"
          :is-favorite="isFavorite(recipe.id)"
          @select="selectRecipe"
          @toggle-favorite="toggleFavorite"
        />
      </TransitionGroup>
    </main>
    <BaseModal v-model="isModalOpen">
      <template #header>{{ selectedRecipe?.name }}</template>
      <RecipeDetail v-if="selectedRecipe" :recipe="selectedRecipe" />
      <template v-if="selectedRecipe" #footer>
        <div class="flex items-center gap-3">
          <FavoriteButton
            :active="isFavorite(selectedRecipe.id)"
            class="border border-stone-200"
            @toggle="toggleFavorite(selectedRecipe.id)"
          />
          <span class="text-sm text-stone-500">
            {{ isFavorite(selectedRecipe.id) ? 'Saved in your favorites' : 'Add to favorites' }}
          </span>
        </div>
      </template>
    </BaseModal>
    <BaseModal v-model="isShoppingListOpen">
      <template #header>Shopping list</template>
      <ShoppingList :recipes="favoriteRecipes" />
    </BaseModal>
  </div>
</template>
