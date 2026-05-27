import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

class Scene {
  static create() {
    const cena3D = new THREE.Scene();

    return cena3D;
  }

  static setBackgroundColor(cena3D, color = 'lightgray') {    
    cena3D.background = new THREE.Color(color);

    return cena3D;
  }

  static setBackgroundTexture(cena3D, url) {        
    let texture = new THREE.TextureLoader().load(url);
    texture.colorSpace = THREE.SRGBColorSpace;
    cena3D.background = texture;

    return cena3D;
  }

  static addGridHelper(cena3D, size = 10, divisions = 10) {    
    let helper = new THREE.GridHelper(size, divisions);
    cena3D.add(helper);

    return { cena3D, helper };
  }

  static addFogLinear(cena3D, color = 0xFFFFFF, near = 1.0, far = 1000.0) {
    cena3D.fog = new THREE.Fog(color, near, far);

    return cena3D;
  }

  static addFogExp2(cena3D, color = 0xFFFFFF, density = 0.00025) {
    cena3D.fog = new THREE.FogExp2(color, density);

    return cena3D;
  }

  static addAxesHelper(cena3D, size = 8) {
    let helper = new THREE.AxesHelper(size);        
    cena3D.add(helper);

    return { cena3D, helper };
  }

  static addCameraHelper(cena3D, camPrincipal) {
    let helper = new THREE.CameraHelper(camPrincipal);        
    cena3D.add(helper);

    return { cena3D, helper };
  }

  static async addGLTFScene(cena3D, gltfFile) {
    const loader = new GLTFLoader();
    await loader.loadAsync(gltfFile).then((gltf) => {      
      cena3D.add(gltf.cena3D);
      return gltf;
    });    
  }
}


export { Scene };
