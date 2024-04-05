<template>


    
        <div class="button">
            <label for='uploadStl' class='customUpload'
              title="Upload a .stl model"> upload STL </label>
            <input type="file" accept=".stl" id="uploadStl" @change="uploadFile" hidden />
            <span id="stl-chosen" class="fileText">{{selectedFileName}}</span>
        </div>


</template>
  
<script setup>
import { ref } from 'vue';
import { base64ByteArray } from "@/scripts/compute.js";


let uploadDoc = ref(null);

const emits = defineEmits(['encodedStl']);

const selectedFile = ref(null);

const selectedFileName = ref("");


const uploadFile = async (event) => {
    selectedFile.value = event.target.files[0];
    if (!selectedFile.value) {
        return;
    }else{
        console.log(selectedFile.value);
    }


    // get file
    let  file = selectedFile.value
    selectedFileName.value = file.name;

    // try to open 3dm file
    const buffer3dm = await file.arrayBuffer()
    const arr = new Uint8Array(buffer3dm)
    const b64ba = base64ByteArray(arr)

    uploadDoc.value = b64ba


    emits('encodedStl', uploadDoc.value);


}
</script>
  
<style scoped>

#stl-chosen{
    margin-left: 10px;
    color: #333;
    font-size: 0.9em;
}
</style>