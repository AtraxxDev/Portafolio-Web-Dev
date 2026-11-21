'use client';

import { Canvas } from '@react-three/fiber';

export interface TechnicalSceneProps {
  onContextLost: () => void;
}

export function TechnicalScene({ onContextLost }: TechnicalSceneProps) {
  return (
    <Canvas
      role="img"
      aria-label="Vista isométrica de un cubo sobre un suelo"
      orthographic
      camera={{ position: [6, 6, 6], zoom: 48, near: 0.1, far: 50 }}
      dpr={[1, 1.5]}
      frameloop="demand"
      onCreated={({ camera, gl }) => {
        camera.lookAt(0, 0, 0);
        gl.domElement.dataset.explorationState = 'ready';
        gl.domElement.addEventListener('webglcontextlost', onContextLost, {
          once: true,
        });
      }}
    >
      <color attach="background" args={['#e9edf0']} />
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 7, 2]} intensity={2} />
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[7, 7]} />
        <meshStandardMaterial color="#aeb7bd" />
      </mesh>
      <mesh position={[0, 0.75, 0]}>
        <boxGeometry args={[1.5, 1.5, 1.5]} />
        <meshStandardMaterial color="#465763" />
      </mesh>
    </Canvas>
  );
}
