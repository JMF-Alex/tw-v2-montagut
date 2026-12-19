<script setup>
defineProps({
  modelValue: { type: String, default: '' },
  categories: { type: Array, required: true },
})

const emit = defineEmits(['update:modelValue'])

function toggle(category, current) {
  emit('update:modelValue', current === category ? '' : category)
}
</script>

<template>
  <div class="flex flex-wrap gap-2">
    <button
      type="button"
      class="rounded-full border px-4 py-1.5 text-sm font-medium transition"
      :class="
        modelValue === ''
          ? 'border-amber-500 bg-amber-500 text-white'
          : 'border-stone-300 bg-white text-stone-600 hover:border-amber-400'
      "
      @click="emit('update:modelValue', '')"
    >
      All
    </button>
    <button
      v-for="category in categories"
      :key="category"
      type="button"
      class="rounded-full border px-4 py-1.5 text-sm font-medium transition"
      :class="
        modelValue === category
          ? 'border-amber-500 bg-amber-500 text-white'
          : 'border-stone-300 bg-white text-stone-600 hover:border-amber-400'
      "
      @click="toggle(category, modelValue)"
    >
      {{ category }}
    </button>
  </div>
</template>
