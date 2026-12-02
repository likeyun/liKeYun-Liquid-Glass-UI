<script setup>
const model = defineModel({ type: Array, default: () => [] });

defineProps({
  options: {
    type: Array,
    default: () => []
  }
});

function toggle(val) {
  const idx = model.value.indexOf(val);
  if (idx === -1) {
    model.value = [...model.value, val];
  } else {
    model.value = model.value.filter((v) => v !== val);
  }
}
</script>

<template>
  <div class="lg-choice-group" role="group">
    <label v-for="opt in options" :key="opt.value" class="lg-choice lg-choice--checkbox">
      <input
        type="checkbox"
        :checked="model.includes(opt.value)"
        @change="toggle(opt.value)"
      />
      <span class="lg-choice__box" />
      <span>{{ opt.label }}</span>
    </label>
  </div>
</template>
