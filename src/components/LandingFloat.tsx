"use client";

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";

// 12 nodes representing the data engineering ecosystem
const NODES: [number, number, number][] = [
  [-4.0,  2.2, -2.0],   // 0  Azure ADF
  [ 4.2,  1.5, -1.5],   // 1  Databricks
  [ 0.5,  3.5, -3.5],   // 2  PySpark
  [-3.0, -1.5, -1.5],   // 3  Delta Lake
  [ 3.0, -2.0, -2.5],   // 4  Kafka
  [-0.2,  0.3,  0.2],   // 5  CENTRAL HUB
  [ 2.5,  2.8, -1.5],   // 6  Unity Catalog
  [-2.5,  1.5, -3.0],   // 7  Python
  [ 1.5, -2.5, -1.5],   // 8  Azure SQL
  [-4.5, -2.5, -3.0],   // 9  ADLS Gen2
  [ 4.5, -1.5, -3.0],   // 10 Power BI
  [ 0.0, -3.5, -2.5],   // 11 Auto Loader
];

const EDGES: [number, number][] = [
  [0, 5], [1, 5], [2, 5], [3, 5], [4, 5],
  [6, 1], [7, 5], [8, 4], [9, 3], [10, 1],
  [11, 5], [0, 2], [3, 7], [4, 10], [2, 6],
  [6, 11], [7, 9], [8, 11], [1, 10],
];

const PARTICLE_COUNT = EDGES.length * 2;

const NODE_COLORS = [
  "#4f46e5", "#7c3aed", "#6366f1", "#4f46e5", "#8b5cf6",
  "#818cf8", // hub
  "#6366f1", "#7c3aed", "#4f46e5", "#8b5cf6", "#6366f1", "#7c3aed",
];

// Tech labels and optional SVG icon path per node
const NODE_TECH: { text: string; icon?: string }[] = [
  { text: "Azure ADF",     icon: "/images/azure.svg"      },
  { text: "Databricks",    icon: "/images/databricks.svg" },
  { text: "PySpark",       icon: "/images/pyspark.svg"    },
  { text: "Delta Lake",    icon: "/images/delta_lake.svg" },
  { text: "Kafka",         icon: "/images/kafka.svg"      },
  { text: "Data Hub"                                       },
  { text: "Unity Catalog", icon: "/images/azure.svg"      },
  { text: "Python",        icon: "/images/python-de.svg"  },
  { text: "Azure SQL",     icon: "/images/azure.svg"      },
  { text: "ADLS Gen2",     icon: "/images/azure.svg"      },
  { text: "Power BI"                                       },
  { text: "Auto Loader",   icon: "/images/databricks.svg" },
];

