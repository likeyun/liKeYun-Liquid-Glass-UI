<script setup>
import {
  InfoCircleOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  CloseCircleOutlined,
  CloseOutlined
} from '@ant-design/icons-vue';
import { ref } from 'vue';

defineProps({
  type: {
    type: String,
    default: 'info',
    validator: (v) => ['info', 'success', 'warning', 'error'].includes(v)
  },
  title: {
    type: String,
    default: ''
  },
  description: {
    type: String,
    default: ''
  },
  closable: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['close']);
const visible = ref(true);

const iconMap = {
  info: InfoCircleOutlined,
  success: CheckCircleOutlined,
  warning: ExclamationCircleOutlined,
  error: CloseCircleOutlined
};

function handleClose() {
  visible.value = false;
  emit('close');
}
</script>

<template>
  <div v-if="visible" class="lg-alert" :class="`lg-alert--${type}`" role="alert">
    <span class="lg-alert__icon" aria-hidden="true">
      <component :is="iconMap[type]" style="font-size: 14px;" />
    </span>
    <div class="lg-alert__content">
      <div v-if="title || $slots.title" class="lg-alert__title">
        <slot name="title">{{ title }}</slot>
      </div>
      <div v-if="description || $slots.default" class="lg-alert__desc">
        <slot>{{ description }}</slot>
      </div>
    </div>
    <button
      v-if="closable"
      type="button"
      class="lg-alert__close"
      aria-label="关闭提示"
      @click="handleClose"
    >
      <CloseOutlined style="font-size: 12px;" />
    </button>
  </div>
</template>
