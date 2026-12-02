import { reactive } from 'vue';

const toasts = reactive([]);
let seed = 0;

/**
 * 通用液态玻璃轻提示组合式函数
 */
export function useToast() {
  function showToast(message, type = 'info', duration = 2800) {
    const id = ++seed;
    toasts.push({ id, message, type, leaving: false });

    if (duration > 0) {
      setTimeout(() => dismissToast(id), duration);
    }
    return id;
  }

  function dismissToast(id) {
    const target = toasts.find((t) => t.id === id);
    if (!target || target.leaving) return;
    target.leaving = true;
    setTimeout(() => {
      const idx = toasts.findIndex((t) => t.id === id);
      if (idx !== -1) toasts.splice(idx, 1);
    }, 260);
  }

  return {
    toasts,
    showToast,
    dismissToast
  };
}
