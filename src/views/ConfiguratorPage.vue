<script setup>
import { ref, computed } from "vue"
import GeometryView from "../components/GeometryView.vue"
import SliderInput from "../components/SliderInput.vue"
import ToggleSwitch from "../components/ToggleSwitch.vue"
import ComputeButton from "../components/ComputeButton.vue"
import RenderButton from "../components/RenderButton.vue"
import { store } from "../stores/storeSingletons"

//import Grasshopper definition for assets
import def from "../assets/ROBLOX_compute_01.gh"

//updated 250224
console.log("Adv3d Bulldog Appserver v1.7.3")

let ModuleName = ref("MODULE")
let ModuleValue = ref(720)

let HeightBaseLayersName = ref("HEIGHT BASE LAYERS")
let HeightBaseLayersValue = ref(330)

let BaseLevelsName = ref("BASE LEVELS")
let BaseLevelsValue = ref(2)

let HeightBodyLayersName = ref("HEIGHT BODY LAYERS")
let HeightBodyLayersValue = ref(380)

let BodyLevelsName = ref("BODY LEVELS")
let BodyLevelsValue = ref(6)

let ModuleCountName = ref("MODULE COUNT")
let ModuleCountValue = ref(3)

// Slider inputs
let SocketThicknessName = ref("Socket Thickness")
let SocketThicknessValue = ref(5)

let OuterLoftPosName = ref("Outer Loft Position")
let OuterLoftPosValue = ref(50)

let InnerLoftPosName = ref("Inner Loft Position")
let InnerLoftPosValue = ref(30)

let SplitPlaneName = ref("Split Plane Position")
let SplitPlaneValue = ref(100)

let TongueLengthName = ref("Tongue Length")
let TongueLengthValue = ref(10)

let VoxelSizeName = ref("Resolution in mm")
let VoxelSizeValue = ref(0.5)

let LoftPositionName = ref("Loft Position")
let LoftPositionValue = ref(50)

let LinerThicknessName = ref("Liner Thickness")
let LinerThicknessValue = ref(3.0)

// Toggle inputs
let ThirdTowerName = ref("Third Tower")
let ThirdTowerValue = ref(true)

let ToggleFlipName = ref("Flip Lock Direction")
let ToggleFlipValue = ref(false)

let ToggleSplitName = ref("Split Socket Into 2 Printable Pieces")
let ToggleSplitValue = ref(false)

let ToggleDistalName = ref("Distal Reinforcement")
let ToggleDistalValue = ref(false)

let ToggleVaseName = ref("Vase Mode")
let ToggleVaseValue = ref(false)

let ToggleRunDendroName = ref("Create My Socket")
let ToggleRunDendroValue = ref(false)

let ToggleAdjustLoftName = ref("Adjust loft manually")
let ToggleAdjustLoftValue = ref(false)

let ToggleCreateFlexibleName = ref("Create Inner Flexible Socket")
let ToggleCreateFlexibleValue = ref(false)

let TogglePrintSocketSolidName = ref("Print Socket Solid")
let TogglePrintSocketSolidValue = ref(false)

// Toggle previews
let InputMeshToggleName = ref("Input Mesh")
let InputMeshToggleValue = ref(true)

let LockBodyToggleName = ref("Lock Body")
let LockBodyToggleValue = ref(false)

let RingToggleName = ref("Ring")
let RingToggleValue = ref(false)

let CutBodyToggleName = ref("Cut Body")
let CutBodyToggleValue = ref(true)

let SocketToggleName = ref("Socket")
let SocketToggleValue = ref(true)

let InnerLoftsToggleName = ref("Inner Loft")
let InnerLoftsToggleValue = ref(false)

let OuterLoftsToggleName = ref("Outer Loft")
let OuterLoftsToggleValue = ref(true)

let DimsToggleName = ref("Dims")
let DimsToggleValue = ref(true)

let SplitPlanesToggleName = ref("Split Planes")
let SplitPlanesToggleValue = ref(true)

let SingleMeshToggleName = ref("Single Mesh")
let SingleMeshToggleValue = ref(true)

let LowerMeshToggleName = ref("Lower Mesh")
let LowerMeshToggleValue = ref(true)

let UpperMeshToggleName = ref("Upper Mesh")
let UpperMeshToggleValue = ref(true)

let LinerToggleName = ref("Liner")
let LinerToggleValue = ref(true)

// Object to hold the toggle states
const toggleValues = ref({})

let isVase = false
let isAdjustLoft = false

let encodedFile = ref(null)
let isButtonDisabled = ref(false)

let dropdownName = ref("Lock Type")
let dropdownIndex = ref(0)
const dropdownOptions = [
  { label: "Coyote", value: 0 },
  { label: "Bulldog", value: 1 },
  { label: "Kiss", value: 4 },
  { label: "None", value: 3 }
]

let dropdownLanyardName = ref("Lanyard Exit Rotation")
let dropdownLanyardIndex = ref(0)
const LanyardOptions = [
  { label: "0 degrees", value: 0 },
  { label: "90 degrees", value: 0.5 },
  { label: "180 degrees", value: 1 },
  { label: "270 degrees", value: 1.5 }
]

///.............................................
let path = def //path to the Grasshopper definition
let data = ref({})
let metadata = ref([])
let compute = ref(false)
const childRef = ref(null)

