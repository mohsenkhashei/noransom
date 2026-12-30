import type { AbstractEngine } from '@babylonjs/core/Engines/abstractEngine';
import { Engine } from '@babylonjs/core/Engines/engine';

export interface StartedEngine {
  engine: AbstractEngine;
  api: 'WebGPU' | 'WebGL 2';
}

/**
 * Starts WebGPU where the browser has it, and WebGL 2 everywhere else.
 * The canvas must be untouched: once it has one kind of context, it cannot get another.
 */
export async function createEngine(canvas: HTMLCanvasElement): Promise<StartedEngine> {
  if ('gpu' in navigator) {
    // Loaded only when needed, to keep the first download small.
    const { WebGPUEngine } = await import('@babylonjs/core/Engines/webgpuEngine');
    if (await WebGPUEngine.IsSupportedAsync) {
      const engine = new WebGPUEngine(canvas, { antialias: true });
      await engine.initAsync();
      return { engine, api: 'WebGPU' };
    }
  }

  const engine = new Engine(canvas, true, { powerPreference: 'high-performance' });
  if (engine.version < 2) {
    engine.dispose();
    throw new Error('WebGL 2 is not available');
  }
  return { engine, api: 'WebGL 2' };
}
