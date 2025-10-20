<script setup>

import { ref, computed, watch } from "vue";
import Header from "./components/Header.vue"
import GeometryView from "./components/GeometryView.vue"
import SliderInput from "./components/SliderInput.vue"
import TogglePreview from "./components/TogglePreview.vue"
import ToggleSwitch from "./components/ToggleSwitch.vue"
import ComputeButton from "./components/ComputeButton.vue"
import DownloadButton from "./components/DownloadButton.vue"
import DropdownSelector from "./components/DropdownSelector.vue"
import UploadSTL from "./components/UploadSTL.vue"
import { store } from "./stores/storeSingletons"

//import Grasshopper definition for assets
import def from './assets/250925-04-Bulldog.gh' 

//updated 250224
console.log("Adv3d Bulldog Appserver v1.7.2")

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
let VoxelSizeValue = ref(0.500)

let LoftPositionName = ref("Loft Position")
let LoftPositionValue = ref(50)

let LinerThicknessName = ref("Liner Thickness")
let LinerThicknessValue = ref(3.0)



// Toggle inputs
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
const toggleValues = ref({});

let isVase = false
let isAdjustLoft = false

let encodedFile = ref(null);
let isButtonDisabled = ref(false)

let dropdownName = ref("Lock Type")
let dropdownIndex = ref(0)
const dropdownOptions = [
  { label: "Coyote", value: 0 },
  { label: "Bulldog", value: 1 },
  { label: "Kiss", value: 4 },
  { label: "None", value: 3 },

];

let dropdownLanyardName = ref("Lanyard Exit Rotation")
let dropdownLanyardIndex = ref(0)
const LanyardOptions = [
  { label: "0 degrees", value: 0 },
  { label: "90 degrees", value: 0.5 },
  { label: "180 degrees", value: 1 },
  { label: "270 degrees", value: 1.5 },

];

///.............................................
let path = def //path to the Grasshopper definition
let data = ref({})
let metadata = ref([])
let compute = ref(false)
const childRef = ref(null)

// update Input Values
function updateValue(newValue, parameterName) {
  console.log(parameterName, newValue)
  if (parameterName === SocketThicknessName.value) {
    SocketThicknessValue.value = newValue
  }
  // else if (parameterName === OuterLoftPosName.value) {
  //   OuterLoftPosValue.value = newValue
  // } 
  // else if (parameterName === InnerLoftPosName.value) {
  //   InnerLoftPosValue.value = newValue
  // } 
  // else if (parameterName === SplitPlaneName.value) {
  //   SplitPlaneValue.value = newValue
  // } 
  // else if (parameterName === TongueLengthName.value) {
  //   TongueLengthValue.value = newValue
  // } 
  else if (parameterName === VoxelSizeName.value) {
    VoxelSizeValue.value = newValue
  } 
  else if (parameterName === dropdownName.value) {
    dropdownIndex.value = newValue
    console.log(newValue)
  }
  else if (parameterName === LoftPositionName.value) {
    LoftPositionValue.value = newValue
  }
  else if (parameterName === dropdownLanyardName.value) {
    dropdownLanyardIndex.value = newValue
  }
}




// update Toggle  Values
function updateToggleValue(id, value) {
  toggleValues[id] = value;
  console.log(id, value)

  if (id === ToggleFlipName.value) {
    ToggleFlipValue.value = value
  }
  else if (id === ToggleSplitName.value) {
    ToggleSplitValue.value = value
  }
  else if (id === ToggleDistalName.value) {
    ToggleDistalValue.value = value
    isVase = ToggleDistalValue.value 
    
  }
  else if (id === ToggleVaseName.value) {
    ToggleVaseValue.value = value
  }
  else if (id === ToggleRunDendroName.value) {
    ToggleRunDendroValue.value = value
  }
  else if (id === ToggleAdjustLoftName.value) {
    ToggleAdjustLoftValue.value = value
    isAdjustLoft = ToggleAdjustLoftValue.value
  }
  else if (id === ToggleCreateFlexibleName.value) {
    ToggleCreateFlexibleValue.value = value
  }
  else if (id === TogglePrintSocketSolidName.value) {
    TogglePrintSocketSolidValue.value = value
  }
  else if (id === LinerThicknessName.value) {
    LinerThicknessValue.value = value
  }

}

