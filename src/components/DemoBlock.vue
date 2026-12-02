<script setup>
import { ref, computed, watch } from 'vue';

const props = defineProps({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    default: ''
  },
  vueCode: {
    type: String,
    default: ''
  },
  htmlCode: {
    type: String,
    default: ''
  },
  frameworkMode: {
    type: String,
    default: 'vue'
  },
  stageClass: {
    type: String,
    default: ''
  },
  stageStyle: {
    type: [String, Object],
    default: undefined
  },
  defaultOpen: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['copied']);

const isOpen = ref(props.defaultOpen);
const localTab = ref(props.frameworkMode);

watch(
  () => props.frameworkMode,
  (val) => {
    localTab.value = val;
  }
);

const activeCode = computed(() =>
  localTab.value === 'vue' ? props.vueCode : props.htmlCode
);

async function copyCode() {
  const text = activeCode.value;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }
  emit('copied', localTab.value === 'vue' ? 'Vue 3 (setup) 代码已复制' : 'HTML + CSS 代码已复制');
}
</script>

<template>
  <div class="demo-box">
    <div class="demo-stage" :class="stageClass" :style="stageStyle">
      <slot />
    </div>

    <div class="demo-meta">
      <div class="demo-meta__info">
        <h3>{{ title }}</h3>
        <p>{{ description }}</p>
      </div>

      <div class="demo-meta__actions">
        <div v-if="vueCode && htmlCode" class="code-mode-tabs" role="group" aria-label="代码格式切换">
          <button
            type="button"
            class="code-mode-tab"
            :class="{ 'is-active': localTab === 'vue' }"
            @click="localTab = 'vue'; isOpen = true"
          >
            Vue 3 (setup)
          </button>
          <button
            type="button"
            class="code-mode-tab is-css"
            :class="{ 'is-active': localTab === 'html' }"
            @click="localTab = 'html'; isOpen = true"
          >
            HTML + CSS
          </button>
        </div>

        <button class="code-btn" type="button" @click="copyCode">
          复制代码
        </button>
        <button
          class="code-btn"
          :class="{ 'is-active': isOpen }"
          type="button"
          @click="isOpen = !isOpen"
        >
          {{ isOpen ? '</> 收起代码' : '</> 展开代码' }}
        </button>
      </div>
    </div>

    <div v-show="isOpen" class="demo-code">
      <pre>{{ activeCode }}</pre>
    </div>
  </div>
</template>
