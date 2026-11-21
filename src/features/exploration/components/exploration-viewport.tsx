'use client';

import dynamic from 'next/dynamic';
import { Component, useState, type ReactNode } from 'react';
import type { TechnicalSceneProps } from './technical-scene';

function SceneLoading() {
  return (
    <p
      role="status"
      data-exploration-state="loading"
      className="grid size-full place-items-center px-4 text-center text-sm text-neutral-600"
    >
      Cargando escena 3D…
    </p>
  );
}

function SceneUnavailable() {
  return (
    <p
      role="status"
      data-exploration-state="unavailable"
      className="grid size-full place-items-center px-4 text-center text-sm text-neutral-700"
    >
      La escena 3D requiere WebGL 2 y no está disponible en esta sesión.
    </p>
  );
}

function supportsWebGL2() {
  try {
    const context = document.createElement('canvas').getContext('webgl2');
    context?.getExtension('WEBGL_lose_context')?.loseContext();
    return context !== null;
  } catch {
    return false;
  }
}

const Scene = dynamic<TechnicalSceneProps>(
  async () => {
    if (!supportsWebGL2()) return SceneUnavailable;

    const { TechnicalScene } = await import('./technical-scene');
    return TechnicalScene;
  },
  { ssr: false, loading: SceneLoading },
);

class SceneErrorBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? <SceneUnavailable /> : this.props.children;
  }
}

export function ExplorationViewport() {
  const [contextLost, setContextLost] = useState(false);

  return (
    <SceneErrorBoundary>
      {contextLost ? (
        <SceneUnavailable />
      ) : (
        <Scene onContextLost={() => setContextLost(true)} />
      )}
    </SceneErrorBoundary>
  );
}
