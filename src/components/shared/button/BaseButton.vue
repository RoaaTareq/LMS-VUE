<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    :class="buttonClasses"
    :style="buttonStyle"
    @click="onClick"
  >
    <span v-if="loading">Loading...</span>
    <slot v-else />
  </button>
</template>

<script lang="ts">
import { defineComponent, computed } from "vue";

type ButtonVariant = "primary" | "secondary" | "danger";
type ButtonSize = "sm" | "md" | "lg";

export default defineComponent({
  name: "BaseButton",

  props: {
    type: {
      type: String as () => "button" | "submit" | "reset",
      default: "button",
    },

    variant: {
      default: "primary",
    },

    size: {
      type: String as () => ButtonSize,
      default: "md",
    },

    width: {
      type: [String, Number],
      default: "auto",
    },

    height: {
      type: [String, Number],
      default: "auto",
    },
   bg: {
    type: String,
    default: "",
  },
    className: {
      type: String,
      default: "",
    },

    disabled: {
      type: Boolean,
      default: false,
    },

    loading: {
      type: Boolean,
      default: false,
    },
  },

  emits: ["click"],

  setup(props, { emit }) {
    const buttonClasses = computed(() => [
      "base-btn",
      `variant-${props.variant}`,
      `size-${props.size}`,
      props.className,
      {
        disabled: props.disabled || props.loading,
      },
    ]);
const buttonStyle = computed(() => ({
  width: typeof props.width === "number" ? `${props.width}px` : props.width,
  height: typeof props.height === "number" ? `${props.height}px` : props.height,
  background: props.bg || undefined,
}));


    const onClick = (event: MouseEvent) => {
      if (props.disabled || props.loading) return;
      emit("click", event);
    };

    return {
      buttonClasses,
      buttonStyle,
      onClick,
    };
  },
});
</script>

<style scoped>
.base-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  border: none;
  transition: all 0.2s ease;
}

/* Sizes */
.size-sm {
  padding: 6px 12px;
  font-size: 12px;
}
.size-md {
  padding: 10px 16px;
  font-size: 14px;
}
.size-lg {
  padding: 14px 20px;
  font-size: 16px;
}

/* Variants */
.variant-primary {
  background: #4f46e5;
  color: white;
}
.variant-secondary {
  background: #e5e7eb;
  color: #111827;
}
.variant-danger {
  background: #dc2626;
  color: white;
}

.disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
