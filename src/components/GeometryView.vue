<template>
  <div id="viewport">
    <!-- To this element we will append our 3d scene. -->
    <div id="threejs-container"></div>

  </div>
</template>

<script setup>
// Imports;
import { onMounted, ref, watch, onUpdated } from 'vue'
import * as THREE from "three"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls"
import { Rhino3dmLoader } from "three/addons/loaders/3DMLoader.js"
import { runCompute } from "@/scripts/compute.js"
import { loadRhino } from "@/scripts/compute.js";
import { STLExporter } from "@/scripts/STLExporter.js";


const loader = new Rhino3dmLoader()
loader.setLibraryPath('https://cdn.jsdelivr.net/npm/rhino3dm@8.0.0-beta2/')


const props = defineProps(["data", "previewData", "path", "runCompute", "socket"]);
const emits = defineEmits(["updateMetadata"]);
const hasZoomedToExtents = ref(false)


watch(() => props.runCompute, (newValue) => {
  if (newValue) {
    compute();
  }
})

watch(() => props.previewData, (newValue) => {
  if (newValue) {
  console.log("previewData", newValue)
  //iterate through previewData object and toggle geometry visibility
    for (const [key, value] of Object.entries(newValue)) {
      toggleGeometry(value, key)
    }
   
  }
})


// Three js objects
let renderer, camera, scene, controls, container, exportscene
let exportMeshes = []
let pendingScreenshot = false
let screenshotAfterCompute = false


function init() {
  // https://threejs.org/docs/#api/en/renderers/WebGLRenderer
  // This object will render our scene
  renderer = new THREE.WebGLRenderer({ preserveDrawingBuffer: true, antialias: true })

  container = document.getElementById("threejs-container")

  // Rendered needs to know what's the size of the scene. 
  renderer.setSize(container.offsetWidth, container.offsetHeight)

  // We are taking element defined in <template> and appending our render to it. 
  container.appendChild(renderer.domElement)

  // https://threejs.org/docs/#api/en/cameras/PerspectiveCamera
  camera = new THREE.PerspectiveCamera(75, container.offsetWidth / container.offsetHeight, 0.1, 1000)
  camera.up.set(0,0,1);
  camera.position.set(4365, 4033, 2292)
  

  // https://threejs.org/docs/?q=scene#api/en/scenes/Scene
  scene = new THREE.Scene()

  scene.background = new THREE.Color("#f5f6fa")



  // orbit controls
  controls = new OrbitControls(camera, renderer.domElement)

  // add some ambient light here
  const ambientlight = new THREE.AmbientLight(0xffffff, 1)
  ambientlight.position.set(0, 0, 0)
  scene.add(ambientlight)

  const directionalLight = new THREE.DirectionalLight(0xffffff, 2)
  directionalLight.position.set(1.22, 1, 0)
  scene.add(directionalLight)

  const directionalLight2 = new THREE.DirectionalLight(0xffffff, 2)
  directionalLight2.position.set(-1, 1, 0)
  scene.add(directionalLight2)



  // add fun shape
  animate()
}


// this function runs Compute
async function compute() {
  console.log("Runnning compute... \ndata sent: ", props.data)

  //log camera position
  console.log( camera.position)
  
  //check if there's a an uploaded STl file


  const doc = await runCompute(props.data, props.path)
  

  if (doc.metadata) {
    emits("updateMetadata", doc.metadata);
  }

  // clear objects from scene
  scene.traverse((child) => {
    if (!child.isLight) {
      scene.remove(child)
    }
  })

  exportMeshes = []

  for (const [key, value] of Object.entries(props.previewData)) {
      toggleGeometry(value, key)
    }

  const buffer = new Uint8Array(doc.toByteArray()).buffer;
  loader.parse(buffer, function (object) {
    ///////////////////////////////////////////////////////////////////////
    // add object graph from rhino model to three.js scene
    object.traverse((child) => {



    })



    scene.add(object)

    if (!hasZoomedToExtents.value) {
      // zoom to extents once after initial scene load
      for (let child of scene.children) {
        if (child.type == "Object3D") {
          zoomCameraToSelection(camera, controls, child.children)
        }
      }
      hasZoomedToExtents.value = true
    }

    if (screenshotAfterCompute) {
      requestScreenshot()
      screenshotAfterCompute = false
    }

    console.log("Compute done")
  });
  
}



