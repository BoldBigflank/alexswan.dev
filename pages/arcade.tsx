import React, { useEffect, useRef, useState } from 'react';
import Layout from '../components/Layout';
import {
  createEngine,
  createSceneContext,
  // createArcRotateCamera,
  createDefaultCamera,
  attachControl,
  createHemisphericLight,
  // createSphere,
  // createPbrMaterial,
  addToScene,
  registerScene,
  loadGltf,
  startEngine,
} from '@babylonjs/lite';

export const Arcade = (): React.JSX.Element => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (!('gpu' in navigator)) {
      setError('This demo needs a browser with WebGPU support');
      return;
    }

    (async () => {
      const engine = await createEngine(canvas);
      const scene = createSceneContext(engine);
      // const camera = createArcRotateCamera(-Math.PI / 2, Math.PI / 2.5, 4, { x: 0, y: 0, z: 0 })
      const camera = createDefaultCamera(scene);
      scene.camera = camera;
      addToScene(scene, createHemisphericLight([0, 1, 0], 1.0));

      // addToScene(scene, await loadGltf(engine, "https://playground.babylonjs.com/scenes/BoomBox.glb"));
      addToScene(scene, await loadGltf(engine, '/models/js13k-2026.gltf'));

      // const sphere = createSphere(engine, { segments: 16, diameter: 2 });
      // sphere.material = createPbrMaterial({ baseColorFactor: [0.9, 0.1, 0.1, 1], metallicFactor: 0.1, roughnessFactor: 0.4 })
      // addToScene(scene, sphere)

      attachControl(camera, canvas, scene);
      await registerScene(scene);
      await startEngine(engine);
    })();
  }, []);

  return (
    <Layout>
      {error ? (
        <div>{error}</div>
      ) : (
        <canvas
          ref={canvasRef}
          id="renderCanvas"
          style={{ width: '100%', height: '100%' }}
        ></canvas>
      )}
    </Layout>
  );
};

export default Arcade;
