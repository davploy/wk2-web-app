<template>
  <div>
    <button :class="{ 'button-on': isToggled, 'button-off': !isToggled }"  @click="toggle">{{ isToggled ? 'On' : 'Off' }}</button>
    <span>  &nbsp {{ title }}</span>
  </div>
</template>

<script setup>
import { ref, defineEmits, defineProps } from 'vue';

// Define props to receive the title and a default value for the toggle state
const props = defineProps({
  title: String,
  defaultValue: {
    type: Boolean,
    default: true // Default toggle state is 'Off' unless specified
  }
});


// Initialize local state with the default value prop
const isToggled = ref(props.defaultValue);
// Define emits to communicate with parent
const emit = defineEmits(['update']);

// Toggle function
function toggle() {
  isToggled.value = !isToggled.value;
  emit('update', isToggled.value); // Emit the toggle state
}
</script>

<style scoped>
.button-on {
  color: white; /* Text color */
}

.button-off {
  background-color: #ccc; /* Color when toggled off */
  color: white; /* Text color */
}
</style>