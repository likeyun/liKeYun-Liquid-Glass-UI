<script setup>
import { onMounted, onBeforeUnmount } from 'vue';

const open = defineModel('open', { type: Boolean, default: false });

const props = defineProps({
  title: {
    type: String,
    default: ''
  },
  placement: {
    type: String,
    default: 'right',
    validator: (v) => ['left', 'right'].includes(v)
  },
  closeOnBackdrop: {
    type: Boolean,
    default: true
  }
});

function close() {
  open.value = false;
}

function onKeydown(e) {
  if (open.value && e.key === 'Escape') {
    close();
  }
}

onMounted(() => document.addEventListener('keydown', onKeydown));
onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown));
</script>

<template>
  <Teleport to="body">
    <div
      class="lg-drawer-backdrop"
      :class="{ 'is-open': open }"
      role="dialog"
      aria-modal="true"
      @click.self="closeOnBackdrop && close()"
    >
      <aside class="lg-drawer" :class="{ 'lg-drawer--left': placement === 'left' }">
        <div class="lg-drawer__header">
          <h3 class="lg-drawer__title">
            <slot name="title">{{ title }}</slot>
          </h3>
          <button class="lg-modal__close" type="button" aria-label="关闭抽屉" @click="close">
            &times;
          </button>
        </div>
        <div class="lg-drawer__body">
          <slot :close="close" />
        </div>
        <div v-if="$slots.footer" class="lg-drawer__footer">
          <slot name="footer" :close="close" />
        </div>
      </aside>
    </div>
  </Teleport>
</template>
