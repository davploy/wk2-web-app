
<script setup>

import { ref, computed } from "vue";

import Header from "./components/Header.vue"
import GeometryView from "./components/GeometryView.vue"
import SliderInput from "./components/SliderInput.vue"
import ToggleInput from "./components/ToggleInput.vue"
import Toggle from "./components/Toggle.vue"
import ToggleSwitch from "./components/ToggleSwitch.vue"
import ComputeButton from "./components/ComputeButton.vue"
import DownloadButton from "./components/DownloadButton.vue"
import UploadSTL from "./components/UploadSTL.vue"

import def from './assets/240320_bulldog_metadata.gh' //import Grasshopper definition for assets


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

let VoxelSizeName = ref("Voxel Size") 
let VoxelSizeValue = ref(0.500) 


// Toggle inputs
let ToggleFlipName = ref("Flip Cut Body")
let ToggleFlipValue = ref(false)

let ToggleSplitName = ref("Enable Split")
let ToggleSplitValue = ref(false)

let ToggleRunDendroName = ref("Run Dendro")
let ToggleRunDendroValue = ref(false)


// Toggle previews
let LockBodyToggleName = ref("LockBody")
let LockBodyToggleValue  = ref(true)

let RingToggleName = ref("Ring")
let RingToggleValue  = ref(true)

let CutBodyToggleName = ref("CutBody")
let CutBodyToggleValue  = ref(true)

let SocketToggleName = ref("Socket")
let SocketToggleValue  = ref(true)

let LoftsToggleName = ref("Lofts")
let LoftsToggleValue  = ref(true)

let DimsToggleName = ref("Dims")
let DimsToggleValue  = ref(true)

let SplitPlanesToggleName = ref("SplitPlanes")
let SplitPlanesToggleValue  = ref(true)

let SingleMeshToggleName = ref("SingleMesh")
let SingleMeshToggleValue  = ref(true)

let LowerMeshToggleName = ref("LowerMesh")
let LowerMeshToggleValue  = ref(true)

let UpperMeshToggleName = ref("UpperMesh")
let UpperMeshToggleValue  = ref(true)



// Object to hold the toggle states
const toggleValues = ref({});


let encodedFile = ref(null);
let isButtonDisabled = ref(false)

///.............................................
let path = def //path to the Grasshopper definition
let data = ref({})
let metadata = ref([])
let compute = ref(false)
const childRef = ref(null)

// Modified to accept and pass an additional 'name' argument
const callChildFunction = (show, geoName) => {
  if (childRef.value) {
    childRef.value.toggleGeometry(show,geoName);
  }
};


function updateValue(newValue, parameterName) {
  if (parameterName === SocketThicknessName.value) {
    SocketThicknessValue.value = newValue
  } 
  else if (parameterName === OuterLoftPosName.value) {
    OuterLoftPosValue.value = newValue
  }else if (parameterName === InnerLoftPosName.value) {
    InnerLoftPosValue.value = newValue
  }else if (parameterName === SplitPlaneName.value) {
    SplitPlaneValue.value = newValue
  }else if (parameterName === TongueLengthName.value) {
    TongueLengthValue.value = newValue
  }else if (parameterName === VoxelSizeName.value) {
    VoxelSizeValue.value = newValue
  }

  // console.log( parameterName + " : " + newValue)
}




// Function to update the state based on toggle component
function updateToggleValue(id, value) {
  toggleValues[id] = value;

  if (id === ToggleFlipName.value) {
    ToggleFlipValue.value = value
  }
  else if (id === ToggleSplitName.value) {
    ToggleSplitValue.value = value
  }
  else if (id === ToggleRunDendroName.value) {
    ToggleRunDendroValue.value = value
  } 
  

}

