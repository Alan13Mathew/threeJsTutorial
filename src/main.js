import { tr } from 'date-fns/locale';
import * as THREE from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(50,window.innerWidth/window.innerHeight,0.1,1000)
const threeCanvas = document.querySelector('canvas.threejs');
const renderer = new THREE.WebGLRenderer({
  canvas : threeCanvas
});
renderer.setSize(window.innerWidth,window.innerHeight);
// document.body.appendChild(renderer.domElement);

const geometry = new THREE.BoxGeometry(1,1,1);
const material = new THREE.MeshBasicMaterial({color: "blue"});
const cube = new THREE.Mesh(geometry,material);
scene.add(cube);
camera.position.z = 5;

  // renderer.render(scene,camera);

// function animate(){
//   renderer.render(scene,camera);
//   cube.rotation.x += 0.01;
//   cube.rotation.y += 0.01;
// }


//   renderer.setAnimationLoop(animate);

//initializing orbit controls to learn about perspective camera 

const controls = new OrbitControls(camera,threeCanvas)
controls.enableDamping = true
controls.autoRotate = true

const renderLoop = ()=>{
  controls.update();
  renderer.render(scene,camera)
  window.requestAnimationFrame(renderLoop)
}

renderLoop()