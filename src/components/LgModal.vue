<script setup>
import { onMounted, onBeforeUnmount } from 'vue';

const open = defineModel('open', { type: Boolean, default: false });

const props = defineProps({
  title: {
    type: String,
    default: ''
  },
  closeOnBackdrop: {
    type: Boolean,
    default: true
  },
  closeOnEsc: {
    type: Boolean,
    default: true
  }
});

function close() {
  open.value = false;
}

function handleKeydown(e) {
  if (props.closeOnEsc && open.value && e.key === 'Escape') {
    close();
  }
}

onMounted(() => document.addEventListener('keydown', handleKeydown));
onBeforeUnmount(() => document.removeEventListener('keydown', handleKeydown));
</script>

<template>
  <Teleport to="body">
    <div
      class="lg-modal-backdrop"
      :class="{ 'is-open': open }"
      role="dialog"
      aria-modal="true"
      @click.self="closeOnBackdrop && close()"
    >
      <div class="lg-modal">
        <div class="lg-modal__header">
          <h3 class="lg-modal__title">
            <slot name="title">{{ title }}</slot>
          </h3>
          <button
            class="lg-modal__close"
            type="button"
            aria-label="关闭弹窗"
            @click="close"
          >
            &times;
          </button>
        </div>

        <div class="lg-modal__body">
          <slot />
        </div>

        <div v-if="$slots.footer" class="lg-modal__footer">
          <slot name="footer" :close="close" />
        </div>
      </div>
    </div>
  </Teleport>
</template>
