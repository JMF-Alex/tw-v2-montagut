import { ref, watch } from 'vue'

const STORAGE_KEY = 'recipe-book:favorites'

function loadFavorites() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(stored) ? stored : []
  } catch {
    return []
  }
}

export function useFavorites() {
  const favoriteIds = ref(loadFavorites())

  watch(
    favoriteIds,
    (ids) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
    },
    { deep: true },
  )

  function isFavorite(id) {
    return favoriteIds.value.includes(id)
  }

  function toggleFavorite(id) {
    favoriteIds.value = isFavorite(id)
      ? favoriteIds.value.filter((favoriteId) => favoriteId !== id)
      : [...favoriteIds.value, id]
  }

  return { favoriteIds, isFavorite, toggleFavorite }
}
