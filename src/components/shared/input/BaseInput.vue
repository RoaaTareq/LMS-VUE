<template>
  <div class="base-input-wrapper">
    <input
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :class="inputClasses"
      :style="inputStyle"
      @input="onInput"
      @blur="$emit('blur')"
      @focus="$emit('focus')"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

type InputType =
  | "text"
  | "email"
  | "password"
  | "number"
  | "search"
  | "tel";

interface Props {
  modelValue: string | number;
  type?: InputType;
  placeholder?: string;
  width?: string | number;
  height?: string | number;
  bg?: string;
  className?: string;
  disabled?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  type: "text",
  placeholder: "",
  width: "100%",
  height: "40px",
  bg: "#ffffff",
  className: "",
  disabled: false,
});

const emit = defineEmits<{
  (e: "update:modelValue", value: string | number): void;
  (e: "blur"): void;
  (e: "focus"): void;
}>();

const inputStyle = computed(() => ({
  width:
    typeof props.width === "number" ? `${props.width}px` : props.width,
  height:
    typeof props.height === "number" ? `${props.height}px` : props.height,
  background: props.bg,
}));

const inputClasses = computed(() => [
  "base-input",
  props.className,
  { disabled: props.disabled },
]);

const onInput = (event: Event) => {
  const target = event.target as HTMLInputElement;
  emit("update:modelValue", target.value);
};
</script>

<style scoped>
.base-input {
  padding: 0 12px;
  border-radius: 8px;
  border: 1px solid #d1d5db;
  font-size: 14px;
  outline: none;
  transition: all 0.2s ease;
}

.base-input:focus {
  border-color: #4f46e5;
  box-shadow: 0 0 0 2px rgba(79, 70, 229, 0.2);
}

.disabled {
  background: #f3f4f6;
  cursor: not-allowed;
}
</style>
