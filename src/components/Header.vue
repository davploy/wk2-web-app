<script setup>
import { ref } from "vue"

// Define props
defineProps(['title'])

</script>

<template>
  <div id="top-bar">
    <div id="title-container">
      <h2>{{  title }}</h2>
    </div>
  </div>
</template>

<style scoped>
#top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: rgb(255, 255, 255);
}

#title-container {
  display: flex;
  align-items: center;
  color: rgb(0, 0, 0);
  margin-right: 1.5rem;
}
</style>