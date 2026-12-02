<script setup>
const model = defineModel({ type: Number, default: 0 });

const props = defineProps({
  min: {
    type: Number,
    default: 0
  },
  max: {
    type: Number,
    default: 999
  },
  step: {
    type: Number,
    default: 1
  }
});

function change(delta) {
  const next = Number(model.value) + delta;
  model.value = Math.min(props.max, Math.max(props.min, next));
}
</script>

<template>
  <div class="lg-input-number">
    <button
      type="button"
      class="lg-input-number__btn"
      :disabled="model <= min"
      aria-label="减少"
      @click="change(-step)"
    >
      −
    </button>
    <input
      v-model.number="model"
      type="number"
      class="lg-input-number__field"
      :min="min"
      :max="max"
      :step="step"
    />
    <button
      type="button"
      class="lg-input-number__btn"
      :disabled="model >= max"
      aria-label="增加"
      @click="change(step)"
    >
      +
    </button>
  </div>
</template>
