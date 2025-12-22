import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Points, PointMaterial, Sphere, Box } from '@react-three/drei';
import { useRef, useState, useEffect } from 'react';
import * as THREE from 'three';

function Particles() {
  const pointsRef = useRef<THREE.Points>(null);
  const [positions] = useState(() => {
    const count = 2000;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i += 3) {
      pos[i] = (Math.random() - 0.5) * 100;
      pos[i + 1] = (Math.random() - 0.5) * 100;
      pos[i + 2] = (Math.random() - 0.5) * 100;
    }
    return pos;
  });

  useFrame(() => {
    if (pointsRef.current) {
      pointsRef.current.rotation.x += 0.0001;
      pointsRef.current.rotation.y += 0.0002;
    }
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#06b6d4"
        size={0.15}
        sizeAttenuation={true}
        opacity={0.6}
        depthWrite={false}
      />
    </Points>
  );
}

function FloatingShapes() {
  const group1Ref = useRef<THREE.Group>(null);
  const group2Ref = useRef<THREE.Group>(null);
  const group3Ref = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (group1Ref.current) {
      group1Ref.current.rotation.x += 0.0005;
      group1Ref.current.rotation.y += 0.0003;
      group1Ref.current.position.y = Math.sin(clock.elapsedTime * 0.3) * 10;
    }

    if (group2Ref.current) {
      group2Ref.current.rotation.x -= 0.0003;
      group2Ref.current.rotation.y -= 0.0005;
      group2Ref.current.position.y = Math.cos(clock.elapsedTime * 0.25) * 8;
    }

    if (group3Ref.current) {
      group3Ref.current.rotation.z += 0.0004;
      group3Ref.current.rotation.x += 0.0002;
      group3Ref.current.position.y = Math.sin(clock.elapsedTime * 0.35) * 12;
    }
  });

  return (
    <>
      {/* Cyan Sphere */}
      <group ref={group1Ref} position={[-30, 0, -50]}>
        <Sphere args={[8, 32, 32]}>
          <meshPhongMaterial
            color="#06b6d4"
            emissive="#06b6d4"
            emissiveIntensity={0.3}
            transparent
            opacity={0.15}
            wireframe={true}
            wireframeLinewidth={1}
          />
        </Sphere>
      </group>

      {/* Purple Cube */}
      <group ref={group2Ref} position={[40, 20, -60]}>
        <Box args={[12, 12, 12]}>
          <meshPhongMaterial
            color="#8b5cf6"
            emissive="#8b5cf6"
            emissiveIntensity={0.2}
            transparent
            opacity={0.12}
            wireframe={true}
            wireframeLinewidth={1}
          />
        </Box>
      </group>

      {/* Blue Sphere */}
      <group ref={group3Ref} position={[0, -30, -40]}>
        <Sphere args={[10, 32, 32]}>
          <meshPhongMaterial
            color="#3b82f6"
            emissive="#3b82f6"
            emissiveIntensity={0.25}
            transparent
            opacity={0.1}
            wireframe={true}
            wireframeLinewidth={1}
          />
        </Sphere>
      </group>
    </>
  );
}

function MouseInteraction() {
  const cameraRef = useRef<THREE.Camera>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useThree((state) => {
    cameraRef.current = state.camera;
  });

  useFrame(() => {
    if (cameraRef.current) {
      cameraRef.current.position.x += (mousePos.x * 0.5 - cameraRef.current.position.x) * 0.05;
      cameraRef.current.position.y += (mousePos.y * 0.5 - cameraRef.current.position.y) * 0.05;
      cameraRef.current.lookAt(0, 0, 0);
    }
  });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return null;
}

export default function Background3D() {
  return (
    <div className="fixed inset-0 w-full h-full z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 50], fov: 75, near: 0.1, far: 10000 }}
        style={{ background: 'transparent' }}
      >
        <color attach="background" args={['#0f172a']} />

        {/* Lighting */}
        <ambientLight intensity={0.3} />
        <pointLight position={[50, 50, 50]} intensity={0.4} color="#06b6d4" />
        <pointLight position={[-50, -50, -50]} intensity={0.3} color="#8b5cf6" />

        {/* 3D Elements */}
        <Particles />
        <FloatingShapes />
        <MouseInteraction />
      </Canvas>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/30 to-background pointer-events-none" />
    </div>
  );
}
