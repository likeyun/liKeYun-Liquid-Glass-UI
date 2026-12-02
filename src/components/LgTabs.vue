<script setup>
const model = defineModel({ type: [String, Number], required: true });

defineProps({
  items: {
    type: Array,
    default: () => []
  }
});
</script>

<template>
  <div class="lg-tabs" role="tablist">
    <button
      v-for="item in items"
      :key="item.value"
      type="button"
      role="tab"
      class="lg-tabs__item"
      :class="{ 'is-active': model === item.value }"
      :aria-selected="model === item.value"
      @click="model = item.value"
    >
      {{ item.label }}
    </button>
  </div>
</template>
