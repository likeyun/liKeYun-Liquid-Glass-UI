<script setup>
import { DownOutlined } from '@ant-design/icons-vue';
import { ref, onMounted, onBeforeUnmount } from 'vue';

const modelValue = defineModel({ type: [String, Number], default: '' });
const open = defineModel('open', { type: Boolean, default: false });

const props = defineProps({
  label: {
    type: String,
    default: '请选择'
  },
  items: {
    type: Array,
    default: () => []
  },
  align: {
    type: String,
    default: 'left',
    validator: (v) => ['left', 'right'].includes(v)
  }
});

const emit = defineEmits(['select']);
const rootRef = ref(null);

function toggle() {
  open.value = !open.value;
}

function selectItem(item) {
  if (item.divider) return;
  if (item.value !== undefined) {
    modelValue.value = item.value;
  }
  emit('select', item);
  open.value = false;
}

function onDocClick(e) {
  if (open.value && rootRef.value && !rootRef.value.contains(e.target)) {
    open.value = false;
  }
}

function onKeydown(e) {
  if (open.value && e.key === 'Escape') {
    open.value = false;
  }
}

onMounted(() => {
  document.addEventListener('click', onDocClick);
  document.addEventListener('keydown', onKeydown);
});

onBeforeUnmount(() => {
  document.removeEventListener('click', onDocClick);
  document.removeEventListener('keydown', onKeydown);
});
</script>

<template>
  <div
    ref="rootRef"
    class="lg-dropdown"
    :class="{
      'is-open': open,
      'lg-dropdown--right': align === 'right'
    }"
  >
    <button
      class="lg-dropdown__trigger"
      type="button"
      :aria-expanded="open"
      @click="toggle"
    >
      <span><slot name="trigger">{{ label }}</slot></span>
      <span class="lg-dropdown__chevron" aria-hidden="true">
        <DownOutlined style="font-size: 11px;" />
      </span>
    </button>

    <div class="lg-dropdown__menu" role="menu">
      <slot :close="() => (open = false)">
        <template v-for="(item, idx) in items" :key="item.value ?? idx">
          <div v-if="item.divider" class="lg-dropdown__divider" />
          <button
            v-else
            type="button"
            class="lg-dropdown__item"
            :class="{
              'is-active': item.value !== undefined && modelValue === item.value,
              'lg-dropdown__item--danger': item.danger
            }"
            @click="selectItem(item)"
          >
            <span v-if="item.icon" style="display: inline-flex; align-items: center; font-size: 14px;">
              <component :is="item.icon" v-if="typeof item.icon !== 'string'" />
              <template v-else>{{ item.icon }}</template>
            </span>
            <span>{{ item.label }}</span>
          </button>
        </template>
      </slot>
    </div>
  </div>
</template>
