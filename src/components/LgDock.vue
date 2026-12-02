<script setup>
const active = defineModel({ type: [String, Number], default: '' });

defineProps({
  items: {
    type: Array,
    default: () => []
  }
});
</script>

<template>
  <div class="lg-dock" role="toolbar">
    <template v-for="item in items" :key="item.value">
      <span class="lg-tooltip" :data-tooltip="item.label">
        <button
          type="button"
          class="lg-dock__btn"
          :class="{ 'is-active': active === item.value }"
          :aria-label="item.label"
          @click="active = item.value"
        >
          <slot :name="`icon-${item.value}`" :item="item">
            <component :is="item.icon" v-if="item.icon" style="font-size: 18px;" />
            <span v-else-if="item.svg" v-html="item.svg" />
          </slot>
        </button>
      </span>
    </template>
    <slot />
  </div>
</template>
