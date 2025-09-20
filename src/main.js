import { tr } from 'date-fns/locale';
import * as THREE from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'

const scene = new THREE.Scene();
//setting up perspective camera
const camera = new THREE.PerspectiveCamera(50,window.innerWidth/window.innerHeight,0.1,1000)


//setting up orthographic camera
// const aspectRatio = window.innerWidth/window.innerHeight;
// const camera = new THREE.OrthographicCamera(-1*aspectRatio,1*aspectRatio,1,-1,0.1,200);

const threeCanvas = document.querySelector('canvas.threejs');
const renderer = new THREE.WebGLRenderer({
  canvas : threeCanvas,
  antialias: true
});
renderer.setSize(window.innerWidth,window.innerHeight);
// document.body.appendChild(renderer.domElement);

const geometry = new THREE.BoxGeometry(4,4,4);
const material = new THREE.MeshBasicMaterial({color: "blue"});
const cube = new THREE.Mesh(geometry,material);
scene.add(cube);
cube.position.set(4,4,0)
camera.position.set(0,0,50);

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
// controls.autoRotate = true

//setting up resizing with aspectratio

window.addEventListener('resize', ()=>{
camera.aspect = window.innerWidth/window.innerHeight;
camera.updateProjectionMatrix()
renderer.setSize(window.innerWidth/window.innerHeight)
renderer.setPixelRatio(window.devicePixelRatio);
})


const renderLoop = ()=>{
  controls.update();
  renderer.render(scene,camera)
  window.requestAnimationFrame(renderLoop)
}

// camera.lookAt(0,0,0)

// const LineMaterial = new THREE.LineBasicMaterial({color: "yellow"})
// const points = [];
// points.push( new THREE.Vector3( - 10, 0, 0 ) );
// points.push( new THREE.Vector3( 0, 10, 0 ) );
// points.push( new THREE.Vector3( 10, 0, 0 ) );
// const LineGeometry = new THREE.BufferGeometry().setFromPoints(points)
// const Line = new THREE.Line(LineGeometry,LineMaterial);
// scene.add(Line);


//axeshelper
const axesHelper = new THREE.AxesHelper(50);
scene.add(axesHelper)
//gridhelper
const gridHelper = new THREE.GridHelper(100, 10); // size, divisions
scene.add(gridHelper);

    // // Directional Light
    // const dirLight = new THREE.DirectionalLight(0xffffff, 1);
    // dirLight.position.set(20, 20, 10);
    // scene.add(dirLight);

    // // Directional Light Helper
    // const dirLightHelper = new THREE.DirectionalLightHelper(dirLight, 5);
    // scene.add(dirLightHelper);

    //     // Camera Helper (shows frustum of a secondary camera)
    // const helperCamera = new THREE.PerspectiveCamera(50, 1, 1, 50);
    // helperCamera.position.set(10, 10, 10);
    // helperCamera.lookAt(4, 4, 0);
    // scene.add(helperCamera);

    // const cameraHelper = new THREE.CameraHelper(helperCamera);
    // scene.add(cameraHelper);

        const boxHelper = new THREE.BoxHelper(cube, 0xffff00); // yellow bounding box
    scene.add(boxHelper);

    //     // SpotLight + Helper
    // const spotLight = new THREE.SpotLight(0xff00ff, 1, 100, Math.PI / 6, 0.5, 1);
    // spotLight.position.set(20, 30, 20);
    // spotLight.target = cube;
    // scene.add(spotLight);
    // scene.add(spotLight.target); // make sure target is added to scene

    // const spotLightHelper = new THREE.SpotLightHelper(spotLight);
    // scene.add(spotLightHelper);

        // Lights for general visibility
    const ambient = new THREE.AmbientLight(0x444444);
    scene.add(ambient);

    // Plane + PlaneHelper
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -2); 
    // Horizontal plane at y=2
    const planeHelper = new THREE.PlaneHelper(plane, 20, 0x00ffff); // cyan
    scene.add(planeHelper);



    





renderLoop()
