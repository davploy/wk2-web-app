<script setup>
import { computed, onBeforeUnmount, ref, watch } from "vue"
import UrbanCarousel from "../components/UrbanCarousel.vue"
import { clearInfoPanel, setInfoPanel } from "../stores/infoPanelStore"

const imageModules = import.meta.glob(
  "../assets/roblox/*.jpg",
  { eager: true, import: "default" }
)

const images = computed(() => {
  return Object.entries(imageModules)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([, src]) => src)
})

const activeIndex = ref(0)

const robloxOverview =
  "TYPES OF ROBLOX'S\nThe standard L-type is based on the most compact form—the cube—kept within maximum depth and height limits to remain a low-rise building. Its floorplans are designed to support long-term adaptability, allowing residents to expand or reduce their apartment over time (the FLEX principle). The roof-to-floor ratio is near optimal for capturing sufficient rainwater and solar gain. Combined with geothermal heating/cooling and photovoltaic panels, the building can cover most of its operational energy needs. The number of households remains below 30, supporting community cohesion.\n\nThe XL-type nearly doubles this capacity for scenarios where higher urban density is desired. The NO FLEX option introduces a narrower floorplan: the adaptability of individual units is removed and replaced by shared rooftop spaces serving the entire building."

const variantDescriptions = [
  {
    title: "Roblox 01",
    tableRows: [
      { label: "FTA", value: "4.7" },
      { label: "TOTAL M2", value: "4265" },
      { label: "FNO M2", value: "3225" },
      { label: "ROOF M2", value: "600" },
      { label: "VOLUME M3", value: "14075" },
      { label: "FACADE M2", value: "3630" },
      { label: "SKIN M2 (F + R)", value: "4230" },
      { label: "COMPACTNESS", value: "3.33" },
      { label: "# FLOORS", value: "8" },
      { label: "HEIGHT", value: "27.1" },
      { label: "UNITS", value: "51" },
      { label: "RAINWATER (L/UNIT)", value: "1176" },
      { label: "SOLAR E (MWH/UNIT)", value: "0.82" },
      { label: "EARTH W/C (MWH/UNIT)", value: "1.94" }
    ]
  },
  {
    title: "Roblox 02",
    tableRows: [
      { label: "FTA", value: "4.5" },
      { label: "TOTAL M2", value: "4390" },
      { label: "FNO M2", value: "3340" },
      { label: "ROOF M2", value: "615" },
      { label: "VOLUME M3", value: "14620" },
      { label: "FACADE M2", value: "3725" },
      { label: "SKIN M2 (F + R)", value: "4340" },
      { label: "COMPACTNESS", value: "3.28" },
      { label: "# FLOORS", value: "9" },
      { label: "HEIGHT", value: "29.4" },
      { label: "UNITS", value: "54" },
      { label: "RAINWATER (L/UNIT)", value: "1132" },
      { label: "SOLAR E (MWH/UNIT)", value: "0.79" },
      { label: "EARTH W/C (MWH/UNIT)", value: "1.86" }
    ]
  },
  {
    title: "Roblox 03",
    tableRows: [
      { label: "FTA", value: "4.8" },
      { label: "TOTAL M2", value: "4525" },
      { label: "FNO M2", value: "3410" },
      { label: "ROOF M2", value: "640" },
      { label: "VOLUME M3", value: "15010" },
      { label: "FACADE M2", value: "3810" },
      { label: "SKIN M2 (F + R)", value: "4450" },
      { label: "COMPACTNESS", value: "3.41" },
      { label: "# FLOORS", value: "10" },
      { label: "HEIGHT", value: "31.8" },
      { label: "UNITS", value: "58" },
      { label: "RAINWATER (L/UNIT)", value: "1098" },
      { label: "SOLAR E (MWH/UNIT)", value: "0.85" },
      { label: "EARTH W/C (MWH/UNIT)", value: "1.75" }
    ]
  },
  {
    title: "Roblox 04",
    tableRows: [
      { label: "FTA", value: "4.6" },
      { label: "TOTAL M2", value: "4180" },
      { label: "FNO M2", value: "3160" },
      { label: "ROOF M2", value: "590" },
      { label: "VOLUME M3", value: "13690" },
      { label: "FACADE M2", value: "3515" },
      { label: "SKIN M2 (F + R)", value: "4105" },
      { label: "COMPACTNESS", value: "3.20" },
      { label: "# FLOORS", value: "7" },
      { label: "HEIGHT", value: "24.6" },
      { label: "UNITS", value: "47" },
      { label: "RAINWATER (L/UNIT)", value: "1210" },
      { label: "SOLAR E (MWH/UNIT)", value: "0.77" },
      { label: "EARTH W/C (MWH/UNIT)", value: "2.02" }
    ]
  },
  {
    title: "Roblox 05",
    tableRows: [
      { label: "FTA", value: "4.9" },
      { label: "TOTAL M2", value: "4680" },
      { label: "FNO M2", value: "3525" },
      { label: "ROOF M2", value: "675" },
      { label: "VOLUME M3", value: "15620" },
      { label: "FACADE M2", value: "3920" },
      { label: "SKIN M2 (F + R)", value: "4595" },
      { label: "COMPACTNESS", value: "3.47" },
      { label: "# FLOORS", value: "11" },
      { label: "HEIGHT", value: "34.2" },
      { label: "UNITS", value: "62" },
      { label: "RAINWATER (L/UNIT)", value: "1055" },
      { label: "SOLAR E (MWH/UNIT)", value: "0.88" },
      { label: "EARTH W/C (MWH/UNIT)", value: "1.63" }
    ]
  },
  {
    title: "Roblox 06",
    tableRows: [
      { label: "FTA", value: "4.4" },
      { label: "TOTAL M2", value: "4050" },
      { label: "FNO M2", value: "3090" },
      { label: "ROOF M2", value: "565" },
      { label: "VOLUME M3", value: "13120" },
      { label: "FACADE M2", value: "3420" },
      { label: "SKIN M2 (F + R)", value: "3985" },
      { label: "COMPACTNESS", value: "3.12" },
      { label: "# FLOORS", value: "6" },
      { label: "HEIGHT", value: "22.4" },
      { label: "UNITS", value: "43" },
      { label: "RAINWATER (L/UNIT)", value: "1265" },
      { label: "SOLAR E (MWH/UNIT)", value: "0.74" },
      { label: "EARTH W/C (MWH/UNIT)", value: "2.11" }
    ]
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
        title: "Roblox",
        topDescription: robloxOverview,
        entries: [variant]
      })
    } else {
      setInfoPanel({
        title: "Roblox",
        topDescription: robloxOverview,
        entries: []
      })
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
    <h2>Roblox</h2>
    <p>Discover the Roblox collection, references, and documentation here.</p>
    <UrbanCarousel
      :images="images"
      v-model:activeIndex="activeIndex"
      emptyMessage="Add images to `src/assets/roblox/` (01.jpg, 02.jpg, 03.jpg)."
    />
  </div>
</template>
