<script setup>
import { ExclamationCircleFilled } from '@ant-design/icons-vue';
import { ref, nextTick, onMounted, onBeforeUnmount } from 'vue';

defineProps({
  title: {
    type: String,
    default: '确认执行此操作吗？'
  },
  confirmText: {
    type: String,
    default: '确认'
  },
  cancelText: {
    type: String,
    default: '取消'
  }
});

const emit = defineEmits(['confirm', 'cancel']);
const open = ref(false);
const rootRef = ref(null);
const popoverRef = ref(null);
const popoverStyle = ref({});

async function toggle() {
  open.value = !open.value;
  if (open.value) {
    await nextTick();
    updatePosition();
  }
}

function updatePosition() {
  if (!rootRef.value) return;
  const rect = rootRef.value.getBoundingClientRect();
  const popHeight = popoverRef.value?.offsetHeight || 104;
  const popWidth = 248;
  const pad = 12;

  const left = Math.min(
    window.innerWidth - popWidth / 2 - pad,
    Math.max(popWidth / 2 + pad, rect.left + rect.width / 2)
  );
  const preferTop = rect.top - popHeight - 10;
  const top = preferTop > 72 ? preferTop : rect.bottom + 10;

  popoverStyle.value = {
    left: `${left}px`,
    top: `${top}px`
  };
}

function handleConfirm() {
  open.value = false;
  emit('confirm');
}

function handleCancel() {
  open.value = false;
  emit('cancel');
}

function onDocClick(e) {
  if (!open.value) return;
  const inTrigger = rootRef.value?.contains(e.target);
  const inPopover = popoverRef.value?.contains(e.target);
  if (!inTrigger && !inPopover) {
    open.value = false;
  }
}

function onViewportChange() {
  if (open.value) updatePosition();
}

onMounted(() => {
  document.addEventListener('click', onDocClick);
  window.addEventListener('scroll', onViewportChange, true);
  window.addEventListener('resize', onViewportChange);
});

onBeforeUnmount(() => {
  document.removeEventListener('click', onDocClick);
  window.removeEventListener('scroll', onViewportChange, true);
  window.removeEventListener('resize', onViewportChange);
});
</script>

<template>
  <div ref="rootRef" class="lg-popconfirm">
    <span @click.stop="toggle">
      <slot />
    </span>
    <Teleport to="body">
      <div
        ref="popoverRef"
        class="lg-popconfirm__popover lg-popconfirm__popover--fixed"
        :class="{ 'is-open': open }"
        :style="popoverStyle"
        role="dialog"
      >
        <div class="lg-popconfirm__msg">
          <ExclamationCircleFilled style="color: #faad14; font-size: 15px; margin-top: 2px; flex-shrink: 0;" />
          <span>{{ title }}</span>
        </div>
        <div class="lg-popconfirm__actions">
          <button type="button" class="lg-popconfirm__btn" @click="handleCancel">{{ cancelText }}</button>
          <button type="button" class="lg-popconfirm__btn lg-popconfirm__btn--primary" @click="handleConfirm">{{ confirmText }}</button>
        </div>
      </div>
    </Teleport>
  </div>
</template>
