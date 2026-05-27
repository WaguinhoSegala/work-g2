class Resizer {
  constructor(container, camPrincipal, renderCena) {
    // Set the camPrincipal's aspect ratio
    camPrincipal.aspect = container.clientWidth / container.clientHeight;

    // update the camPrincipal's frustum
    camPrincipal.updateProjectionMatrix();

    // update the size of the renderCena AND the canvas
    renderCena.setSize(container.clientWidth, container.clientHeight);

    // set the pixel ratio (for mobile devices)
    renderCena.setPixelRatio(window.devicePixelRatio);

    window.addEventListener('resize', () => {
      camPrincipal.aspect = window.innerWidth / window.innerHeight
      camPrincipal.updateProjectionMatrix()
      renderCena.setSize(window.innerWidth, window.innerHeight)
    });
  }
}

export { Resizer };