// update Input Values
function updateValue(newValue, parameterName) {
  if (parameterName === ModuleName.value) {
    ModuleValue.value = newValue
    return
  }
  if (parameterName === HeightBaseLayersName.value) {
    HeightBaseLayersValue.value = newValue
    return
  }
  if (parameterName === BaseLevelsName.value) {
    BaseLevelsValue.value = newValue
    return
  }
  if (parameterName === HeightBodyLayersName.value) {
    HeightBodyLayersValue.value = newValue
    return
  }
  if (parameterName === BodyLevelsName.value) {
    BodyLevelsValue.value = newValue
    return
  }
  if (parameterName === ModuleCountName.value) {
    ModuleCountValue.value = newValue
  }
}

// update Toggle  Values
function updateToggleValue(id, value) {
  if (id === ThirdTowerName.value) {
    ThirdTowerValue.value = value
  }
}

//receive metadata from GeometryView component if any
function receiveMetedata(newMetadata) {
  metadata.value = newMetadata
  runCompute.value = false
}

function runCompute(newVal) {
  compute.value = newVal
}

function runRender(newVal) {
  compute.value = newVal
  if (newVal && childRef.value) {
    childRef.value.queueScreenshotAfterCompute()
  }
}

const downloadSTL = () => {
  console.log("Button was clicked!")
  if (childRef.value) {
    childRef.value.downloadStl()
  }
}

// compute ref of data to pass to compute
const computeData = computed(() => {
  data = {
    [ModuleName.value]: ModuleValue.value,
    [HeightBaseLayersName.value]: HeightBaseLayersValue.value,
    [BaseLevelsName.value]: BaseLevelsValue.value,
    [HeightBodyLayersName.value]: HeightBodyLayersValue.value,
    [BodyLevelsName.value]: BodyLevelsValue.value,
    [ModuleCountName.value]: ModuleCountValue.value,
    [ThirdTowerName.value]: ThirdTowerValue.value
  }
  return data
})

// compute ref of data to preview
const previewData = computed(() => {
  data = {
    [InputMeshToggleName.value]: InputMeshToggleValue.value,
    [LockBodyToggleName.value]: LockBodyToggleValue.value,
    [RingToggleName.value]: RingToggleValue.value,
    [CutBodyToggleName.value]: CutBodyToggleValue.value,
    [SocketToggleName.value]: SocketToggleValue.value,
    [InnerLoftsToggleName.value]: InnerLoftsToggleValue.value,
    [OuterLoftsToggleName.value]: OuterLoftsToggleValue.value,
    [DimsToggleName.value]: DimsToggleValue.value,
    [SplitPlanesToggleName.value]: SplitPlanesToggleValue.value,
    [SingleMeshToggleName.value]: SingleMeshToggleValue.value,
    [LowerMeshToggleName.value]: LowerMeshToggleValue.value,
    [UpperMeshToggleName.value]: UpperMeshToggleValue.value,
    [LinerToggleName.value]: LinerToggleValue.value
  }
  return data
})

// using childRef.value.ToggleGeometry, make function that toggles the geometry on when ToggleRunDendroValue is true, and off when false
// watch(ToggleRunDendroValue, (newValue) => {
//   if (childRef.value) {
//     childRef.value.toggleGeometry(newValue, "Input Mesh");
//     childRef.value.toggleGeometry(newValue, "Cut Body");
//   }
// });
</script>

<template>
  <div id="sidebar" class="container">
    <div id="Inputs">
      <!-- <h2>Inputs</h2> -->

      <!-- Input File component -->

      <SliderInput :title="ModuleName" :min="720" :max="810" :step="1" :val="ModuleValue"
        @update="updateValue" />

      <SliderInput :title="HeightBaseLayersName" :min="330" :max="540" :step="1" :val="HeightBaseLayersValue"
        @update="updateValue" />

      <SliderInput :title="BaseLevelsName" :min="1" :max="4" :step="1" :val="BaseLevelsValue"
        @update="updateValue" />

      <SliderInput :title="HeightBodyLayersName" :min="300" :max="405" :step="1" :val="HeightBodyLayersValue"
        @update="updateValue" />

      <SliderInput :title="BodyLevelsName" :min="1" :max="7" :step="1" :val="BodyLevelsValue"
        @update="updateValue" />

      <SliderInput :title="ModuleCountName" :min="1" :max="5" :step="1" :val="ModuleCountValue"
        @update="updateValue" />

      <ToggleSwitch :title="ThirdTowerName" :defaultValue="ThirdTowerValue"
        @update="updateToggleValue(ThirdTowerName, $event)" />

      <!-- Compute Button component-->
      <RenderButton title="Render" @click="runRender" :isDisabled="isButtonDisabled" />
      <ComputeButton title="Preview Plans" @click="runCompute" :isDisabled="isButtonDisabled" />
      <ComputeButton title="View Specifications" @click="runCompute" :isDisabled="isButtonDisabled" />
    </div>
  </div>

  <div id="viewer" class="container">
    <div v-show="store.computing" class="loader__element"></div>
    <!-- <div v-show="store.computing"  class="loader__text" >
      Hold tight... we 
    </div> -->

    <!-- GeometryView component  -->
    <GeometryView :data="computeData" :previewData="previewData" :path="path" :runCompute="compute"
      :socket="ToggleRunDendroValue" @updateMetadata="receiveMetedata" ref="childRef" />
  </div>
</template>
