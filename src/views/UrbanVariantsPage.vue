<script setup>
import { computed, onBeforeUnmount, ref, watch } from "vue"
import UrbanCarousel from "../components/UrbanCarousel.vue"
import { clearInfoPanel, setInfoPanel } from "../stores/infoPanelStore"

const imageModules = import.meta.glob(
  "../assets/urban-variantes/*.jpg",
  { eager: true, import: "default" }
)

const images = computed(() => {
  return Object.entries(imageModules)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([, src]) => src)
})

const activeIndex = ref(0)

const variantDescriptions = [
  {
    title: "Urban Variant 01",
    description: "Description for Urban Variant 01."
  },
  {
    title: "Urban Variant 02",
    description: "Description for Urban Variant 02."
  },
  {
    title: "Urban Variant 03",
    description: "Description for Urban Variant 03."
  }
]

const activeVariant = computed(() => {
  return variantDescriptions[activeIndex.value] || null
})

watch(
  activeVariant,
  (variant) => {
    if (variant) {
      setInfoPanel({
        title: "Urban Variants",
        entries: [variant]
      })
    } else {
      setInfoPanel({ title: "Urban Variants", entries: [] })
    }
  },
  { immediate: true }
)

onBeforeUnmount(() => {
  clearInfoPanel()
})
</script>

<template>
  <div id="page-content" class="container">
    <h2>Urban Variants</h2>
    <p>Explore the Urban Variants collection and related project material here.</p>
    <UrbanCarousel
      :images="images"
      v-model:activeIndex="activeIndex"
      emptyMessage="Add images to `src/assets/urban-variantes/` (01.jpg, 02.jpg, 03.jpg)."
    />
  </div>
</template>
