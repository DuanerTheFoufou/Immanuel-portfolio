import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial } from '@react-three/drei';
import type { Points } from 'three';
import * as THREE from 'three';

function Particles() {
  const points = useRef<Points>(null);
  const positions = useMemo(() => {
    const numPoints = 600;
    const positionsArray = new Float32Array(numPoints * 3);
    for (let i = 0; i < numPoints; i += 1) {
      positionsArray[i * 3] = (Math.random() - 0.5) * 6;
      positionsArray[i * 3 + 1] = (Math.random() - 0.5) * 6;
      positionsArray[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }
    return positionsArray;
  }, []);

  useFrame((state) => {
    if (!points.current) return;
    const time = state.clock.elapsedTime;
    points.current.rotation.x = Math.sin(time * 0.1) * 0.05;
    points.current.rotation.y = Math.cos(time * 0.1) * 0.05;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.02} color="#E4C995" sizeAttenuation transparent opacity={0.28} depthWrite={false} />
    </points>
  );
}

export function HeroScene() {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 768;
    const context = canvas.getContext('2d');

    if (context) {
      const gradient = context.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, '#FEFBF5');
      gradient.addColorStop(0.35, '#F4E6D3');
      gradient.addColorStop(0.7, '#E3D4C2');
      gradient.addColorStop(1, '#F7F5F0');
      context.fillStyle = gradient;
      context.fillRect(0, 0, canvas.width, canvas.height);

      context.globalAlpha = 0.55;
      context.fillStyle = '#E4C995';
      context.beginPath();
      context.ellipse(canvas.width / 2, canvas.height * 0.35, 170, 230, 0, 0, Math.PI * 2);
      context.fill();
    }

    const canvasTexture = new THREE.CanvasTexture(canvas);
    canvasTexture.colorSpace = THREE.SRGBColorSpace;
    canvasTexture.needsUpdate = true;
    return canvasTexture;
  }, []);
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    const time = state.clock.elapsedTime;
    group.current.rotation.y = Math.sin(time * 0.15) * 0.08;
    group.current.rotation.x = Math.cos(time * 0.1) * 0.04;
  });

  return (
    <>
      <color attach="background" args={['#F7F5F0']} />
      <ambientLight intensity={0.6} color="#FDF7EF" />
      <directionalLight position={[3, 2, 4]} intensity={0.9} color="#E4C995" />
      <directionalLight position={[-2, -3, -3]} intensity={0.35} color="#F9EEE0" />
      <group ref={group} position={[0, 0, 0]}>
        <mesh position={[0, 0, 0]}>
          <planeGeometry args={[3.4, 4.8, 128, 128]} />
          <MeshDistortMaterial
            distort={0.18}
            speed={0.4}
            roughness={0.4}
            metalness={0.2}
            color="#ffffff"
            map={texture}
          />
        </mesh>
      </group>
      <Particles />
    </>
  );
}
