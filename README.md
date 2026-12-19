# Recipe Book

A responsive recipe book built with Vue 3, Vite and Tailwind CSS. It lets you search and filter recipes, open each one in a custom modal, scale the ingredients by servings, save favorites and generate a shopping list.

## Features

- 12 recipes loaded from a JSON file (name, image, category, time, difficulty, ingredients and steps).
- Search by recipe name or ingredient.
- Category chips and difficulty select, combinable with the search.
- Detail view in a hand-made modal (Tailwind only, no libraries) that closes with the X button, the Escape key or a click outside.
- Servings adjuster that recalculates ingredient quantities.
- Favorites with an "only favorites" filter, persisted in `localStorage`.
- Shopping list generated from the favorite recipes, with checkable items.
- Responsive grid (1 to 4 columns) and Tailwind transitions.

## Requirements

- Node.js (LTS)
- pnpm

## Installation and usage

```bash
pnpm install
pnpm dev
```

Other scripts:

```bash
pnpm build
pnpm preview
```

## Project structure

```
src/
  App.vue                     Root component: state, filtering (computed) and layout
  main.js                     App entry point
  style.css                   Tailwind import
  data/recipes.json           Recipe dataset
  composables/
    useFavorites.js           Favorites state persisted in localStorage
  components/
    SearchBar.vue             v-model text input
    CategoryChips.vue         v-model selectable category chips
    DifficultySelect.vue      v-model difficulty select
    RecipeCard.vue            Recipe card; emits select and toggle-favorite
    FavoriteButton.vue        Heart toggle; emits toggle
    BaseModal.vue             Reusable modal with slots, Teleport and transitions
    RecipeDetail.vue          Recipe detail with servings adjuster
    ShoppingList.vue          Aggregated ingredients of the favorite recipes
public/images/recipes/        Local recipe images
```

## Technical notes

- `computed` is used for the filtered recipes, the categories, the favorite recipes, the scaled ingredients and the shopping list.
- `v-model` on custom components uses the `modelValue` prop and the `update:modelValue` event.
- `BaseModal` renders through Vue's `Teleport` into `body` and exposes `header`, default and `footer` slots.

## Credits and AI usage

- Recipe names and photos come from [TheMealDB](https://www.themealdb.com/). Ingredient quantities and steps were adapted for this project.
- The code was written with the help of Claude (by Anthropic), and reviewed by the author.
- Documentation consulted: [Vue](https://vuejs.org/guide), [Tailwind CSS](https://tailwindcss.com/docs).
