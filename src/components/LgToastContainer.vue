<script setup>
import { useToast } from '../composables/useToast';

const { toasts } = useToast();
</script>

<template>
  <Teleport to="body">
    <div class="lg-toast-container" aria-live="polite">
      <div
        v-for="toast in toasts"
        :key="toast.id"
        class="lg-toast"
        :class="[
          `lg-toast--${toast.type}`,
          { 'is-leaving': toast.leaving }
        ]"
      >
        <span class="lg-toast__dot" />
        <span>{{ toast.message }}</span>
      </div>
    </div>
  </Teleport>
</template>
