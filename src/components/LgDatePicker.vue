<script setup>
import { CalendarOutlined, LeftOutlined, RightOutlined, CloseOutlined } from '@ant-design/icons-vue';
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';

const model = defineModel({ type: String, default: '' });

defineProps({
  placeholder: {
    type: String,
    default: '请选择日期'
  }
});

const today = new Date();
const open = ref(false);
const viewYear = ref(today.getFullYear());
const viewMonth = ref(today.getMonth());
const rootRef = ref(null);

const weekLabels = ['日', '一', '二', '三', '四', '五', '六'];

const daysGrid = computed(() => {
  const firstDay = new Date(viewYear.value, viewMonth.value, 1).getDay();
  const totalDays = new Date(viewYear.value, viewMonth.value + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= totalDays; d++) {
    const mm = String(viewMonth.value + 1).padStart(2, '0');
    const dd = String(d).padStart(2, '0');
    const iso = `${viewYear.value}-${mm}-${dd}`;
    cells.push({
      day: d,
      iso,
      isToday:
        viewYear.value === today.getFullYear() &&
        viewMonth.value === today.getMonth() &&
        d === today.getDate()
    });
  }
  return cells;
});

function prevMonth() {
  if (viewMonth.value === 0) {
    viewYear.value--;
    viewMonth.value = 11;
  } else {
    viewMonth.value--;
  }
}

function nextMonth() {
  if (viewMonth.value === 11) {
    viewYear.value++;
    viewMonth.value = 0;
  } else {
    viewMonth.value++;
  }
}

function pickDate(iso) {
  model.value = iso;
  open.value = false;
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
  <div ref="rootRef" class="lg-datepicker" :class="{ 'is-open': open }">
    <div class="lg-select__control" tabindex="0" @click="open = !open">
      <span v-if="model">{{ model }}</span>
      <span v-else class="lg-select__placeholder">{{ placeholder }}</span>
      <span style="display: inline-flex; align-items: center; gap: 6px;">
        <button
          v-if="model"
          type="button"
          class="lg-select__clear"
          aria-label="清空日期"
          @click.stop="model = ''"
        >
          <CloseOutlined style="font-size: 10px;" />
        </button>
        <CalendarOutlined style="font-size: 14px; opacity: 0.8;" />
      </span>
    </div>

    <div class="lg-datepicker__panel">
      <div class="lg-datepicker__header">
        <button type="button" class="lg-datepicker__nav" aria-label="上个月" @click="prevMonth">
          <LeftOutlined style="font-size: 11px;" />
        </button>
        <span>{{ viewYear }}年 {{ viewMonth + 1 }}月</span>
        <button type="button" class="lg-datepicker__nav" aria-label="下个月" @click="nextMonth">
          <RightOutlined style="font-size: 11px;" />
        </button>
      </div>
      <div class="lg-datepicker__grid">
        <span v-for="w in weekLabels" :key="w" class="lg-datepicker__week">{{ w }}</span>
        <template v-for="(cell, idx) in daysGrid" :key="idx">
          <span v-if="!cell" />
          <button
            v-else
            type="button"
            class="lg-datepicker__day"
            :class="{
              'is-selected': model === cell.iso,
              'is-today': cell.isToday
            }"
            @click="pickDate(cell.iso)"
          >
            {{ cell.day }}
          </button>
        </template>
      </div>
    </div>
  </div>
</template>
