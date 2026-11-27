import { Canvas } from '@react-three/fiber';
import { OrbitControls, useTexture } from '@react-three/drei';
import { useMemo, useRef } from 'react';
import {
  CanvasTexture,
  DoubleSide,
  MathUtils,
  PlaneGeometry,
  SRGBColorSpace,
  type Group,
} from 'three';
import { useFrame } from '@react-three/fiber';
import { asset } from '../utils/asset';

function PhotoDish() {
  const group = useRef<Group>(null);
  const sourceTexture = useTexture(asset('images/burger.jpg'));
  const texture = useMemo(() => {
    const cloned = sourceTexture.clone();
    cloned.colorSpace = SRGBColorSpace;
    cloned.needsUpdate = true;
    return cloned;
  }, [sourceTexture]);

  const geometry = useMemo(() => {
    const plane = new PlaneGeometry(5.8, 3.87, 36, 24);
    const positions = plane.attributes.position;
    for (let index = 0; index < positions.count; index += 1) {
      const x = positions.getX(index) / 2.9;
      const y = positions.getY(index) / 1.94;
      positions.setZ(index, 0.2 * (1 - x * x) * (1 - y * y));
    }
    plane.computeVertexNormals();
    return plane;
  }, []);

  const alphaMap = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const context = canvas.getContext('2d');
    if (context) {
      const gradient = context.createRadialGradient(128, 128, 112, 128, 128, 188);
      gradient.addColorStop(0, '#ffffff');
      gradient.addColorStop(0.55, '#ffffff');
      gradient.addColorStop(1, '#000000');
      context.fillStyle = gradient;
      context.fillRect(0, 0, 256, 256);
    }
    return new CanvasTexture(canvas);
  }, []);

  useFrame(({ pointer }) => {
    if (!group.current) return;
    group.current.rotation.x = MathUtils.damp(group.current.rotation.x, -pointer.y * 0.035, 3, 0.016);
    group.current.rotation.z = MathUtils.damp(group.current.rotation.z, pointer.x * 0.018, 3, 0.016);
  });

  return (
    <group ref={group} rotation={[0, -0.04, 0]} position={[0, 0.08, 0]}>
      <mesh geometry={geometry}>
        <meshBasicMaterial map={texture} alphaMap={alphaMap} transparent toneMapped={false} side={DoubleSide} />
      </mesh>
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 6.8], fov: 38 }} gl={{ antialias: true, alpha: true }}>
      <PhotoDish />
      <OrbitControls
        makeDefault
        enablePan={false}
        enableZoom={false}
        autoRotate
        autoRotateSpeed={0.35}
        minAzimuthAngle={-0.32}
        maxAzimuthAngle={0.32}
        minPolarAngle={Math.PI / 2 - 0.16}
        maxPolarAngle={Math.PI / 2 + 0.16}
      />
    </Canvas>
  );
}
