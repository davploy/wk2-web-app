<script setup>
import { ref, computed } from "vue";

// Define props
const props = defineProps({
  title: String,
  val: Boolean,
});

// Define emits
const emits = defineEmits(["update"]);

// Create a computed property to sync the prop with the internal state
const toggleValue = computed({
  get: () => props.val,
  set: (newValue) => {
    emits("update", newValue, props.title);
  },
});

// Expose a method to update the toggle value programmatically
function setToggleValue(newValue) {
  toggleValue.value = newValue;
}

defineExpose({
  setToggleValue,
});
</script>

<template>
  <form class="definition-input">
    <label class="input-title" for="toggle">{{ props.title }}</label>
    <div class="checkbox-wrapper-22">
      <label class="switch" for="checkbox">
        <input
          type="checkbox"
          id="checkbox"
          v-model="toggleValue"
        />
        <div class="slider round"></div>
      </label>
    </div>
  </form>
</template>
