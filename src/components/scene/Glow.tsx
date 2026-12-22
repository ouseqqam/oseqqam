"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";

/** Soft light bleeding around lamps, chalk and the moon. Takes over rendering while mounted. */
export function Glow() {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const camera = useThree((s) => s.camera);
  const size = useThree((s) => s.size);
  const dpr = useThree((s) => s.viewport.dpr);
  const composer = useRef<EffectComposer | null>(null);

  useEffect(() => {
    const target = new THREE.WebGLRenderTarget(size.width * dpr, size.height * dpr, { type: THREE.HalfFloatType, samples: 4 });
    const c = new EffectComposer(gl, target);
    c.addPass(new RenderPass(scene, camera));
    c.addPass(new UnrealBloomPass(new THREE.Vector2(size.width / 2, size.height / 2), 0.42, 0.7, 0.9));
    c.addPass(new OutputPass());
    c.setPixelRatio(dpr);
    c.setSize(size.width, size.height);
    composer.current = c;
    return () => {
      composer.current = null;
      c.passes.forEach((p) => p.dispose());
      c.dispose();
    };
  }, [gl, scene, camera, size, dpr]);

  useFrame((_, delta) => {
    if (composer.current) composer.current.render(delta);
    else gl.render(scene, camera);
  }, 1);

  return null;
}
