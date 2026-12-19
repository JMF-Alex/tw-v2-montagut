<script setup>
defineProps({
  modelValue: { type: String, default: '' },
})

const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <div class="relative">
    <input
      type="search"
      :value="modelValue"
      placeholder="Search by name or ingredient..."
      class="w-full rounded-lg border border-stone-300 bg-white px-4 py-3 shadow-sm outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
      @input="emit('update:modelValue', $event.target.value)"
    />
  </div>
</template>
