<script setup>
const model = defineModel({ type: String, default: '' });

defineProps({
  placeholder: {
    type: String,
    default: ''
  },
  type: {
    type: String,
    default: 'text'
  },
  required: {
    type: Boolean,
    default: false
  }
});
</script>

<template>
  <input
    v-model="model"
    class="lg-input"
    :type="type"
    :placeholder="placeholder"
    :required="required"
  />
</template>
