<script setup>
import { onBeforeUnmount, watch } from 'vue'

const props = defineProps({
  modelValue: { type: Boolean, default: false },
})

const emit = defineEmits(['update:modelValue'])

function close() {
  emit('update:modelValue', false)
}

function onKeydown(event) {
  if (event.key === 'Escape') close()
}

watch(
  () => props.modelValue,
  (isOpen) => {
    if (isOpen) {
      window.addEventListener('keydown', onKeydown)
      document.body.classList.add('overflow-hidden')
    } else {
      window.removeEventListener('keydown', onKeydown)
      document.body.classList.remove('overflow-hidden')
    }
  },
)

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.classList.remove('overflow-hidden')
})
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-200 ease-out"
      leave-active-class="transition duration-150 ease-in"
      enter-from-class="opacity-0 [&>div]:translate-y-4 [&>div]:scale-95"
      leave-to-class="opacity-0 [&>div]:translate-y-4 [&>div]:scale-95"
    >
      <div
        v-if="modelValue"
        class="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-4"
        @click.self="close"
      >
        <div
          class="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl bg-white shadow-xl transition duration-200 ease-out sm:rounded-2xl"
          role="dialog"
          aria-modal="true"
        >
          <header class="flex items-start justify-between gap-4 border-b border-stone-200 p-5">
            <div class="text-xl font-bold">
              <slot name="header" />
            </div>
            <button
              type="button"
              class="rounded-full p-1 text-stone-500 transition hover:bg-stone-100 hover:text-stone-800"
              aria-label="Close"
              @click="close"
            >
              <svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </header>
          <div class="overflow-y-auto p-5">
            <slot />
          </div>
          <footer v-if="$slots.footer" class="border-t border-stone-200 p-5">
            <slot name="footer" />
          </footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
