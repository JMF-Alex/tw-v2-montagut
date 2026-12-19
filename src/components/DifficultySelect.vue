<script setup>
defineProps({
  modelValue: { type: String, default: '' },
  difficulties: { type: Array, required: true },
})

const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <select
    :value="modelValue"
    class="rounded-lg border border-stone-300 bg-white px-4 py-3 shadow-sm outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
    @change="emit('update:modelValue', $event.target.value)"
  >
    <option value="">All difficulties</option>
    <option v-for="difficulty in difficulties" :key="difficulty" :value="difficulty">
      {{ difficulty }}
    </option>
  </select>
</template>
