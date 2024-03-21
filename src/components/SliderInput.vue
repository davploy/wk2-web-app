<script setup>
import { ref, defineProps, defineEmits } from "vue";

// Define properties that you will be able to access from parent component. 

const props = defineProps(['title', 'min', 'max', 'step', 'val'])

// Define events that will be accessible from parent component
const emits = defineEmits(['update']);

const sliderValue = ref(props.val);  

function emitValueUpdate() {
  emits("update", sliderValue.value, props.title);
}
</script>

<template>
<div id="slider-input">
	<form class="definition-input">
			<label class="input-title" for="range-slider">{{ props.title }}</label>

			<input type="range" class="modern-range"
			:min="props.min" 
      :max="props.max" 
      :step="props.step"
			v-model="sliderValue" 
      @mouseup="emitValueUpdate"
			/>
      <input type="number" id="text-input"
             :min="props.min" 
             :max="props.max" 
             v-model="sliderValue" 
             @input="emitValueUpdate" />
	</form>
</div>
</template>

<style scoped>
.modern-range {
  -webkit-appearance: none;
  width: 100%;
  background: linear-gradient(90deg, #dadada, #000000);
  height: 5px;
  border-radius: 15px;
  margin: 4px 0px;
}

.modern-range::-webkit-slider-thumb {
  -webkit-appearance: none;
  height: 15px;
  width: 15px;
  border-radius: 15px;
  background-color: rgb(0, 0, 0);
  cursor: pointer;
}

#text-input {
  width: 50px;
  margin: 10px 0px 5px 0px;
}

</style>
