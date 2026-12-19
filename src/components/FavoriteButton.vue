<script setup>
defineProps({
  active: { type: Boolean, default: false },
})

const emit = defineEmits(['toggle'])
</script>

<template>
  <button
    type="button"
    class="rounded-full bg-white/90 p-2 shadow transition hover:scale-110"
    :aria-label="active ? 'Remove from favorites' : 'Add to favorites'"
    :aria-pressed="active"
    @click.stop="emit('toggle')"
  >
    <svg
      class="h-5 w-5 transition"
      :class="active ? 'fill-red-500 text-red-500' : 'fill-none text-stone-500'"
      viewBox="0 0 24 24"
      stroke="currentColor"
      stroke-width="2"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M4.3 6.3a5 5 0 0 1 7.7-.6 5 5 0 0 1 7.7 6.6L12 20l-7.7-7.7a5 5 0 0 1 0-6z"
      />
    </svg>
  </button>
</template>
