<script setup>
import { CheckOutlined } from '@ant-design/icons-vue';

const current = defineModel('current', { type: Number, default: 0 });

const props = defineProps({
  items: {
    type: Array,
    default: () => []
  },
  clickable: {
    type: Boolean,
    default: true
  }
});

function selectStep(idx) {
  if (props.clickable) {
    current.value = idx;
  }
}
</script>

<template>
  <div class="lg-steps">
    <div
      v-for="(item, idx) in items"
      :key="item.title"
      class="lg-step"
      :class="{
        'is-done': idx < current,
        'is-active': idx === current
      }"
      @click="selectStep(idx)"
    >
      <span class="lg-step__dot">
        <CheckOutlined v-if="idx < current" style="font-size: 13px;" />
        <template v-else>{{ idx + 1 }}</template>
      </span>
      <div style="min-width: 0;">
        <div class="lg-step__title">{{ item.title }}</div>
        <div v-if="item.description" class="lg-step__desc">{{ item.description }}</div>
      </div>
      <span v-if="idx < items.length - 1" class="lg-step__line" />
    </div>
  </div>
</template>
