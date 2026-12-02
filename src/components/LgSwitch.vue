<script setup>
const model = defineModel({ type: Boolean, default: false });

defineProps({
  label: {
    type: String,
    default: ''
  }
});
</script>

<template>
  <label class="lg-switch">
    <input v-model="model" type="checkbox" />
    <span class="lg-switch__track" />
    <span v-if="label || $slots.default">
      <slot>{{ label }}</slot>
    </span>
  </label>
</template>
