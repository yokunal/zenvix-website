"use client";

import React, { useRef, useMemo, useState, useEffect, useSyncExternalStore } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface NetworkSceneProps {
  reducedMotion: boolean;
  mousePos: { x: number; y: number };
}

function subscribe(callback: () => void) {
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
}

function getClientSnapshot(): boolean {
  return true;
}

function getServerSnapshot(): boolean {
  return false;
}

function NetworkScene({ reducedMotion, mousePos }: NetworkSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const nodesGroupRef = useRef<THREE.Group>(null);

  // 11 Topological Workflow Nodes in 3D space
  const nodes = useMemo(() => {
    const rawCoords: [number, number, number][] = [
      [-1.4, 0.9, -0.3],
      [-0.7, 1.3, 0.4],
      [0.6, 1.1, -0.4],
      [1.3, 0.6, 0.3],
      [1.5, -0.3, -0.3],
      [0.9, -1.1, 0.4],
      [-0.3, -1.3, -0.3],
      [-1.2, -0.7, 0.3],
      [-0.5, 0.1, -0.5],
      [0.5, 0.2, 0.4],
      [0.0, 0.0, 0.1], // Central Hub
    ];
    return rawCoords.map(([x, y, z]) => new THREE.Vector3(x * 1.25, y * 1.25, z * 1.25));
  }, []);

  // Line segments connecting automation workflow nodes
  const lineGeometry = useMemo(() => {
    const edges = [
      [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0],
      [8, 0], [8, 1], [8, 6], [8, 7], [8, 10],
      [9, 2], [9, 3], [9, 4], [9, 5], [9, 10],
      [10, 1], [10, 6], [10, 0], [10, 3]
    ];
    const points: THREE.Vector3[] = [];
    edges.forEach(([i, j]) => {
      if (nodes[i] && nodes[j]) {
        points.push(nodes[i], nodes[j]);
      }
    });
    const geom = new THREE.BufferGeometry().setFromPoints(points);
    return geom;
  }, [nodes]);

  // Subtle floating idle motion + mouse parallax
  useFrame((state, delta) => {
    if (!groupRef.current) return;

    if (!reducedMotion) {
      // Gentle idle continuous rotation and bobbing
      groupRef.current.rotation.y += delta * 0.18;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.35) * 0.06;
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.08;

      // Mouse Parallax (subtle target lerping capped to small angle)
      const targetRotX = mousePos.y * 0.15;
      const targetRotY = mousePos.x * 0.22;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.04);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, groupRef.current.rotation.y + targetRotY * 0.01, 0.04);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, -mousePos.x * 0.08, 0.04);
    }
  });

  return (
    <group ref={groupRef}>
      {/* 1. Thin Connected Glowing Lines */}
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial
          color="#A8D900"
          transparent
          opacity={0.22}
          depthWrite={false}
        />
      </lineSegments>

      {/* 2. Nodes (Workflow Action Points) */}
      <group ref={nodesGroupRef}>
        {nodes.map((pos, idx) => {
          const isHub = idx === 10;
          const isKeyEndpoint = idx === 0 || idx === 3 || idx === 6;
          const radius = isHub ? 0.09 : isKeyEndpoint ? 0.065 : 0.045;

          return (
            <mesh key={idx} position={pos}>
              <sphereGeometry args={[radius, 16, 16]} />
              <meshStandardMaterial
                color={isHub ? "#C8FF00" : "#A8D900"}
                emissive="#A8D900"
                emissiveIntensity={isHub ? 0.85 : 0.4}
                roughness={0.2}
                metalness={0.4}
                transparent
                opacity={isHub ? 0.95 : 0.75}
              />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

export function HeroNetwork3D() {
  const isClient = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) {
      const t = setTimeout(() => setReducedMotion(true), 0);
      return () => clearTimeout(t);
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (media.matches) return;
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  if (!isClient) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="hidden lg:block absolute top-1/2 right-[-60px] xl:right-[-20px] -translate-y-1/2 w-[460px] h-[460px] xl:w-[540px] xl:h-[540px] pointer-events-none z-0 select-none overflow-visible opacity-50"
    >
      <Canvas
        camera={{ position: [0, 0, 4.6], fov: 42 }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ pointerEvents: "none", width: "100%", height: "100%" }}
      >
        {/* Soft Ambient & Directional Lighting */}
        <ambientLight intensity={0.6} />
        <directionalLight position={[3, 4, 2]} intensity={0.8} color="#FFFFFF" />
        <pointLight position={[-2, -2, 2]} intensity={0.4} color="#C8FF00" />

        <NetworkScene reducedMotion={reducedMotion} mousePos={mousePos} />
      </Canvas>
    </div>
  );
}
