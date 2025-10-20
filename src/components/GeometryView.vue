<template>
  <div id="viewport">
    <!-- To this element we will append our 3d scene. -->
    <div id="threejs-container"></div>

  </div>
</template>

<script setup>
// Imports;
import { onMounted, ref, watch } from 'vue'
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


function init() {
  // https://threejs.org/docs/#api/en/renderers/WebGLRenderer
  // This object will render our scene
  renderer = new THREE.WebGLRenderer()

  container = document.getElementById("threejs-container")

  // Rendered needs to know what's the size of the scene. 
  renderer.setSize(container.offsetWidth, container.offsetHeight)

  // We are taking element defined in <template> and appending our render to it. 
  container.appendChild(renderer.domElement)

  // https://threejs.org/docs/#api/en/cameras/PerspectiveCamera
  camera = new THREE.PerspectiveCamera(75, container.offsetWidth / container.offsetHeight, 0.1, 1000)
  camera.position.set(0, 0, 40)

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
  directionalLight.position.set(1, 1, 0)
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
  
  //check if there's a an uploaded STl file
  if(props.data.encodedFile == null){
    alert("Please upload an STL file!")
    return
  }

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

      if (child.isMesh) {
        //asign wireframe normal material to mesh
        if (child.userData.hasOwnProperty("attributes") && child.userData.attributes.hasOwnProperty("userStrings")) {

          //get color from userStrings
          const nameData = child.userData.attributes.userStrings[0]
          const name = nameData[1]

          //default material is gh color, transparent and double sided
          const mat = child.material
          mat.transparent = true
          mat.opacity = 0.5
          mat.side = THREE.DoubleSide


          if (name == "Input Mesh") {
            //make mesh wireframe material color light gray
            const wireframe = new THREE.MeshBasicMaterial({ color: 0xe0e0e0, wireframe: true })
            child.material = wireframe
            
            // child.visible = props.previewData["Input Mesh"]
            child.visible = !props.socket

            
          }
          
          if (name == "Lock Body") {
            child.visible = props.previewData["Lock Body"]
          }
          
          if (name == "Socket") {
            child.visible = props.previewData["Socket"]  
          }

          if (name == "Cut Body") {
            // child.visible = props.previewData["Cut Body"]  
            child.visible = !props.socket

          }

          if (name == "Ring") {
            child.visible = props.previewData["Ring"]  
          }

          if (name == "Inner Loft") {
            child.visible = props.previewData["Inner Loft"]  
          }

          if (name == "Outer Loft") {
            // child.visible = props.previewData["Outer Loft"] 
            child.visible = !props.socket 
          }

          if (name == "Dims") {
            child.visible = props.previewData["Dims"] 
            const basicmat = new THREE.MeshBasicMaterial({ color: 0x000000 })
            basicmat.side = THREE.DoubleSide
            child.material = basicmat
            

          }

          if (name == "Split Planes") {
            child.visible = props.previewData["Split Planes"] 

            // apply three gray two sided transparent material
            const transmat = new THREE.MeshBasicMaterial({ color: 0x808080, side: THREE.DoubleSide, transparent: true, opacity: 0.5 })
            child.material = transmat

          } 

          if (name == "Single Mesh") {
            child.visible = props.previewData["Single Mesh"] 

            // apply solid material
            const meshmat = child.material.clone()
            meshmat.transparent = false
            child.material = meshmat

            //clone to export meshes
            exportMeshes.push(child.clone())

          } 

          if (name == "Lower Mesh") {
            child.visible = props.previewData["Lower Mesh"] 

            // apply solid material
            const meshmat = child.material.clone()
            meshmat.transparent = false
            child.material = meshmat

            //clone to export meshes
            exportMeshes.push(child.clone())

          }

          if (name == "Upper Mesh") {
            child.visible = props.previewData["Upper Mesh"] 

            // apply solid material
            const meshmat = child.material.clone()
            meshmat.transparent = false
            child.material = meshmat

            //clone to export meshes
            exportMeshes.push(child.clone())

          }

          if (name == "Liner") {
            child.visible = props.previewData["Liner"] 

            // apply solid material
            const meshmat = child.material.clone()
            meshmat.transparent = false
            child.material = meshmat

            //clone to export meshes
            exportMeshes.push(child.clone())

          }

        }
      }


      if (child.isLine) {

        //assign black color to output lines
        const linemat = new THREE.LineBasicMaterial({ color: 0x000000 })
        child.material = linemat

      }


    })



    scene.add(object)

    // zoom to extents
    for (let child of scene.children) {
      if (child.type == "Object3D") {
        // zoom to extents
        zoomCameraToSelection(camera, controls, child.children)

      }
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
function zoomCameraToSelection(camera, controls, selection, fitOffset = 1.1) {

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
  // compute();
})

defineExpose({
  toggleGeometry,
  downloadStl
});

// //onUpdated is called when an input prop is changed
// // this runs compute whenever the input data changes
// onUpdated(() => {
//   compute();
// })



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