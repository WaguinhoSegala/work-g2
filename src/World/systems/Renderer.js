import * as THREE from 'three';

class Renderer {
  static create() {
    const renderCena = new THREE.WebGLRenderer({ antialias: true });
    renderCena.setSize(window.innerWidth, window.innerHeight);
    renderCena.shadowMap.enabled = true;

    return renderCena;
  }
}


export { Renderer };
