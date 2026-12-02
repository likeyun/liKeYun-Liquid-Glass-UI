<script setup>
import { InboxOutlined } from '@ant-design/icons-vue';

defineProps({
  description: {
    type: String,
    default: '暂无相关数据'
  }
});
</script>

<template>
  <div class="lg-empty">
    <div class="lg-empty__icon" aria-hidden="true">
      <slot name="icon">
        <InboxOutlined style="font-size: 36px;" />
      </slot>
    </div>
    <div class="lg-empty__text">{{ description }}</div>
    <div v-if="$slots.default" style="margin-top: 14px;">
      <slot />
    </div>
  </div>
</template>
