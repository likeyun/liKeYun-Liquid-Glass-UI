<script setup>
import { ref, computed } from 'vue';

const props = defineProps({
  columns: {
    type: Array,
    default: () => []
  },
  data: {
    type: Array,
    default: () => []
  },
  rowKey: {
    type: String,
    default: 'id'
  },
  emptyText: {
    type: String,
    default: '暂无数据'
  }
});

const sortKey = ref('');
const sortOrder = ref(''); // '' | 'asc' | 'desc'

function toggleSort(col) {
  if (!col.sortable) return;
  if (sortKey.value !== col.key) {
    sortKey.value = col.key;
    sortOrder.value = 'asc';
  } else if (sortOrder.value === 'asc') {
    sortOrder.value = 'desc';
  } else {
    sortKey.value = '';
    sortOrder.value = '';
  }
}

const sortedData = computed(() => {
  if (!sortKey.value || !sortOrder.value) return props.data;
  const key = sortKey.value;
  const dir = sortOrder.value === 'asc' ? 1 : -1;
  return [...props.data].sort((a, b) => {
    const va = a[key];
    const vb = b[key];
    if (va === vb) return 0;
    return va > vb ? dir : -dir;
  });
});
</script>

<template>
  <div class="lg-table-wrap">
    <table class="lg-table">
      <thead>
        <tr>
          <th v-for="col in columns" :key="col.key" :style="col.width ? { width: col.width } : undefined">
            <button
              v-if="col.sortable"
              type="button"
              class="lg-table__th-btn"
              @click="toggleSort(col)"
            >
              <span>{{ col.title }}</span>
              <span class="lg-table__sort">
                {{ sortKey === col.key ? (sortOrder === 'asc' ? '▲' : '▼') : '⇅' }}
              </span>
            </button>
            <span v-else>{{ col.title }}</span>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="sortedData.length === 0">
          <td :colspan="columns.length" style="text-align: center; padding: 32px; opacity: 0.7;">
            {{ emptyText }}
          </td>
        </tr>
        <tr v-for="(row, rIdx) in sortedData" v-else :key="row[rowKey] ?? rIdx">
          <td v-for="col in columns" :key="col.key">
            <slot :name="`cell-${col.key}`" :row="row" :value="row[col.key]" :index="rIdx">
              {{ row[col.key] }}
            </slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
