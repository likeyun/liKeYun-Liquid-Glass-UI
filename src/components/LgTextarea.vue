<script setup>
const model = defineModel({ type: String, default: '' });

defineProps({
  placeholder: {
    type: String,
    default: '请输入内容...'
  },
  maxlength: {
    type: Number,
    default: 200
  },
  showCount: {
    type: Boolean,
    default: true
  }
});
</script>

<template>
  <div class="lg-textarea-wrap">
    <textarea
      v-model="model"
      class="lg-input lg-textarea"
      :placeholder="placeholder"
      :maxlength="maxlength"
    />
    <span v-if="showCount" class="lg-textarea__count">
      {{ model.length }} / {{ maxlength }}
    </span>
  </div>
</template>
