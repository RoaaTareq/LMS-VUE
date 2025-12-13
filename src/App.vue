<!-- App.vue -->
<template>
  <BaseButton 
  @click="submit" 
  width="200px" 
  height="200px"
  bg="#22896e"
  >
    Submit
  </BaseButton>
</template>

<script setup lang="ts">
  import BaseButton from './components/shared/button/BaseButton.vue'


const submit = () => {
  console.log("Submit clicked");
};
</script>
