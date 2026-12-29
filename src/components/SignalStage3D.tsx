"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import {
  ARTBOARD_HEIGHT,
  ARTBOARD_WIDTH,
  signalAt,
  signalPose,
  type SignalPoseState,
} from "@/lib/timing";
import type { GoalId } from "@/data/worldbuilding";

interface SignalStage3DProps {
  /** Elapsed seconds inside 10.20 - 16.90 (i.e. elapsed - 10.2) when in auto sequence */
  sequenceTime: number;
  /** Whether the user is in free-drag / manual explore mode (post 16.90s or after drag) */
  manualMode: boolean;
  /** Current manual turn angle in radians */
  manualTurn: number;
  /** Active goal highlighted on the 3 blooms */
  activeGoal: GoalId | null;
  /** Reduced motion or data saver mode: render static front view without continuous loop */
  reducedMotion: boolean;
  /** Stage pixel dimensions for artboard mapping */
  stageSize: { width: number; height: number };
  /** Callback when WebGL fails so parent can render turntable fallback */
  onWebGLFailure: () => void;
  /** Drag callbacks for manual horizontal turntable rotation */
  onDragTurn: (deltaTurn: number) => void;
  onBeatChange?: (beat: SignalPoseState["beat"]) => void;
}

function createWShape(): THREE.Shape {
  // Normalized W mark shape centered around (0,0)
  const s = new THREE.Shape();
  const pts: [number, number][] = [
    [-0.48, 0.21],
    [-0.21, 0.21],
    [-0.32, -0.06],
    [-0.22, -0.15],
    [-0.04, 0.21],
    [0.16, 0.21],
    [-0.02, -0.12],
    [0.10, -0.15],
    [0.29, 0.21],
    [0.48, 0.21],
    [0.25, -0.22],
    [0.05, -0.18],
    [-0.08, -0.06],
    [-0.20, -0.21],
    [-0.37, -0.14],
  ];
  s.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) {
    s.lineTo(pts[i][0], pts[i][1]);
  }
  s.closePath();
  return s;
}

