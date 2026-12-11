"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox, Text } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

/**
 * A cobalt signboard on a concrete wall in steady daylight. The sun drifts slowly back and forth
 * across late morning to early afternoon, so the shadow on the wall moves but the sign itself
 * never dims, jumps or changes colour.
 *
 * STAND-IN for the planned film of the real hand-painted board (SIGN_PAINTER_BRIEF.md).
 * Loaded only on large screens with WebGL and motion allowed; the SVG poster is the fallback.
 */

const DRIFT_SPEED = 0.22; // radians of phase per second: one full swing takes about 28 s
const DRIFT_ARC = 0.42; // how far the sun swings either side of noon, in radians

function Sun() {
  const light = useRef<THREE.DirectionalLight>(null);
  useFrame(({ clock }) => {
    const l = light.current;
    if (!l) return;
    // Smooth, continuous ping-pong: no reset, so no jump in light or shadow.
    const angle = Math.PI / 2 + Math.sin(clock.elapsedTime * DRIFT_SPEED) * DRIFT_ARC;
    l.position.set(Math.cos(angle) * 7, Math.sin(angle) * 5 + 1.2, 5);
  });
  return (
    <directionalLight
      ref={light}
      color="#fff3df"
      intensity={2.2}
      castShadow
      shadow-mapSize={[1024, 1024]}
      shadow-camera-left={-6}
      shadow-camera-right={6}
      shadow-camera-top={5}
      shadow-camera-bottom={-5}
      shadow-bias={-0.0004}
    />
  );
}

function Sign() {
  const group = useRef<THREE.Group>(null);
  useFrame(({ clock, pointer }) => {
    const g = group.current;
    if (!g) return;
    const t = clock.elapsedTime;
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, pointer.x * 0.16 + Math.sin(t * 0.4) * 0.035, 0.04);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -pointer.y * 0.06, 0.04);
  });
  return (
    <group ref={group} position={[0, 0.15, 0]}>
      <RoundedBox args={[4.6, 2.7, 0.16]} radius={0.05} smoothness={3} castShadow>
        <meshStandardMaterial color="#2340d9" emissive="#2340d9" emissiveIntensity={0.18} roughness={0.5} metalness={0.05} />
      </RoundedBox>
      <group position={[-1.85, 0.18, 0.09]} rotation={[0, 0, -0.04]}>
        <Text font="/fonts/Archivo-ExpandedExtraBold.ttf" fontSize={1.3} anchorX="left" anchorY="middle" position={[0.06, -0.06, -0.005]} color="#ffc629">
          314
        </Text>
        <Text font="/fonts/Archivo-ExpandedExtraBold.ttf" fontSize={1.3} anchorX="left" anchorY="middle" color="#ffffff">
          314
        </Text>
        <Text font="/fonts/Archivo-Bold.ttf" fontSize={0.42} anchorX="left" anchorY="middle" position={[0.04, -0.95, 0]} color="#ffffff">
          Creative
        </Text>
      </group>
      {/* Wall brackets */}
      {[-1.7, 1.7].map((x) => (
        <mesh key={x} position={[x, 1.75, -0.35]} castShadow>
          <boxGeometry args={[0.09, 0.9, 0.09]} />
          <meshStandardMaterial color="#4a4f57" roughness={0.4} metalness={0.6} />
        </mesh>
      ))}
    </group>
  );
}

export default function HeroSign3D({ active, onReady }: { active: boolean; onReady: () => void }) {
  return (
    <Canvas
      shadows
      flat
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.05, 10.4], fov: 34 }}
      gl={{ antialias: true, powerPreference: "low-power" }}
      onCreated={({ gl }) => {
        gl.setClearColor("#e7e9ec");
        requestAnimationFrame(onReady);
      }}
      aria-hidden="true"
    >
      <hemisphereLight args={["#ffffff", "#d7dade", 0.9]} />
      <Sun />
      <Sign />
      {/* Concrete wall */}
      <mesh position={[0, 0, -0.8]} receiveShadow>
        <planeGeometry args={[30, 20]} />
        <meshStandardMaterial color="#e7e9ec" roughness={0.95} />
      </mesh>
      {/* Pavement */}
      <mesh position={[0, -2.6, 1]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[30, 8]} />
        <meshStandardMaterial color="#d7dade" roughness={1} />
      </mesh>
    </Canvas>
  );
}