// update Preview  Values
function updatePreviewValue(id, value) {


  if (id === InputMeshToggleName.value) {
    InputMeshToggleValue.value = value
  }
 
 else if (id === LockBodyToggleName.value) {
    LockBodyToggleValue.value = value
  }
  else if (id === RingToggleName.value) {
    RingToggleValue.value = value
  }
  else if (id === CutBodyToggleName.value) {
    CutBodyToggleValue.value = value
  }
  else if (id === SocketToggleName.value) {
    SocketToggleValue.value = value
  }
  else if (id === InnerLoftsToggleName.value) {
    InnerLoftsToggleValue.value = value
  }
  else if (id === OuterLoftsToggleName.value) {
    OuterLoftsToggleValue.value = value
  }
  else if (id === DimsToggleName.value) {
    DimsToggleValue.value = value
  }
  else if (id === SplitPlanesToggleName.value) {
    SplitPlanesToggleValue.value = value
  }
  else if (id === SingleMeshToggleName.value) {
    SingleMeshToggleValue.value = value
  }
  else if (id === LowerMeshToggleName.value) {
    LowerMeshToggleValue.value = value
  }
  else if (id === UpperMeshToggleName.value) {
    UpperMeshToggleValue.value = value
  }



}

// update STL Data
function updateStlData(newData) {
  encodedFile.value = newData
  isButtonDisabled.value = false
  compute.value = true

}

//receive metadata from GeometryView component if any
function receiveMetedata(newMetadata) {
  metadata.value = newMetadata
  runCompute.value = false

}


function runCompute(newVal) {
  compute.value = newVal
}

const downloadSTL = () => {
  console.log('Button was clicked!');
  if (childRef.value) {
    childRef.value.downloadStl();
  }
};

