<script setup>
const model = defineModel({ type: [String, Number], default: '' });

defineProps({
  options: {
    type: Array,
    default: () => []
  },
  button: {
    type: Boolean,
    default: false
  }
});
</script>

<template>
  <div v-if="button" class="lg-radio-buttons" role="radiogroup">
    <button
      v-for="opt in options"
      :key="opt.value"
      type="button"
      class="lg-radio-buttons__item"
      :class="{ 'is-active': model === opt.value }"
      @click="model = opt.value"
    >
      {{ opt.label }}
    </button>
  </div>
  <div v-else class="lg-choice-group" role="radiogroup">
    <label v-for="opt in options" :key="opt.value" class="lg-choice lg-choice--radio">
      <input
        type="radio"
        :checked="model === opt.value"
        @change="model = opt.value"
      />
      <span class="lg-choice__box" />
      <span>{{ opt.label }}</span>
    </label>
  </div>
</template>
