<script setup>
import { computed } from "vue"

const props = defineProps({
  images: {
    type: Array,
    default: () => []
  },
  activeIndex: {
    type: Number,
    default: 0
  }
})

const emit = defineEmits(["update:activeIndex"])

const currentImage = computed(() => props.images[props.activeIndex] || "")

function goTo(index) {
  emit("update:activeIndex", index)
}
</script>

<template>
  <div class="urban-carousel">
    <div v-if="props.images.length" class="carousel-frame">
      <img class="carousel-image" :src="currentImage" alt="Urban variant" />
    </div>
    <p v-else class="empty-message">
      Add images to `src/assets/urban-variantes/` (01.jpg, 02.jpg, 03.jpg).
    </p>
    <div v-if="props.images.length" class="dots">
      <button
        v-for="(img, index) in props.images"
        :key="img"
        class="dot"
        :class="{ active: index === props.activeIndex }"
        type="button"
        @click="goTo(index)"
        :aria-label="`Show image ${index + 1}`"
      />
    </div>
  </div>
</template>

<style scoped>
.urban-carousel {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 16px;
}

.carousel-frame {
  width: 100%;
}

.carousel-image {
  width: 100%;
  max-height: 70vh;
  width: 100%;
  object-fit: contain;
  border-radius: 8px;
  background-color: #ffffff;
}

.dots {
  display: flex;
  justify-content: center;
  gap: 8px;
}

.dot {
  width: 12px;
  height: 12px;
  border-radius: 999px;
  border: 1px solid #0c628c;
  background-color: transparent;
  cursor: pointer;
}

.dot.active {
  background-color: #0c628c;
}

.empty-message {
  color: #2c3e50;
}
</style>