// compute ref of data to pass to compute
const computeData = computed(() => {
  data = {
    ["encodedFile"]: encodedFile.value,
    [dropdownName.value]: Number(dropdownIndex.value),

    [ToggleFlipName.value]: ToggleFlipValue.value,
    [ToggleSplitName.value]: ToggleSplitValue.value,
    [ToggleDistalName.value]: ToggleDistalValue.value,
    [ToggleVaseName.value]: ToggleVaseValue.value,
    [ToggleRunDendroName.value]: ToggleRunDendroValue.value,
    [ToggleAdjustLoftName.value]: ToggleAdjustLoftValue.value,
    [SocketThicknessName.value]: SocketThicknessValue.value,
    // [OuterLoftPosName.value]: OuterLoftPosValue.value,
    // [InnerLoftPosName.value]: InnerLoftPosValue.value,
    // [SplitPlaneName.value]: SplitPlaneValue.value,
    // [TongueLengthName.value]: TongueLengthValue.value,
    [VoxelSizeName.value]: VoxelSizeValue.value,
    [LoftPositionName.value]: LoftPositionValue.value,
    [LinerThicknessName.value]: LinerThicknessValue.value,
    [ToggleCreateFlexibleName.value]: ToggleCreateFlexibleValue.value,
    [TogglePrintSocketSolidName.value]: TogglePrintSocketSolidValue.value,
    [dropdownLanyardName.value]: Number(dropdownLanyardIndex.value),

  };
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
    

  };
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

<!-- Template is a HTML-based syntax that allows you to bind the rendered DOM elements
with data, objects, functions etc. -->
<template>
  <Header title="Advanced3D Web App"></Header>


  <div id="content">

    <div id="sidebar" class="container">

      <div id="Inputs">
        <!-- <h2>Inputs</h2> -->

        <!-- Input File component -->
        <UploadSTL @encodedStl="updateStlData" />
        <hr>

        <DropdownSelector
        
        title="Lock Type"
        :options = dropdownOptions
        @update="updateValue">
        </DropdownSelector>

        <DropdownSelector ToggleSwitch v-if="dropdownIndex == 4"
  
        title="Lanyard Exit Rotation"
        :options = LanyardOptions
        @update="updateValue">
        </DropdownSelector>
      
        <!-- Input Sliders components -->
        <SliderInput 
        :title="SocketThicknessName" 
        :min="2" 
        :max="8" 
        :step=".1" 
        :val="SocketThicknessValue"
        @update="updateValue">
        </SliderInput>

        <!-- <SliderInput 
        :title="OuterLoftPosName" 
        :min="0" 
        :max="500" 
        :step="1" 
        :val="OuterLoftPosValue"  
        @update="updateValue">
        </SliderInput> -->
<!-- 
        <SliderInput 
        :title="InnerLoftPosName" 
        :min="0" 
        :max="500" 
        :step="1" 
        :val="InnerLoftPosValue"
        @update="updateValue">
        </SliderInput> -->

        <!-- <SliderInput 
        :title="SplitPlaneName" 
        :min="0" 
        :max="500" 
        :step="1" 
        :val="SplitPlaneValue" 
        @update="updateValue">
        </SliderInput> -->

        <!-- <SliderInput 
        :title="TongueLengthName" 
        :min="0" 
        :max="50" 
        :step="1" 
        :val="TongueLengthValue"
        @update="updateValue">
        </SliderInput> -->

        <SliderInput 
        :title="VoxelSizeName" 
        :min="0" 
        :max="1" 
        :step=".001" 
        :val="VoxelSizeValue" 
        @update="updateValue">
        </SliderInput>

        <!-- Input Switches components-->
        
        <ToggleSwitch :title="ToggleCreateFlexibleName" :defaultValue="ToggleCreateFlexibleValue"
        @update="updateToggleValue(ToggleCreateFlexibleName, $event)" />
        
        <SliderInput v-if="ToggleCreateFlexibleValue"
        :title="LinerThicknessName" 
        :min="0.0" 
        :max="10.0" 
        :step=".1" 
        :val="LinerThicknessValue"
        @update="updateValue">
        </SliderInput>

        <ToggleSwitch :title="TogglePrintSocketSolidName" :defaultValue="TogglePrintSocketSolidValue"
        @update="updateToggleValue(TogglePrintSocketSolidName, $event)" />
        
        <ToggleSwitch v-if="dropdownIndex !== 4" :title="ToggleFlipName" :defaultValue="ToggleFlipValue"
          @update="updateToggleValue(ToggleFlipName, $event)" />

          <ToggleSwitch :title="ToggleSplitName" :defaultValue="ToggleSplitValue"
          @update="updateToggleValue(ToggleSplitName, $event)" />

          <ToggleSwitch :title="ToggleDistalName" :defaultValue="ToggleDistalValue"
          @update="updateToggleValue(ToggleDistalName, $event)" />

          <ToggleSwitch v-if="isVase"  :title="ToggleVaseName" :defaultValue="ToggleVaseValue"
          @update="updateToggleValue(ToggleVaseName, $event)" />

          <ToggleSwitch :title="ToggleAdjustLoftName" :defaultValue="ToggleAdjustLoftValue"
          @update="updateToggleValue(ToggleAdjustLoftName, $event)" />

          <SliderInput v-if="isAdjustLoft"
        :title="LoftPositionName" 
        :min="0" 
        :max="100" 
        :step="1" 
        :val="LoftPositionValue" 
        @update="updateValue">
        </SliderInput>


        <ToggleSwitch :title="ToggleRunDendroName" :defaultValue="ToggleRunDendroValue"
          @update="updateToggleValue(ToggleRunDendroName, $event)" />

        <!-- Compute Button component-->
        <ComputeButton title="Update Preview" @click="runCompute" :isDisabled="isButtonDisabled" />

      </div>




      <!-- <div id="previews">
        <h2>Previews</h2> -->

        <!-- <TogglePreview :title="InputMeshToggleName" :defaultValue="InputMeshToggleValue"
          @update="updatePreviewValue(InputMeshToggleName, $event )"></TogglePreview>

        <TogglePreview :title="LockBodyToggleName" :defaultValue="LockBodyToggleValue"
          @update="updatePreviewValue(LockBodyToggleName, $event )"></TogglePreview>

        <TogglePreview :title="SocketToggleName" :defaultValue="SocketToggleValue"
          @update="updatePreviewValue(SocketToggleName, $event)"></TogglePreview>

        <TogglePreview :title="CutBodyToggleName" :defaultValue="CutBodyToggleValue"
          @update="updatePreviewValue(CutBodyToggleName, $event )"></TogglePreview>

        <TogglePreview :title="RingToggleName" :defaultValue="RingToggleValue"
          @update="updatePreviewValue(RingToggleName, $event )"></TogglePreview>

        <TogglePreview :title="InnerLoftsToggleName" :defaultValue="InnerLoftsToggleValue"
          @update="updatePreviewValue(InnerLoftsToggleName, $event)"></TogglePreview>

        <TogglePreview :title="OuterLoftsToggleName" :defaultValue="OuterLoftsToggleValue"
          @update="updatePreviewValue(OuterLoftsToggleName, $event )"></TogglePreview>

        <TogglePreview :title="DimsToggleName" :defaultValue="DimsToggleValue"
          @update="updatePreviewValue(DimsToggleName, $event )"></TogglePreview>

        <TogglePreview :title="SplitPlanesToggleName" :defaultValue="SplitPlanesToggleValue"
          @update="updatePreviewValue(SplitPlanesToggleName, $event )"></TogglePreview>

        <div id="dendro-outputs">
        <TogglePreview :title="SingleMeshToggleName" :defaultValue="SingleMeshToggleValue"
          @update="updatePreviewValue(SingleMeshToggleName, $event )"></TogglePreview>

        <TogglePreview :title="LowerMeshToggleName" :defaultValue="LowerMeshToggleValue"
          @update="updatePreviewValue(LowerMeshToggleName, $event )"></TogglePreview>

        <TogglePreview :title="UpperMeshToggleName" :defaultValue="UpperMeshToggleValue"
          @update="updatePreviewValue(UpperMeshToggleName, $event )"></TogglePreview>
        </div> -->


      <!-- </div> -->

      <!-- <hr> -->


      
      <!-- download STL button component -->
      <DownloadButton title="Download My Socket" @click="downloadSTL" />

    </div>

    <div id="viewer" class="container">
      <div v-show="store.computing"  class="loader__element" ></div>
      <!-- <div v-show="store.computing"  class="loader__text" >
        Hold tight... we 
      </div> -->

      <!-- GeometryView component  -->
      <GeometryView 
        :data="computeData" 
        :previewData = "previewData" 
        :path="path" 
        :runCompute="compute" 
        :socket="ToggleRunDendroValue" 
        @updateMetadata="receiveMetedata"
        ref="childRef" />

    </div>
  
    <div v-show="store.computing" id= "computing-popup"> 
      Hold Tight!  We are creating your socket now...
    </div>

  </div>

</template>


<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;


  background-color: rgb(255, 255, 255);
  color: rgb(0, 0, 0);
}


