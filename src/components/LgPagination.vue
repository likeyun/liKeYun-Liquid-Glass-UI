<script setup>
import { computed } from 'vue';

const current = defineModel('current', { type: Number, default: 1 });

const props = defineProps({
  total: {
    type: Number,
    default: 0
  },
  pageSize: {
    type: Number,
    default: 10
  },
  showTotal: {
    type: Boolean,
    default: true
  }
});

const totalPages = computed(() => Math.max(1, Math.ceil(props.total / props.pageSize)));
const pages = computed(() => Array.from({ length: totalPages.value }, (_, i) => i + 1));

function go(p) {
  const next = Math.min(totalPages.value, Math.max(1, p));
  current.value = next;
}
</script>

<template>
  <nav class="lg-pagination" aria-label="分页导航">
    <span v-if="showTotal" class="lg-pagination__total">共 {{ total }} 条</span>
    <button
      type="button"
      class="lg-pagination__btn"
      :disabled="current <= 1"
      @click="go(current - 1)"
    >
      上一页
    </button>
    <button
      v-for="p in pages"
      :key="p"
      type="button"
      class="lg-pagination__btn"
      :class="{ 'is-active': p === current }"
      @click="go(p)"
    >
      {{ p }}
    </button>
    <button
      type="button"
      class="lg-pagination__btn"
      :disabled="current >= totalPages"
      @click="go(current + 1)"
    >
      下一页
    </button>
  </nav>
</template>