function DataNetwork() {
  const groupRef = useRef<THREE.Group>(null);
  const particleRef = useRef<THREE.InstancedMesh>(null);

  const mousePos = useRef({ x: 0, y: 0 });
  const baseRotY = useRef(0);
  const mouseSmooth = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mousePos.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mousePos.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const lineGeometry = useMemo(() => {
    const buf = new Float32Array(EDGES.length * 6);
    EDGES.forEach(([from, to], i) => {
      const [x0, y0, z0] = NODES[from];
      const [x1, y1, z1] = NODES[to];
      buf[i * 6]     = x0; buf[i * 6 + 1] = y0; buf[i * 6 + 2] = z0;
      buf[i * 6 + 3] = x1; buf[i * 6 + 4] = y1; buf[i * 6 + 5] = z1;
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(buf, 3));
    return geo;
  }, []);

  const particleGeo = useMemo(() => new THREE.SphereGeometry(0.062, 4, 4), []);
  const particleMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#a5b4fc"),
        emissive: new THREE.Color("#818cf8"),
        emissiveIntensity: 5,
        transparent: true,
        opacity: 0.92,
      }),
    []
  );

  const { progress, speeds, edgeIdx } = useMemo(() => {
    const progress = Float32Array.from(
      { length: PARTICLE_COUNT },
      (_, i) => i / PARTICLE_COUNT
    );
    const speeds = Float32Array.from(
      { length: PARTICLE_COUNT },
      () => 0.2 + Math.random() * 0.38
    );
    const edgeIdx = Array.from(
      { length: PARTICLE_COUNT },
      (_, i) => i % EDGES.length
    );
    return { progress, speeds, edgeIdx };
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    return () => {
      lineGeometry.dispose();
      particleGeo.dispose();
      particleMat.dispose();
    };
  }, [lineGeometry, particleGeo, particleMat]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;

    baseRotY.current += delta * 0.045;
    mouseSmooth.current.x +=
      (mousePos.current.x * 0.32 - mouseSmooth.current.x) * 0.055;
    mouseSmooth.current.y +=
      (mousePos.current.y * 0.18 - mouseSmooth.current.y) * 0.055;
    groupRef.current.rotation.y = baseRotY.current + mouseSmooth.current.x;
    groupRef.current.rotation.x = mouseSmooth.current.y;

    if (!particleRef.current) return;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      progress[i] = (progress[i] + delta * speeds[i]) % 1.0;
      const [from, to] = EDGES[edgeIdx[i]];
      const p = progress[i];
      const n0 = NODES[from];
      const n1 = NODES[to];
      dummy.position.set(
        n0[0] + (n1[0] - n0[0]) * p,
        n0[1] + (n1[1] - n0[1]) * p,
        n0[2] + (n1[2] - n0[2]) * p
      );
      dummy.updateMatrix();
      particleRef.current.setMatrixAt(i, dummy.matrix);
    }
    particleRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group ref={groupRef}>
      {/* Glowing connection lines */}
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial color="#4f46e5" transparent opacity={0.2} />
      </lineSegments>

      {/* Network nodes with tech labels */}
      {NODES.map((pos, i) => {
        const isHub = i === 5;
        const tech = NODE_TECH[i];
        return (
          <group key={i} position={pos}>
            <mesh>
              <sphereGeometry args={[isHub ? 0.28 : 0.13, 14, 14]} />
              <meshStandardMaterial
                color={new THREE.Color(NODE_COLORS[i])}
                emissive={new THREE.Color(isHub ? "#6366f1" : NODE_COLORS[i])}
                emissiveIntensity={isHub ? 3.5 : 2.2}
                transparent
                opacity={isHub ? 1 : 0.9}
              />
            </mesh>
            <Html
              center
              style={{ pointerEvents: "none", userSelect: "none" }}
              zIndexRange={[0, 0]}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  fontSize: isHub ? "8px" : "7px",
                  fontWeight: 700,
                  color: isHub ? "#e0e7ff" : "#a5b4fc",
                  background: isHub
                    ? "rgba(79, 70, 229, 0.30)"
                    : "rgba(15, 23, 42, 0.78)",
                  padding: isHub ? "3px 8px" : "2px 6px",
                  borderRadius: "4px",
                  letterSpacing: "0.7px",
                  border: `1px solid rgba(79, 70, 229, ${isHub ? 0.65 : 0.38})`,
                  whiteSpace: "nowrap",
                  textTransform: "uppercase",
                  backdropFilter: "blur(6px)",
                  transform: `translateY(${isHub ? -38 : -24}px)`,
                  fontFamily: '"Inter", sans-serif',
                }}
              >
                {tech.icon && (
                  <img
                    src={tech.icon}
                    alt=""
                    style={{
                      width: isHub ? "12px" : "10px",
                      height: isHub ? "12px" : "10px",
                      borderRadius: "2px",
                      objectFit: "contain",
                      flexShrink: 0,
                    }}
                  />
                )}
                {tech.text}
              </div>
            </Html>
          </group>
        );
      })}

      {/* Flowing data particles */}
      <instancedMesh
        ref={particleRef}
        args={[particleGeo, particleMat, PARTICLE_COUNT]}
      />

      <ambientLight intensity={0.25} />
      <pointLight position={[0, 0, 6]} intensity={2.2} color="#6366f1" />
      <pointLight position={[-3, 2, 4]} intensity={0.7} color="#4f46e5" />
      <pointLight position={[3, -2, 3]} intensity={0.5} color="#8b5cf6" />
    </group>
  );
}

const LandingFloat = () => (
  <Canvas
    camera={{ position: [0, 0, 8], fov: 55 }}
    gl={{ alpha: true, antialias: false }}
    style={{
      position: "absolute",
      inset: 0,
      width: "100%",
      height: "100%",
      pointerEvents: "none",
      zIndex: 0,
    }}
  >
    <DataNetwork />
  </Canvas>
);

export default LandingFloat;