h2 {
  font-size: 1.125rem;
  font-weight: 600;
  letter-spacing: 0.01em;
}

#content {
  display: flex;
  height: calc(100vh - 71px);

}

#sidebar {
  width: 340px;
  padding: 10px;
  margin: 5px;
  overflow: auto;
}

#viewer {
  width: calc(100% - 340px);

}

#dendro-outputs {
  background-color: #f3f3f3;
}

.container {
  border-style: dotted;
  border-width: 1px;
  margin: 5px;


}


::-webkit-scrollbar {
  width: 4px;
  border: 1px solid #d5d5d5;
}

::-webkit-scrollbar-track {
  border-radius: 0;
  background: #eeeeee;
}

::-webkit-scrollbar-thumb {
  border-radius: 0;
  background: #b0b0b0;
}

.metadata {
  margin-top: 30px;
  padding: 5px;
  background-color: #ffffff;
  font-family: 'Roboto Mono', monospace;
  font-size: 1rem;
  text-align: left;
  color: black;
  margin-bottom: 1rem;

}

#previews {
  margin-top: 20px;
}



:root {
  --main-color: #111;
  --loader-color: #0db5f1;
  --back-color: #ceeaf4;
  --time: 3s;
  --size: 3px;
}

.loader {
	background-color: var(--main-color);
	overflow: hidden;
  width: 100%;
  height: 100%;
  position: fixed;
  top: 0; left: 0;
  display: flex;
  align-items: center;
  align-content: center; 
  justify-content: flex-start;  
	z-index: 100000;
}

#computing-popup{

  position: absolute;
  display: flex;
  flex-flow: column nowrap; 
  top: 35%;
  left: 45%;
  background-color: rgba(255, 255, 255, 0.8);
  width: 30%;
  height: 30%;
  /* text centered and white */
  color: rgb(0, 0, 0);
  text-align: center;
  justify-content: center; 
  border-radius: 10px;

  
  
  font-size: 1.2rem;
  pointer-events: none;
  user-select: none;
  z-index: 100000;
  

}

.loader__text {

  position: absolute;
  font-family: 'calibri';
  font-size: 1rem;  
  font-style: italic;
  /* font color gray */
  color: #808080;
  margin-left: 5px;
  margin-top: 2px;

}

.loader__element {
	height: var(--size);
	width: 100%;
	background: var(--back-color);

}

.loader__element:before {
	content: '';
	display: block;
	background-color: var(--loader-color);
	height: var(--size);
	width: 0;
  animation: getWidth var(--time) ease-in infinite;
}

@keyframes getWidth {
	100% { width: 100%; }
}
</style>
