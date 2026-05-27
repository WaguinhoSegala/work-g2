import { World } from './World/World.js';

function main() {
  // Get a reference to the container element
  const container = document.querySelector('#cena3D-container');

  // 1. Create an instance of the World app
  const world = new World(container);

  world.render();
}

main();
