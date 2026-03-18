import React, { useRef, useMemo, Suspense, useState } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial, Html, useTexture, Billboard } from '@react-three/drei';
import * as THREE from 'three';
import { Play, Pause } from 'lucide-react';

interface MarkerProps {
  position: [number, number, number];
  color: string;
  label: string;
  avatarUrl: string;
  onClick: () => void;
  globeRef: React.RefObject<THREE.Group>;
}

function Marker({ position, color, label, avatarUrl, onClick, globeRef }: MarkerProps) {
  const texture = useLoader(THREE.TextureLoader, avatarUrl);
  
  // Normalize and scale position to be further from the globe (radius 2.5)
  // This prevents jittering and makes them clearly visible above the surface
  const markerPos = useMemo(() => {
    const vec = new THREE.Vector3(...position);
    return vec.normalize().multiplyScalar(2.5).toArray() as [number, number, number];
  }, [position]);

  // Label position slightly further out to avoid z-fighting/jittering
  const labelPos = useMemo(() => {
    const vec = new THREE.Vector3(...position);
    return vec.normalize().multiplyScalar(2.8).toArray() as [number, number, number];
  }, [position]);
  
  return (
    <group>
      <group position={markerPos}>
        <Billboard
          follow={true}
          lockX={false}
          lockY={false}
          lockZ={false}
        >
          <mesh onClick={(e) => { e.stopPropagation(); onClick(); }}>
            <circleGeometry args={[0.25, 32]} />
            <meshStandardMaterial 
              map={texture} 
              side={THREE.DoubleSide}
              transparent
            />
            {/* Glow ring around the avatar */}
            <mesh>
              <ringGeometry args={[0.25, 0.28, 32]} />
              <meshBasicMaterial color={color} transparent opacity={0.8} />
            </mesh>
          </mesh>
        </Billboard>
      </group>
      <group position={labelPos}>
        <Html 
          distanceFactor={10} 
          occlude={[globeRef]}
          transform
          portal={{ current: document.body }}
        >
          <div className="pointer-events-none select-none">
            <div className="bg-accent neo-border px-2 py-0.5 text-[10px] font-black uppercase italic whitespace-nowrap shadow-neo transform -translate-y-12 -translate-x-1/2">
              {label}
            </div>
          </div>
        </Html>
      </group>
    </group>
  );
}

function Earth() {
  const meshRef = useRef<THREE.Mesh>(null);
  const outlineRef = useRef<THREE.Mesh>(null);
  const landRef = useRef<THREE.Mesh>(null);
  const shineRef = useRef<THREE.Mesh>(null);
  
  // Reverted to Lighter Blue/Green colors
  const oceanColor = "#7ddceb"; // Lighter cyan
  const landColor = "#a8e6a6";  // Lighter, fresher green
  const shineColor = "#ffffff";

  // Using a stylized earth map for the landmasses
  const earthMap = useTexture('https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_specular_2048.jpg');

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // Subtle floating effect for the shine
    if (shineRef.current) {
      shineRef.current.position.y = 1.2 + Math.sin(time * 2) * 0.02;
    }
  });

  return (
    <group>
      {/* Thick Black Outline - Slightly larger for "drawn" look */}
      <mesh ref={outlineRef}>
        <sphereGeometry args={[2.08, 64, 64]} />
        <meshBasicMaterial color="#000000" side={THREE.BackSide} />
      </mesh>

      {/* Main Globe Sphere (Ocean) */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[2, 64, 64]} />
        <meshToonMaterial color={oceanColor} />
      </mesh>

      {/* Stylized Landmasses */}
      <mesh ref={landRef}>
        <sphereGeometry args={[2.02, 64, 64]} />
        <meshToonMaterial 
          color={landColor}
          alphaMap={earthMap}
          transparent
          opacity={1}
        />
      </mesh>

      {/* Large Stylized Shine (Top Left) */}
      <mesh ref={shineRef} position={[-0.8, 1.2, 1.2]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshBasicMaterial color={shineColor} transparent opacity={0.4} />
      </mesh>

      {/* Secondary Rim Highlight */}
      <mesh position={[1.2, -1.2, 1.2]}>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.2} />
      </mesh>
    </group>
  );
}

interface GlobeProps {
  onMarkerClick: (user: any) => void;
}

export default function Globe({ onMarkerClick }: GlobeProps) {
  const [isRotating, setIsRotating] = useState(true);
  const globeRef = useRef<THREE.Group>(null);
  
  const users = [
    { id: 1, name: 'MARCO ROSSI', pos: [1.5, 1, 1] as [number, number, number], color: '#ff00ff', lang: 'IT/EN/ES', avatar: 'https://picsum.photos/seed/marco/150' },
    { id: 2, name: 'SOPHIE L.', pos: [-1.5, 0.5, 1.2] as [number, number, number], color: '#00f0ff', lang: 'FR/EN', avatar: 'https://picsum.photos/seed/sophie/150' },
    { id: 3, name: 'YUKI T.', pos: [1, -1.2, 1.5] as [number, number, number], color: '#fdfd00', lang: 'JP/EN', avatar: 'https://picsum.photos/seed/yuki/150' },
    { id: 4, name: 'ELENA G.', pos: [-0.5, -1.8, 0.8] as [number, number, number], color: '#ff00ff', lang: 'ES/PT', avatar: 'https://picsum.photos/seed/elena/150' },
  ];

  return (
    <div className="w-full h-full relative cursor-grab active:cursor-grabbing">
      {/* Controls Overlay */}
      <div className="absolute top-4 right-4 z-20 flex gap-2">
        <button 
          onClick={() => setIsRotating(!isRotating)}
          className="bg-white neo-border p-2 shadow-neo hover:bg-accent transition-colors"
          title={isRotating ? "Pause Rotation" : "Start Rotation"}
        >
          {isRotating ? <Pause size={16} /> : <Play size={16} />}
        </button>
      </div>

      <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <RotatingGroup isRotating={isRotating}>
            <group ref={globeRef}>
              <Earth />
            </group>
            {users.map((user) => (
              <Marker 
                key={user.id} 
                position={user.pos} 
                color={user.color} 
                label={user.name}
                avatarUrl={user.avatar}
                onClick={() => onMarkerClick(user)}
                globeRef={globeRef}
              />
            ))}
          </RotatingGroup>
          <OrbitControls enableZoom={true} minDistance={4} maxDistance={10} />
        </Suspense>
      </Canvas>
    </div>
  );
}

function RotatingGroup({ children, isRotating }: { children: React.ReactNode, isRotating: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  useFrame(() => {
    if (groupRef.current && isRotating) {
      groupRef.current.rotation.y += 0.003;
    }
  });
  return <group ref={groupRef}>{children}</group>;
}