// toggle geometry visibility
function toggleGeometry(show, geoName) {


  //traverse the scene. check for attribues and remove objects that are name mesh
  scene.traverse((child) => {

    if (child.userData.hasOwnProperty("attributes") && child.userData.attributes.hasOwnProperty("userStrings")) {

      //get color from userStrings
      const nameData = child.userData.attributes.userStrings[0]
      const name = nameData[1]

      if (name === geoName) {
        // console.log(`geometry ${name} display ${show}`)
        child.visible = show
      }
    }
  })
}




// for controls update
function animate() {

  requestAnimationFrame(animate);
  controls.update();


  renderer.render(scene, camera);
  if (pendingScreenshot) {
    captureScreenshot()
    pendingScreenshot = false
  }

  //console log camera position
  // console.log("camera position", camera.position)

}

function requestScreenshot() {
  pendingScreenshot = true
}

function queueScreenshotAfterCompute() {
  screenshotAfterCompute = true
}

function captureScreenshot() {
  if (!renderer || !renderer.domElement) {
    return
  }

  const dataUrl = renderer.domElement.toDataURL("image/png")
  const link = document.createElement("a")
  link.style.display = "none"
  link.href = dataUrl
  link.download = buildScreenshotFilename()

  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

function buildScreenshotFilename() {
  const now = new Date()
  const pad = (value) => String(value).padStart(2, "0")
  const stamp = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`
  return `threejs-screenshot-${stamp}.png`
}

// This will be run whenever the window is resized
window.addEventListener("resize", onWindowResize);
function onWindowResize() {

  const height = container.offsetHeight
  const width = container.offsetWidth

  camera.aspect = width / height
  camera.updateProjectionMatrix();


  renderer.setSize(width, height)

}


 // Helper function that behaves like rhino's "zoom to selection", but for three.js!
function zoomCameraToSelection(camera, controls, selection, fitOffset = 1.3) {

  const box = new THREE.Box3();

  for (const object of selection) {
    if (object.isLight) continue
    box.expandByObject(object);
  }

  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());

  const maxSize = Math.max(size.x, size.y, size.z);
  const fitHeightDistance = maxSize / (2 * Math.atan(Math.PI * camera.fov / 360));
  const fitWidthDistance = fitHeightDistance / camera.aspect;
  const distance = fitOffset * Math.max(fitHeightDistance, fitWidthDistance);

  const direction = controls.target.clone()
    .sub(camera.position)
    .normalize()
    .multiplyScalar(distance);
  controls.maxDistance = distance * 10;
  controls.target.copy(center);

  camera.near = distance / 100;
  camera.far = distance * 100;
  camera.updateProjectionMatrix();
  camera.position.copy(controls.target).sub(direction);

  controls.update();

}

//function to download stl files
function downloadStl() {

  console.log("exportMeshes", exportMeshes)

  if (exportMeshes.length == 0) {
    alert("No Socket available to download. Please upload an STL file and configure your Socket");
    return
  }

  let exportscenes = []
  
  exportMeshes.forEach(mesh => {
    exportscene = new THREE.Scene()
    exportscene.add(mesh)
    exportscenes.push(exportscene)
  })


  for(let i = 0; i < exportscenes.length; i++){
    exportscene = exportscenes[i]
    const exporter = new STLExporter();
    const result = exporter.parse(exportscene, { binary: true });
    let filename = '';
    
    if (exportMeshes.length == 1) {
       filename = 'adv3d-bulldog.stl';
    } else {
       filename = `adv3d-bulldog-part-${i+1}.stl`;
    }

    const blob = new Blob([result], { type: 'application/octet-stream' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.style.display = 'none';
    link.href = url;
    link.download = filename; 

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);

  }

}









///// Vue methos
onMounted(async () => {
  init()
  await loadRhino()
  compute();
})

defineExpose({
  toggleGeometry,
  downloadStl,
  requestScreenshot,
  queueScreenshotAfterCompute
});

// //onUpdated is called when an input prop is changed
// // this runs compute whenever the input data changes
onUpdated(() => {
  compute();
})



</script>

<style scoped>
#viewport {

  height: 100%;
  width: 100%;
  min-width: 200px;
  position: inherit;
}

#threejs-container {
  height: 100%;
  width: 100%;
  min-width: 200px;
  position: inherit;
}
</style>