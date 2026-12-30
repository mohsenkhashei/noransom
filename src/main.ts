import { FreeCamera } from '@babylonjs/core/Cameras/freeCamera';
import { Color4 } from '@babylonjs/core/Maths/math.color';
import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import { Scene } from '@babylonjs/core/scene';
import { createEngine } from './engine/createEngine';

const canvas = document.querySelector<HTMLCanvasElement>('#view');
const status = document.querySelector<HTMLElement>('#status');
if (!canvas || !status) throw new Error('The page is missing its canvas or status line');

try {
  const { engine, api } = await createEngine(canvas);
  const scene = new Scene(engine);
  scene.clearColor = new Color4(0.043, 0.051, 0.059, 1);
  new FreeCamera('camera', Vector3.Zero(), scene);

  engine.runRenderLoop(() => {
    scene.render();
  });
  addEventListener('resize', () => {
    engine.resize();
  });
  status.textContent = `3D engine ready (${api})`;
} catch (error) {
  console.error(error);
  status.textContent = 'This browser cannot show 3D graphics. Please update it or try another one.';
}
