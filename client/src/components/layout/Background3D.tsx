import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Points, PointMaterial, Sphere, Box } from '@react-three/drei';
import { useRef, useState, useEffect } from 'react';
import * as THREE from 'three';

// Global state for mouse and scroll
const globalState = {
  mouseX: 0,
  mouseY: 0,
  scrollY: 0,
  maxScroll: 0,
};

function ParticlesWithAutoMotion() {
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

  const targetRotX = useRef(0);
  const targetRotY = useRef(0);
  const targetPosZ = useRef(0);
  const currentRotX = useRef(0);
  const currentRotY = useRef(0);
  const currentPosZ = useRef(0);

  useFrame(({ clock }) => {
    if (pointsRef.current) {
      // === AUTO MOTION ===
      // Slow, continuous drift based on elapsed time
      const autoRotX = Math.sin(clock.elapsedTime * 0.15) * 0.5;
      const autoRotY = Math.cos(clock.elapsedTime * 0.1) * 0.5;

      // === MOUSE INTERACTION ===
      // Subtle parallax on top of auto motion
      targetRotX.current = autoRotX + globalState.mouseY * 0.25;
      targetRotY.current = autoRotY + globalState.mouseX * 0.25;

      // === SCROLL INTERACTION ===
      // Depth parallax (particles are the farthest layer, subtle movement)
      const scrollProgress = globalState.scrollY / (globalState.maxScroll || 1);
      targetPosZ.current = scrollProgress * 20;

      // Smooth easing for all interactions
      currentRotX.current += (targetRotX.current - currentRotX.current) * 0.08;
      currentRotY.current += (targetRotY.current - currentRotY.current) * 0.08;
      currentPosZ.current += (targetPosZ.current - currentPosZ.current) * 0.1;

      pointsRef.current.rotation.x = currentRotX.current;
      pointsRef.current.rotation.y = currentRotY.current;
      pointsRef.current.position.z = currentPosZ.current;

      // Subtle continuous opacity pulsing for "alive" feel
      const opacityPulse = 0.55 + Math.sin(clock.elapsedTime * 0.5) * 0.05;
      if (pointsRef.current.material instanceof THREE.PointsMaterial) {
        pointsRef.current.material.opacity = opacityPulse;
      }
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

function FloatingShapesWithAutoMotion() {
  const group1Ref = useRef<THREE.Group>(null);
  const group2Ref = useRef<THREE.Group>(null);
  const group3Ref = useRef<THREE.Group>(null);

  // Smooth position targets
  const targetPos1 = useRef({ x: -30, y: 0, z: -50 });
  const targetPos2 = useRef({ x: 40, y: 20, z: -60 });
  const targetPos3 = useRef({ x: 0, y: -30, z: -40 });

  const currentPos1 = useRef({ x: -30, y: 0, z: -50 });
  const currentPos2 = useRef({ x: 40, y: 20, z: -60 });
  const currentPos3 = useRef({ x: 0, y: -30, z: -40 });

  useFrame(({ clock }) => {
    // === AUTO MOTION BASE ===
    // Continuous organic floating motion for each shape
    const autoFloat1X = Math.sin(clock.elapsedTime * 0.2) * 3;
    const autoFloat1Y = Math.cos(clock.elapsedTime * 0.25) * 4;
    const autoRotate1X = Math.sin(clock.elapsedTime * 0.1) * 0.3;
    const autoRotate1Y = Math.cos(clock.elapsedTime * 0.15) * 0.2;

    const autoFloat2X = Math.cos(clock.elapsedTime * 0.18) * 4;
    const autoFloat2Y = Math.sin(clock.elapsedTime * 0.22) * 3;
    const autoRotate2X = Math.cos(clock.elapsedTime * 0.12) * 0.25;
    const autoRotate2Y = Math.sin(clock.elapsedTime * 0.14) * 0.25;

    const autoFloat3X = Math.sin(clock.elapsedTime * 0.16) * 2;
    const autoFloat3Y = Math.cos(clock.elapsedTime * 0.2) * 3;
    const autoRotate3Z = Math.sin(clock.elapsedTime * 0.1) * 0.2;

    // === MOUSE INTERACTION ===
    const parallaxX = globalState.mouseX * 5;
    const parallaxY = globalState.mouseY * 5;

    // === SCROLL INTERACTION ===
    const scrollProgress = globalState.scrollY / (globalState.maxScroll || 1);
    const scrollDepth1 = scrollProgress * 40;
    const scrollDepth2 = scrollProgress * 25;
    const scrollDepth3 = scrollProgress * 15;

    // === SHAPE 1 - Cyan Sphere (closest, most responsive) ===
    if (group1Ref.current) {
      targetPos1.current.x = -30 + autoFloat1X + parallaxX * 0.3;
      targetPos1.current.y = autoFloat1Y + parallaxY * 0.3;
      targetPos1.current.z = -50 + scrollDepth1;

      currentPos1.current.x += (targetPos1.current.x - currentPos1.current.x) * 0.1;
      currentPos1.current.y += (targetPos1.current.y - currentPos1.current.y) * 0.1;
      currentPos1.current.z += (targetPos1.current.z - currentPos1.current.z) * 0.12;

      group1Ref.current.position.x = currentPos1.current.x;
      group1Ref.current.position.y = currentPos1.current.y;
      group1Ref.current.position.z = currentPos1.current.z;
      group1Ref.current.rotation.x = autoRotate1X + globalState.mouseY * 0.0003;
      group1Ref.current.rotation.y = autoRotate1Y + globalState.mouseX * 0.0003;
    }

    // === SHAPE 2 - Purple Cube (middle layer) ===
    if (group2Ref.current) {
      targetPos2.current.x = 40 + autoFloat2X + parallaxX * 0.4;
      targetPos2.current.y = 20 + autoFloat2Y + parallaxY * 0.4;
      targetPos2.current.z = -60 + scrollDepth2;

      currentPos2.current.x += (targetPos2.current.x - currentPos2.current.x) * 0.1;
      currentPos2.current.y += (targetPos2.current.y - currentPos2.current.y) * 0.1;
      currentPos2.current.z += (targetPos2.current.z - currentPos2.current.z) * 0.12;

      group2Ref.current.position.x = currentPos2.current.x;
      group2Ref.current.position.y = currentPos2.current.y;
      group2Ref.current.position.z = currentPos2.current.z;
      group2Ref.current.rotation.x = autoRotate2X - globalState.mouseY * 0.0002;
      group2Ref.current.rotation.y = autoRotate2Y - globalState.mouseX * 0.0002;
    }

    // === SHAPE 3 - Blue Sphere (far layer, subtle movement) ===
    if (group3Ref.current) {
      targetPos3.current.x = autoFloat3X + parallaxX * 0.25;
      targetPos3.current.y = -30 + autoFloat3Y + parallaxY * 0.25;
      targetPos3.current.z = -40 + scrollDepth3;

      currentPos3.current.x += (targetPos3.current.x - currentPos3.current.x) * 0.1;
      currentPos3.current.y += (targetPos3.current.y - currentPos3.current.y) * 0.1;
      currentPos3.current.z += (targetPos3.current.z - currentPos3.current.z) * 0.12;

      group3Ref.current.position.x = currentPos3.current.x;
      group3Ref.current.position.y = currentPos3.current.y;
      group3Ref.current.position.z = currentPos3.current.z;
      group3Ref.current.rotation.z = autoRotate3Z;
      group3Ref.current.rotation.x += 0.0002 + globalState.mouseY * 0.0001;
    }
  });

  return (
    <>
      {/* Cyan Sphere - Closest layer, most active */}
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

      {/* Purple Cube - Middle layer */}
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

      {/* Blue Sphere - Far layer, most subtle motion */}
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

function CameraWithAutoMotion() {
  const cameraRef = useRef<THREE.Camera>(null);
  const targetX = useRef(0);
  const targetY = useRef(0);
  const currentX = useRef(0);
  const currentY = useRef(0);

  useThree((state) => {
    cameraRef.current = state.camera;
  });

  useFrame(({ clock }) => {
    if (cameraRef.current) {
      // === AUTO MOTION ===
      // Slow, subtle camera drift for immersive feel
      const autoX = Math.sin(clock.elapsedTime * 0.08) * 1.5;
      const autoY = Math.cos(clock.elapsedTime * 0.06) * 1.2;

      // === MOUSE INTERACTION ===
      // Parallax on top of auto motion
      targetX.current = autoX + globalState.mouseX * 2;
      targetY.current = autoY + globalState.mouseY * 2;

      // Smooth easing
      currentX.current += (targetX.current - currentX.current) * 0.08;
      currentY.current += (targetY.current - currentY.current) * 0.08;

      cameraRef.current.position.x = currentX.current;
      cameraRef.current.position.y = currentY.current;
      cameraRef.current.lookAt(0, 0, 0);
    }
  });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      globalState.mouseX = x;
      globalState.mouseY = y;
    };

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      globalState.scrollY = scrollTop;
      globalState.maxScroll = docHeight;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Initial max scroll calculation
    setTimeout(() => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      globalState.maxScroll = docHeight;
    }, 500);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return null;
}

export default function Background3D() {
  return (
    <div className="fixed inset-0 w-full h-full z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 50], fov: 75, near: 0.1, far: 10000 }}
        style={{ background: 'transparent' }}
        dpr={[1, 2]}
      >
        <color attach="background" args={['#0f172a']} />

        {/* Lighting - Subtle, professional */}
        <ambientLight intensity={0.3} />
        <pointLight position={[50, 50, 50]} intensity={0.4} color="#06b6d4" />
        <pointLight position={[-50, -50, -50]} intensity={0.3} color="#8b5cf6" />

        {/* 3D Elements - Auto Motion + Mouse + Scroll */}
        <ParticlesWithAutoMotion />
        <FloatingShapesWithAutoMotion />
        <CameraWithAutoMotion />
      </Canvas>

      {/* Gradient Overlay - Blends 3D with content */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/30 to-background pointer-events-none" />
    </div>
  );
}