// Function to update the state based on toggle component
function updateTogglePreviewValue(id, value) {
  toggleValues[id] = value;
  

  if (id === LockBodyToggleName.value) {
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
  else if (id === LoftsToggleName.value) {
    LoftsToggleValue.value = value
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

  console.log(id, value)
  callChildFunction(id, value)


}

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


function runCompute(newVal){
  compute.value = newVal  
}

const downloadSTL = () => {
  console.log('Button was clicked!');
  if (childRef.value) {
    childRef.value.downloadStl();
  }
};

// a computed ref. Vue will keep track of this and update it
const computeData = computed(() => {
  data = {
    ["encodedFile"]: encodedFile.value,
    [ToggleFlipName.value]: ToggleFlipValue.value,
    [ToggleSplitName.value]: ToggleSplitValue.value,
    [ToggleRunDendroName.value]: ToggleRunDendroValue.value,
    [SocketThicknessName.value]: SocketThicknessValue.value,
    [OuterLoftPosName.value]: OuterLoftPosValue.value,
    [InnerLoftPosName.value]: InnerLoftPosValue.value,
    [SplitPlaneName.value]: SplitPlaneValue.value,
    [TongueLengthName.value]: TongueLengthValue.value,
    [VoxelSizeName.value]: VoxelSizeValue.value    

  };
  return data
})


</script>

<!-- Template is a HTML-based syntax that allows you to bind the rendered DOM elements
with data, objects, functions etc. -->
<template>
  <Header title="Advanced3D Web App"></Header>

  <div id="content">
    <div id="sidebar" class="container">
      <h2>Bulldog</h2>
      
      
      <p><!-- enter a description here  --></p>
      
      <hr> 

      <div id="Inputs">
          <h2>Inputs</h2>

      <UploadSTL @encodedStl="updateStlData"/>
      
        <!-- <div>
        <button @click="callChildFunction(true, 'TrueName')">Call Child Function with True</button>
        <button @click="callChildFunction(false, 'FalseName')">Call Child Function with False</button>
        </div> -->

          <SliderInput 
            :title="SocketThicknessName"
            :min = ".1"
            :max = "10"
            :step = ".1"
            :val = "SocketThicknessValue" 
            @update="updateValue"
          ></SliderInput>

          <SliderInput 
            :title="OuterLoftPosName"
            :min = ".1"
            :max = "10"
            :step = ".1"
            :val = "OuterLoftPosValue" 
            @update="updateValue"
          ></SliderInput>

          <SliderInput 
            :title="InnerLoftPosName"
            :min = ".1"
            :max = "100"
            :step = ".001"
            :val = "InnerLoftPosValue" 
            @update="updateValue"
          ></SliderInput>

          <SliderInput 
            :title="SplitPlaneName"
            :min = "0"
            :max = "500"
            :step = "1"
            :val = "SplitPlaneValue" 
            @update="updateValue"
          ></SliderInput>

          <SliderInput 
            :title="TongueLengthName"
            :min = "0"
            :max = "100"
            :step = "1"
            :val = "TongueLengthValue" 
            @update="updateValue"
          ></SliderInput>

          <SliderInput 
            :title="VoxelSizeName"
            :min = "0"
            :max = "1"
            :step = ".001"
            :val = "VoxelSizeValue" 
            @update="updateValue"
          ></SliderInput>

          <!-- <ToggleInput :title="toggleName" :val="toggleValue" @update="updateValue"></ToggleInput> -->

          <ToggleSwitch :title="ToggleFlipName" :defaultValue="ToggleFlipValue" @update="updateToggleValue(ToggleFlipName, $event)" />
          <ToggleSwitch :title="ToggleSplitName" :defaultValue="ToggleSplitValue" @update="updateToggleValue(ToggleSplitName, $event)" /> 
          <ToggleSwitch :title="ToggleRunDendroName" :defaultValue="ToggleRunDendroValue" @update="updateToggleValue(ToggleRunDendroName, $event)" />
          


          <ComputeButton 
          title="Compute" 
          @click="runCompute" 
          :isDisabled="isButtonDisabled"
          />

         </div>

         <hr> 

         <div id="previews">

          <h2>Previews</h2>

        <!-- <button @click="callChildFunction(true, 'TrueName')">Call Child Function with True</button> -->

        <!-- <Toggle :title="SocketToggleName" 
          :defaultValue="SocketToggleValue" 
          @update="callChildFunction( $event, SocketToggleName)"
          ></Toggle> -->

        
          
          <Toggle title="Lock Body" 
          :defaultValue="LockBodyToggleValue" 
          @update="callChildFunction( $event, LockBodyToggleName)"
          ></Toggle>

          <Toggle :title="SocketToggleName" 
          :defaultValue="SocketToggleValue" 
          @update="callChildFunction( $event, SocketToggleName)"
          ></Toggle>

          <Toggle :title="CutBodyToggleName"
          :defaultValue="CutBodyToggleValue"
          @update="callChildFunction( $event, CutBodyToggleName)"
          ></Toggle>

          <Toggle :title="RingToggleName"
          :defaultValue="RingToggleValue"
          @update="callChildFunction( $event, RingToggleName)"
          ></Toggle>

          <Toggle :title="LoftsToggleName"
          :defaultValue="LoftsToggleValue"
          @update="callChildFunction( $event, LoftsToggleName)"
          ></Toggle>

          <Toggle :title="DimsToggleName"
          :defaultValue="DimsToggleValue"
          @update="callChildFunction( $event, DimsToggleName)"
          ></Toggle>

          <Toggle :title="SplitPlanesToggleName"
          :defaultValue="SplitPlanesToggleValue"
          @update="callChildFunction( $event, SplitPlanesToggleName)"
          ></Toggle>

          <Toggle :title="SingleMeshToggleName"
          :defaultValue="SingleMeshToggleValue"
          @update="callChildFunction( $event, SingleMeshToggleName)"
          ></Toggle>
          
          <Toggle :title="LowerMeshToggleName"
          :defaultValue="LowerMeshToggleValue"
          @update="callChildFunction( $event, LowerMeshToggleName)"
          ></Toggle>

          <Toggle :title="UpperMeshToggleName"
          :defaultValue="UpperMeshToggleValue"
          @update="callChildFunction( $event, UpperMeshToggleName)"
          ></Toggle> 







        </div>

        <hr> 
 
        <DownloadButton 
          title="Download STL" 
          @click="downloadSTL"
          />

    </div>
      
    <div id="viewer" class="container">

      <GeometryView
      :data="computeData"
      :path="path"
      :runCompute="compute"
      @updateMetadata="receiveMetedata"
      ref="childRef" 
      />

    </div>
  </div>

</template>

<!-- Style is for CSS styling -->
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

#content{
    
    display: flex;
    height: calc(100vh - 68px);

}

#sidebar{
    
    width:340px;
    padding: 10px;
    margin:5px;
    overflow: auto;
}

#viewer{
    width: calc(100% - 340px);
    
}


.container{

    border-style: dotted;
    border-width: 1px;
    margin:5px;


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




.metadata{

  margin-top: 30px;
  padding: 5px;
  background-color: #ffffff;
  font-family: 'Roboto Mono', monospace;
  font-size: 1rem;
  text-align: left;
  color: black;
  margin-bottom: 1rem;

}

#previews{

  margin-top: 20px;
}

</style>

