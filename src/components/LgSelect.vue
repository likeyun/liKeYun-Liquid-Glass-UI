<script setup>
import { DownOutlined, UpOutlined, CheckOutlined, CloseOutlined } from '@ant-design/icons-vue';
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';

const model = defineModel({ type: [String, Number], default: '' });

const props = defineProps({
  options: {
    type: Array,
    default: () => []
  },
  placeholder: {
    type: String,
    default: '请选择'
  },
  searchable: {
    type: Boolean,
    default: true
  },
  clearable: {
    type: Boolean,
    default: true
  }
});

const open = ref(false);
const query = ref('');
const rootRef = ref(null);

const selectedOption = computed(() =>
  props.options.find((opt) => opt.value === model.value)
);

const filteredOptions = computed(() => {
  const q = query.value.trim().toLowerCase();
  if (!q) return props.options;
  return props.options.filter((opt) => opt.label.toLowerCase().includes(q));
});

function selectOption(opt) {
  model.value = opt.value;
  open.value = false;
  query.value = '';
}

function clearValue() {
  model.value = '';
}

function onDocClick(e) {
  if (open.value && rootRef.value && !rootRef.value.contains(e.target)) {
    open.value = false;
  }
}

onMounted(() => document.addEventListener('click', onDocClick));
onBeforeUnmount(() => document.removeEventListener('click', onDocClick));
</script>

<template>
  <div ref="rootRef" class="lg-select" :class="{ 'is-open': open }">
    <div
      class="lg-select__control"
      tabindex="0"
      role="combobox"
      :aria-expanded="open"
      @click="open = !open"
    >
      <span v-if="selectedOption">{{ selectedOption.label }}</span>
      <span v-else class="lg-select__placeholder">{{ placeholder }}</span>
      <span style="display: inline-flex; align-items: center; gap: 6px;">
        <button
          v-if="clearable && model !== ''"
          type="button"
          class="lg-select__clear"
          aria-label="清空选项"
          @click.stop="clearValue"
        >
          <CloseOutlined style="font-size: 10px;" />
        </button>
        <UpOutlined v-if="open" style="font-size: 11px; opacity: 0.7;" />
        <DownOutlined v-else style="font-size: 11px; opacity: 0.7;" />
      </span>
    </div>

    <div class="lg-select__panel">
      <input
        v-if="searchable"
        v-model="query"
        class="lg-select__search"
        type="text"
        placeholder="输入关键字过滤..."
        @click.stop
      />
      <div class="lg-select__options">
        <button
          v-for="opt in filteredOptions"
          :key="opt.value"
          type="button"
          class="lg-select__option"
          :class="{ 'is-selected': opt.value === model }"
          @click="selectOption(opt)"
        >
          <span>{{ opt.label }}</span>
          <CheckOutlined v-if="opt.value === model" style="font-size: 12px;" />
        </button>
        <div v-if="filteredOptions.length === 0" style="padding: 12px; text-align: center; font-size: 12.5px; opacity: 0.65;">
          无匹配选项
        </div>
      </div>
    </div>
  </div>
</template>
