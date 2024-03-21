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


const props = defineProps(["data", "path", "runCompute"]);
const emits = defineEmits(["updateMetadata"]);


watch(() => props.runCompute, (newValue) => {
  if (newValue) {
    compute();
  }
})


// Three js objects
let renderer, camera, scene, controls, container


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

  const directionalLight = new THREE.DirectionalLight(0xffffff, 3)
  directionalLight.position.set(0, 1, 0)
  scene.add(directionalLight)


  // add fun shape
  animate()
}


// this function runs Compute
async function compute() {
  console.log("Runnning compute... \ndata sent: ", props.data)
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


  const buffer = new Uint8Array(doc.toByteArray()).buffer;
  loader.parse(buffer, function (object) {
    ///////////////////////////////////////////////////////////////////////
    // add object graph from rhino model to three.js scene
    object.traverse((child) => {

      //OPTION 1
      // if (child.isMesh) {
      //   //asign wireframe normal material to mesh
      //   if (child.userData.hasOwnProperty("attributes") && child.userData.attributes.hasOwnProperty("userStrings")) {

      //     //get color from userStrings
      //     const nameData = child.userData.attributes.userStrings[0]
      //     const name = nameData[1]

      //     if (name != "Dims") {
      //       const wiremat = new THREE.MeshNormalMaterial({ wireframe: true })
      //       child.material = wiremat

      //     }
      //     if (name == "SplitPlanes") {
      //       //apply three gray two sided transparent material
      //       const transmat = new THREE.MeshBasicMaterial({ color: 0x808080, side: THREE.DoubleSide, transparent: true, opacity: 0.5 })
      //       child.material = transmat

      //     } 
      //   }
      // }

      //OPTION 2
      if (child.isMesh) {
        //asign wireframe normal material to mesh
        if (child.userData.hasOwnProperty("attributes") && child.userData.attributes.hasOwnProperty("userStrings")) {

          //get color from userStrings
          const nameData = child.userData.attributes.userStrings[0]
          const name = nameData[1]

          if (name == "Dims") {
            const basicmat = new THREE.MeshBasicMaterial({ color: 0x000000 })
            child.material = basicmat
          }
          if (name == "Socket") {
  
            // drawDimensions(child)

            
          }
          if (name == "SplitPlanes") {
  
            // apply three gray two sided transparent material
            const transmat = new THREE.MeshBasicMaterial({ color: 0x808080, side: THREE.DoubleSide, transparent: true, opacity: 0.5 })
            child.material = transmat

          } 

          else {

            //get child current material color and apply two side transparency
            const mat = child.material
            mat.transparent = true
            mat.opacity = 0.5
            mat.side = THREE.DoubleSide
          }

        }
      }


      if (child.isLine) {

        //asssing black colr to lines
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


function drawDimensions(object) {

  //get bounding box of object
  const bbox = new THREE.Box3().setFromObject(object)

  //get center of bounding box
  const center = bbox.getCenter(new THREE.Vector3())

  //get size of bounding box
  const size = bbox.getSize(new THREE.Vector3())

  //get min and max of bounding box
  const min = bbox.min
  const max = bbox.max

  //get dimensions
  const dims = {
    x: size.x,
    y: size.y,
    z: size.z
  }

  //get positions
  const positions = {
    min: min,
    max: max,
    center: center
  }

  //draw dimensions
  const dimLines = []
  const dimTexts = []
  
  //draw x dimension
  const xDim = new THREE.Vector3(size.x, 0, 0)
  const xDimLine = new THREE.Line3(min, xDim)
  dimLines.push(xDimLine)

  //draw y dimension
  const yDim = new THREE.Vector3(0, size.y, 0)
  const yDimLine = new THREE.Line3(min, yDim)
  dimLines.push(yDimLine)

  //draw z dimension
  const zDim = new THREE.Vector3(0, 0, size.z)
  const zDimLine = new THREE.Line3(min, zDim)
  dimLines.push(zDimLine)

  //draw text
  const xDimText = new THREE.Vector3(size.x, 0, 0)
  const yDimText = new THREE.Vector3(0, size.y, 0)
  const zDimText = new THREE.Vector3(0, 0, size.z)

  dimTexts.push(xDimText)
  dimTexts.push(yDimText)
  dimTexts.push(zDimText)

  //draw lines
  dimLines.forEach((line) => {
    const points = [line.start, line.end]
    const geometry = new THREE.BufferGeometry().setFromPoints(points)
    const material = new THREE.LineBasicMaterial({ color: 0x000000 })
    const lineObject = new THREE.Line(geometry, material)
    scene.add(lineObject)
  })

  //draw text
  dimTexts.forEach((text) => {
    const textGeo = new THREE.TextGeometry("test", {
      font: font,
      size: 1,
      height: 0.1,
      curveSegments: 12,
      bevelEnabled: false
    })
    const textMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 })
    const textMesh = new THREE.Mesh(textGeo, textMaterial)
    textMesh.position.set(text.x, text.y, text.z)
    scene.add(textMesh)
  })

  return dims



}
 

function toggleGeometry(show, geoName) {
  // console.log("toggling geometry")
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
  // https://developer.mozilla.org/en-US/docs/Web/API/window/requestAnimationFrame
  // native Javascript function that tells your browser you are animating!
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

/**
 * Helper function that behaves like rhino's "zoom to selection", but for three.js!
 */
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


function downloadStl() {

  const exporter = new STLExporter();
  const result = exporter.parse(scene, { binary: true });
  const filename = 'adv3d-bulldog.stl';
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