function buildSignalSculpture() {
  const root = new THREE.Group();
  root.name = "wb-signal";

  // Materials
  const chromeMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#f3f7ff"),
    metalness: 0.96,
    roughness: 0.08,
    envMapIntensity: 1.55,
  });

  const brushedChromeMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#ccd8ee"),
    metalness: 0.88,
    roughness: 0.25,
    envMapIntensity: 1.25,
  });

  const darkTrimMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#0b1d4d"),
    metalness: 0.55,
    roughness: 0.36,
    envMapIntensity: 0.8,
  });

  const cableMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#14275c"),
    metalness: 0.22,
    roughness: 0.55,
  });

  // 1. Sculpted base & vertical spine
  const baseGeo = new THREE.CylinderGeometry(0.42, 0.48, 0.22, 48);
  const base = new THREE.Mesh(baseGeo, chromeMat);
  base.position.set(0, -1.16, 0);
  root.add(base);

  const collarGeo = new THREE.TorusGeometry(0.44, 0.045, 20, 48);
  const collar = new THREE.Mesh(collarGeo, brushedChromeMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0, -1.05, 0);
  root.add(collar);

  // Main chassis housing (capsule-like vertical housing)
  const chassisGeo = new THREE.BoxGeometry(0.68, 1.32, 0.34);
  const chassis = new THREE.Mesh(chassisGeo, chromeMat);
  chassis.position.set(0, -0.34, 0);
  root.add(chassis);

  // Chamfered side rails on chassis
  const railGeo = new THREE.CylinderGeometry(0.17, 0.17, 1.32, 32);
  const railL = new THREE.Mesh(railGeo, brushedChromeMat);
  railL.position.set(-0.34, -0.34, 0);
  root.add(railL);

  const railR = new THREE.Mesh(railGeo, brushedChromeMat);
  railR.position.set(0.34, -0.34, 0);
  root.add(railR);

  // Front sculptural bezel window
  const frontPlateGeo = new THREE.BoxGeometry(0.48, 0.98, 0.06);
  const frontPlate = new THREE.Mesh(frontPlateGeo, brushedChromeMat);
  frontPlate.position.set(0, -0.32, 0.175);
  root.add(frontPlate);

  // Front recessed W mark badge
  const wShape = createWShape();
  const wGeo = new THREE.ExtrudeGeometry(wShape, {
    depth: 0.035,
    bevelEnabled: true,
    bevelSize: 0.01,
    bevelThickness: 0.01,
  });
  const frontW = new THREE.Mesh(wGeo, darkTrimMat);
  frontW.scale.set(0.42, 0.42, 1);
  frontW.position.set(0, -0.62, 0.195);
  root.add(frontW);

  // Side badge with 3-stroke W mark (visible during 3/4 and side sweep!)
  const sidePlateGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.04, 36);
  const sidePlate = new THREE.Mesh(sidePlateGeo, darkTrimMat);
  sidePlate.rotation.z = Math.PI / 2;
  sidePlate.position.set(0.51, -0.26, 0);
  root.add(sidePlate);

  const sideW = new THREE.Mesh(wGeo, chromeMat);
  sideW.scale.set(0.3, 0.3, 0.8);
  sideW.rotation.y = Math.PI / 2;
  sideW.position.set(0.525, -0.26, 0);
  root.add(sideW);

  // Opposite side polished rib badge
  const sidePlateL = new THREE.Mesh(sidePlateGeo, chromeMat);
  sidePlateL.rotation.z = Math.PI / 2;
  sidePlateL.position.set(-0.51, -0.26, 0);
  root.add(sidePlateL);

  // Detailed finished back (12.99-15.30s rear sweep!)
  const backPlateGeo = new THREE.BoxGeometry(0.52, 1.06, 0.05);
  const backPlate = new THREE.Mesh(backPlateGeo, darkTrimMat);
  backPlate.position.set(0, -0.34, -0.175);
  root.add(backPlate);

  // Machined cooling fins on back
  for (let i = 0; i < 4; i++) {
    const finGeo = new THREE.BoxGeometry(0.38, 0.045, 0.04);
    const fin = new THREE.Mesh(finGeo, chromeMat);
    fin.position.set(0, 0.02 - i * 0.11, -0.21);
    root.add(fin);
  }

  // Rear spec badge + corner fasteners
  const rearBadgeGeo = new THREE.BoxGeometry(0.34, 0.24, 0.03);
  const rearBadge = new THREE.Mesh(rearBadgeGeo, brushedChromeMat);
  rearBadge.position.set(0, -0.56, -0.205);
  root.add(rearBadge);

  const rearW = new THREE.Mesh(wGeo, darkTrimMat);
  rearW.scale.set(0.26, 0.26, 0.7);
  rearW.rotation.y = Math.PI;
  rearW.position.set(0, -0.56, -0.22);
  root.add(rearW);

  const studGeo = new THREE.CylinderGeometry(0.025, 0.025, 0.04, 16);
  const studOffsets: [number, number][] = [
    [-0.2, 0.12],
    [0.2, 0.12],
    [-0.2, -0.78],
    [0.2, -0.78],
  ];
  for (const [sx, sy] of studOffsets) {
    const stud = new THREE.Mesh(studGeo, chromeMat);
    stud.rotation.x = Math.PI / 2;
    stud.position.set(sx, sy, -0.205);
    root.add(stud);
  }

  // Strain-relief collar + curved rear cable
  const bootGeo = new THREE.CylinderGeometry(0.055, 0.075, 0.16, 24);
  const boot = new THREE.Mesh(bootGeo, brushedChromeMat);
  boot.rotation.x = Math.PI / 2.6;
  boot.position.set(0, -0.88, -0.24);
  root.add(boot);

  const cableCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -0.9, -0.28),
    new THREE.Vector3(0.06, -1.1, -0.45),
    new THREE.Vector3(0.24, -1.28, -0.48),
    new THREE.Vector3(0.55, -1.36, -0.34),
  ]);
  const cableGeo = new THREE.TubeGeometry(cableCurve, 32, 0.036, 16, false);
  const cable = new THREE.Mesh(cableGeo, cableMat);
  root.add(cable);

  // 2. Three articulated chrome stems & flowering optical blooms
  const bloomConfigs: {
    id: GoalId;
    pos: [number, number, number];
    stemEnd: [number, number, number];
    scale: number;
    color: string;
    emissive: string;
    rotY: number;
  }[] = [
    {
      id: "get-found",
      pos: [-0.42, 0.72, 0.12],
      stemEnd: [-0.14, 0.24, 0],
      scale: 0.42,
      color: "#FF5539",
      emissive: "#ff3314",
      rotY: -0.24,
    },
    {
      id: "win-enquiries",
      pos: [0.36, 0.92, 0.08],
      stemEnd: [0.12, 0.26, 0],
      scale: 0.36,
      color: "#FFDD50",
      emissive: "#f5b800",
      rotY: 0.2,
    },
    {
      id: "run-team",
      pos: [0.04, 0.36, 0.28],
      stemEnd: [0.02, 0.05, 0.1],
      scale: 0.33,
      color: "#D8FF41",
      emissive: "#a6e000",
      rotY: 0.04,
    },
  ];

  const bloomMaterials: Record<GoalId, THREE.MeshPhysicalMaterial> = {} as Record<
    GoalId,
    THREE.MeshPhysicalMaterial
  >;
  const bloomGroups: Record<GoalId, THREE.Group> = {} as Record<GoalId, THREE.Group>;

  for (const cfg of bloomConfigs) {
    // Curved chrome stem
    const stemCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(cfg.stemEnd[0], cfg.stemEnd[1], cfg.stemEnd[2]),
      new THREE.Vector3(
        (cfg.stemEnd[0] + cfg.pos[0]) * 0.5,
        (cfg.stemEnd[1] + cfg.pos[1]) * 0.5 + 0.08,
        (cfg.stemEnd[2] + cfg.pos[2]) * 0.5
      ),
      new THREE.Vector3(cfg.pos[0], cfg.pos[1], cfg.pos[2]),
    ]);
    const stemGeo = new THREE.TubeGeometry(stemCurve, 20, 0.048, 16, false);
    const stem = new THREE.Mesh(stemGeo, chromeMat);
    root.add(stem);

    const bloomGroup = new THREE.Group();
    bloomGroup.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
    bloomGroup.rotation.y = cfg.rotY;

    // 6 sculpted chrome flower petals forming calyx around optical lens
    const petalGeo = new THREE.SphereGeometry(cfg.scale * 0.48, 20, 16);
    petalGeo.scale(0.82, 1.38, 0.42);
    for (let p = 0; p < 6; p++) {
      const angle = (p / 6) * Math.PI * 2;
      const petal = new THREE.Mesh(petalGeo, chromeMat);
      petal.position.set(
        Math.cos(angle) * cfg.scale * 0.72,
        Math.sin(angle) * cfg.scale * 0.72,
        -cfg.scale * 0.1
      );
      petal.rotation.z = angle - Math.PI / 2;
      petal.rotation.x = 0.28;
      bloomGroup.add(petal);
    }

    // Chrome housing ring
    const ringGeo = new THREE.TorusGeometry(cfg.scale * 0.76, cfg.scale * 0.12, 20, 48);
    const ring = new THREE.Mesh(ringGeo, brushedChromeMat);
    bloomGroup.add(ring);

    // Optical glass dome
    const lensMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(cfg.color),
      emissive: new THREE.Color(cfg.emissive),
      emissiveIntensity: 0.22,
      roughness: 0.08,
      metalness: 0.05,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
      transmission: 0.25,
      thickness: 0.4,
    });
    bloomMaterials[cfg.id] = lensMat;

    const domeGeo = new THREE.SphereGeometry(cfg.scale * 0.68, 32, 24);
    domeGeo.scale(1, 1, 0.52);
    const dome = new THREE.Mesh(domeGeo, lensMat);
    dome.position.z = cfg.scale * 0.06;
    bloomGroup.add(dome);

    // Subtle W motif inside the flower core
    const innerW = new THREE.Mesh(wGeo, chromeMat);
    innerW.scale.set(cfg.scale * 0.62, cfg.scale * 0.62, 0.4);
    innerW.position.z = cfg.scale * 0.16;
    bloomGroup.add(innerW);

    bloomGroups[cfg.id] = bloomGroup;
    root.add(bloomGroup);
  }

  return { root, bloomMaterials, bloomGroups };
}

