<template>
  <div class="toggle-slider-container">
    <label class="switch">
      <input type="checkbox" v-model="isToggled" @change="toggle">
      <span class="slider round"></span>
    </label>
    <span>{{ title }}</span>
  </div>
</template>

<script setup>
import { ref, defineEmits, defineProps, watch } from 'vue';

const props = defineProps({
  title: String,
  defaultValue: {
    type: Boolean,
    default: false
  }
});

const isToggled = ref(props.defaultValue);
const emit = defineEmits(['update']);

// Watch for changes in isToggled and emit an update event
// watch(isToggled, (newValue) => {
//   emit('update', newValue);
// });

// Function to manually emit and toggle if needed
function toggle() {
  emit('update', isToggled.value);
}
</script>

<style>
/* Styling adjustments for toggle slider with title on the right */
.toggle-slider-container {
  display: flex;
  align-items: center;
  margin: 10px 0px 10px;
  font-size: 14px;
  
}

.switch {
  position: relative;
  display: inline-block;
  width: 60px;
  height: 34px;
  margin-right: 10px; /* Adds some spacing between the slider and the title */
}

.switch input { 
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #ccc;
  transition: .4s;
}

.slider:before {
  position: absolute;
  content: "";
  height: 26px;
  width: 26px;
  left: 4px;
  bottom: 4px;
  background-color: white;
  transition: .4s;
}

input:checked + .slider {
  background-color: #000000;
}

input:focus + .slider {
  box-shadow: 0 0 1px #000000;
}

input:checked + .slider:before {
  transform: translateX(26px);
}

.slider.round {
  border-radius: 34px;
}

.slider.round:before {
  border-radius: 50%;
}
</style>
