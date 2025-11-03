<template>
  <div id="app">
    {{ message }}
  </div>
</template>
<script setup>
import { ref } from 'vue'
const message = ref('VueJS_intro exercise successful!')
</script>

<style scoped></style>