export function SignalStage3D({
  sequenceTime,
  manualMode,
  manualTurn,
  activeGoal,
  reducedMotion,
  stageSize,
  onWebGLFailure,
  onDragTurn,
  onBeatChange,
}: SignalStage3DProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const redrawRef = useRef<(() => void) | null>(null);
  const [ready, setReady] = useState(false);

  const propsRef = useRef({
    sequenceTime,
    manualMode,
    manualTurn,
    activeGoal,
    reducedMotion,
    stageSize,
  });
  propsRef.current = {
    sequenceTime,
    manualMode,
    manualTurn,
    activeGoal,
    reducedMotion,
    stageSize,
  };

  const dragRef = useRef<{ active: boolean; lastX: number }>({
    active: false,
    lastX: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let camera: THREE.PerspectiveCamera | null = null;
    let pmremGenerator: THREE.PMREMGenerator | null = null;
    let envRT: THREE.WebGLRenderTarget | null = null;
    let rafId = 0;
    let disposed = false;

    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      onWebGLFailure();
      return;
    }

    const gl = renderer.getContext();
    if (!gl) {
      renderer.dispose();
      onWebGLFailure();
      return;
    }

    const isPhone = typeof window !== "undefined" && window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isPhone ? 1.5 : 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.14;

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(34, 1 / 1.23, 0.1, 40);

    // Procedural PMREM environment (kept separate from sky backdrop)
    pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();

    // Large warm key + cool rim lights
    const keyLight = new THREE.DirectionalLight("#fff2d6", 2.4);
    keyLight.position.set(4.5, 5.5, 4.2);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight("#84b2ff", 1.85);
    rimLight.position.set(-4.2, 2.4, -4.0);
    scene.add(rimLight);

    const hemi = new THREE.HemisphereLight("#e8f2ff", "#1a3b8c", 0.75);
    scene.add(hemi);

    const { root, bloomMaterials, bloomGroups } = buildSignalSculpture();
    scene.add(root);

    let lastSizeKey = "";
    let lastBeat = "";

    const renderFrame = (nowMs: number) => {
      if (disposed || !renderer || !scene || !camera) return;

      const {
        sequenceTime: seqT,
        manualMode: isManual,
        manualTurn: turnVal,
        activeGoal: goal,
        reducedMotion: isReduced,
        stageSize: st,
      } = propsRef.current;

      const pose = isReduced
        ? signalPose(0)
        : isManual
          ? signalPose(turnVal)
          : signalAt(seqT);

      if (pose.beat !== lastBeat) {
        lastBeat = pose.beat;
        onBeatChange?.(pose.beat);
      }

      // Map 390 x 693.33 artboard coordinates onto current stage without clipping
      const scaleX = st.width / ARTBOARD_WIDTH;
      const scaleY = st.height / ARTBOARD_HEIGHT;
      const artScale = Math.min(scaleX, scaleY * 1.05);
      const offsetX = (st.width - ARTBOARD_WIDTH * artScale) / 2;
      const offsetY = (st.height - ARTBOARD_HEIGHT * artScale) / 2;

      // On wider desktop viewports, keep proportional scale cleanly anchored
      const clampedW = Math.min(pose.width * artScale, st.width * 0.62, 460);
      const clampedH = clampedW * 1.23;
      const centerX =
        st.width >= 1024
          ? st.width * 0.5 + (pose.x - 195) * (st.width / 520)
          : offsetX + pose.x * artScale;
      const centerY = offsetY + pose.y * artScale;

      if (wrapperRef.current) {
        wrapperRef.current.style.width = `${clampedW.toFixed(1)}px`;
        wrapperRef.current.style.height = `${clampedH.toFixed(1)}px`;
        wrapperRef.current.style.transform = `translate3d(${(centerX - clampedW / 2).toFixed(
          1
        )}px, ${(centerY - clampedH / 2).toFixed(1)}px, 0) rotate(${pose.tilt.toFixed(2)}deg)`;
      }

      const sizeKey = `${Math.round(clampedW)}x${Math.round(clampedH)}`;
      if (sizeKey !== lastSizeKey && clampedW > 10 && clampedH > 10) {
        lastSizeKey = sizeKey;
        renderer.setSize(Math.round(clampedW), Math.round(clampedH), false);
      }

      // Subtle living bloom breathing unless reducedMotion
      if (!isReduced) {
        const pulse = Math.sin(nowMs * 0.0022) * 0.03;
        root.position.y = pulse;
      }

      // Highlight selected bloom light
      (Object.keys(bloomMaterials) as GoalId[]).forEach((id) => {
        const mat = bloomMaterials[id];
        const grp = bloomGroups[id];
        const isSelected = goal === id;
        mat.emissiveIntensity = isSelected ? 0.85 : goal ? 0.14 : 0.28;
        const targetScale = isSelected ? 1.12 : 1.0;
        grp.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.15);
      });

      // Camera placement: reset orientation with lookAt before applying roll
      camera.fov = pose.verticalFov;
      camera.aspect = pose.aspect;
      camera.updateProjectionMatrix();
      camera.position.set(...pose.cameraPosition);
      camera.up.set(0, 1, 0);
      camera.lookAt(...pose.target);
      camera.rotateZ(pose.roll);

      renderer.render(scene, camera);

      if (!ready) setReady(true);
      if (!isReduced) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(rafId);
      onWebGLFailure();
    };
    canvas.addEventListener("webglcontextlost", handleContextLost);

    redrawRef.current = () => renderFrame(performance.now());
    rafId = requestAnimationFrame(renderFrame);

    return () => {
      disposed = true;
      redrawRef.current = null;
      cancelAnimationFrame(rafId);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      scene?.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry?.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else {
            mesh.material?.dispose();
          }
        }
      });
      envRT?.dispose();
      pmremGenerator?.dispose();
      renderer?.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Re-render single frame when reducedMotion or paused props change
  useEffect(() => {
    if (reducedMotion && redrawRef.current) {
      redrawRef.current();
    }
  }, [reducedMotion, activeGoal, manualTurn, manualMode, sequenceTime, stageSize]);

  return (
    <div
      ref={wrapperRef}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "280px",
        height: "344px",
        touchAction: "pan-y",
        cursor: manualMode ? "grab" : "default",
        opacity: ready ? 1 : 0,
        transition: "opacity 220ms ease",
        zIndex: 12,
      }}
      onPointerDown={(e) => {
        if (!manualMode && sequenceTime < 5.5) return;
        dragRef.current = { active: true, lastX: e.clientX };
        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!dragRef.current.active) return;
        const dx = e.clientX - dragRef.current.lastX;
        dragRef.current.lastX = e.clientX;
        onDragTurn(dx * 0.011);
      }}
      onPointerUp={() => {
        dragRef.current.active = false;
      }}
      onPointerCancel={() => {
        dragRef.current.active = false;
      }}
    >
      <canvas
        ref={canvasRef}
        aria-label="Interactive 3D WORLDBUILDING flowering chrome signal"
        style={{ width: "100%", height: "100%", display: "block" }}
      />
    </div>
  );
}
