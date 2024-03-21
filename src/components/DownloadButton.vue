<template>
  <button @click="emitClickEvent">{{ title }}</button>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';

// Define the props this component accepts
const props = defineProps({
  title: String,
});

// Define the emits function to let parent know when button is clicked
const emit = defineEmits(['click']);

// Function to emit the click event
const emitClickEvent = () => {
  emit('click');
};
</script>

<style scoped>

button,   .customUpload {
    width: 100%;
    border: #414141;
    color: white;
    font-weight: bold;
    padding: 10px 15px;
    text-align: center;
    text-decoration: none;
    display: inline-block;
    font-size: 16px;
    margin: 4px 2px;
    cursor: pointer;
    border-radius: 10px;
    transition: all 0.1s ease-in-out;
    
  }
  
  
  button:hover,  .customUpload:hover {
    box-shadow: 3px 3px rgb(46, 46, 46);
  }

</style>