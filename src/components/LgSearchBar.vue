<script setup>
import { SearchOutlined } from '@ant-design/icons-vue';
import LgGelButton from './LgGelButton.vue';

const model = defineModel({ type: String, default: '' });

defineProps({
  placeholder: {
    type: String,
    default: '请输入关键字搜索'
  },
  buttonText: {
    type: String,
    default: '搜索'
  },
  compact: {
    type: Boolean,
    default: false
  },
  active: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['search']);

function handleSearch() {
  emit('search', model.value);
}
</script>

<template>
  <div
    class="lg-search-bar"
    :class="{
      'lg-search-bar--compact': compact,
      'is-active': active
    }"
  >
    <span class="lg-search-bar__icon" aria-hidden="true">
      <slot name="icon">
        <SearchOutlined style="font-size: 20px;" />
      </slot>
    </span>
    <input
      v-model="model"
      class="lg-search-bar__input"
      type="text"
      :placeholder="placeholder"
      @keyup.enter="handleSearch"
    />
    <LgGelButton @click="handleSearch">
      <slot name="button">{{ buttonText }}</slot>
    </LgGelButton>
  </div>
</template>
