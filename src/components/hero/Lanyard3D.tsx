import { useEffect, useRef, useState, useMemo } from 'react';
import * as THREE from 'three';
import { Canvas, extend, useFrame, useThree, ThreeEvent } from '@react-three/fiber';
import {
  BallCollider,
  CuboidCollider,
  Physics,
  RigidBody,
  useRopeJoint,
  useSphericalJoint,
  RapierRigidBody,
} from '@react-three/rapier';
import { RoundedBox } from '@react-three/drei';
import { MeshLineGeometry, MeshLineMaterial } from 'meshline';
import { portfolioConfig } from '../../config/portfolio';
import {
  createCardBackTexture,
  createCardFrontTexture,
  createLanyardStrapTexture,
} from './cardTextureGenerator';

extend({ MeshLineGeometry, MeshLineMaterial });

declare global {
  namespace JSX {
    interface IntrinsicElements {
      meshLineGeometry: any;
      meshLineMaterial: any;
    }
  }
}

interface BandProps {
  isFlipped: boolean;
  onToggleFlip: () => void;
}

function PhysicsBand({ isFlipped, onToggleFlip }: BandProps) {
  const bandRef = useRef<THREE.Mesh>(null);
  const fixed = useRef<RapierRigidBody>(null);
  const j1 = useRef<RapierRigidBody>(null);
  const j2 = useRef<RapierRigidBody>(null);
  const j3 = useRef<RapierRigidBody>(null);
  const card = useRef<RapierRigidBody>(null);
  const cardVisualRef = useRef<THREE.Group>(null);
  const glossLightRef = useRef<THREE.Mesh>(null);

  const { width, height } = useThree((state) => state.size);

  // Vectors for physics interpolation
  const vec = useMemo(() => new THREE.Vector3(), []);
  const ang = useMemo(() => new THREE.Vector3(), []);
  const dir = useMemo(() => new THREE.Vector3(), []);
  const euler = useMemo(() => new THREE.Euler(), []);
  const quat = useMemo(() => new THREE.Quaternion(), []);

  // Dragging & pointer state
  const [draggedOffset, setDraggedOffset] = useState<THREE.Vector3 | false>(false);
  const [hovered, setHovered] = useState(false);
  const pointerDownPos = useRef<{ x: number; y: number } | null>(null);
  const currentFlipAngle = useRef(0);

  // Initial valid non-zero points for MeshLine
  const initialLinePoints = useMemo(
    () => [
      new THREE.Vector3(0, 1.8, 0),
      new THREE.Vector3(0, 2.6, 0),
      new THREE.Vector3(0, 3.4, 0),
      new THREE.Vector3(0, 4.3, 0),
    ],
    []
  );

  // Smooth Catmull-Rom curve for the lanyard strap
  const [curve] = useState(() => {
    const c = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 1.8, 0),
      new THREE.Vector3(0, 2.6, 0),
      new THREE.Vector3(0, 3.4, 0),
      new THREE.Vector3(0, 4.3, 0),
    ]);
    c.curveType = 'chordal';
    return c;
  });

  // Generate dynamic CanvasTextures
  const [frontTexture, setFrontTexture] = useState<THREE.CanvasTexture>(() =>
    createCardFrontTexture(portfolioConfig, null)
  );
  const backTexture = useMemo(() => createCardBackTexture(portfolioConfig), []);
  const strapTexture = useMemo(
    () => createLanyardStrapTexture(portfolioConfig.identity.lanyardText),
    []
  );

  // Load user card photo (/images/foto-kartu.jpg) with automatic fallback to placeholder
  useEffect(() => {
    const primaryImg = new Image();
    primaryImg.crossOrigin = 'anonymous';
    primaryImg.src = portfolioConfig.identity.cardPhoto;

    primaryImg.onload = () => {
      setFrontTexture(createCardFrontTexture(portfolioConfig, primaryImg));
    };

    primaryImg.onerror = () => {
      const fallbackImg = new Image();
      fallbackImg.crossOrigin = 'anonymous';
      fallbackImg.src = portfolioConfig.identity.fallbackPhoto;
      fallbackImg.onload = () => {
        setFrontTexture(createCardFrontTexture(portfolioConfig, fallbackImg));
      };
    };
  }, []);

  // Cursor feedback on drag/hover
  useEffect(() => {
    if (hovered) {
      document.body.style.cursor = draggedOffset ? 'grabbing' : 'grab';
      return () => {
        document.body.style.cursor = 'auto';
      };
    }
  }, [hovered, draggedOffset]);

  // Connect Rope Joints for realistic lanyard tension & swing
  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 0.92]);
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 0.92]);
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 0.92]);
  useSphericalJoint(j3, card, [
    [0, 0, 0],
    [0, 1.48, 0],
  ]);

  useFrame((state, delta) => {
    if (
      !fixed.current ||
      !j1.current ||
      !j2.current ||
      !j3.current ||
      !card.current ||
      !bandRef.current
    ) {
      return;
    }

    // 1. Handle user dragging the ID card
    if (draggedOffset) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));

      [card, j1, j2, j3, fixed].forEach((ref) => ref.current?.wakeUp());
      card.current.setNextKinematicTranslation({
        x: vec.x - draggedOffset.x,
        y: vec.y - draggedOffset.y,
        z: vec.z - draggedOffset.z,
      });
    } else {
      // 2. Subtle idle motion & mouse parallax impulse so card always feels "alive"
      const t = state.clock.getElapsedTime();
      const gentleBreezeX = Math.sin(t * 1.35) * 0.0012 + state.pointer.x * 0.0016;
      const gentleBreezeZ = Math.cos(t * 1.1) * 0.0008;
      card.current.wakeUp();
      card.current.applyImpulse({ x: gentleBreezeX, y: 0, z: gentleBreezeZ }, true);
    }

    // 3. Update spline points from Rapier rigid bodies
    const p0 = j3.current.translation();
    const p1 = j2.current.translation();
    const p2 = j1.current.translation();
    const p3 = fixed.current.translation();

    curve.points[0].set(p0.x, p0.y, p0.z);
    curve.points[1].set(p1.x, p1.y, p1.z);
    curve.points[2].set(p2.x, p2.y, p2.z);
    curve.points[3].set(p3.x, p3.y, p3.z);

    const geometry = bandRef.current.geometry as any;
    if (geometry && typeof geometry.setPoints === 'function') {
      geometry.setPoints(curve.getPoints(32));
    }

    // 4. Stabilize card angular velocity & add cursor 3D tilt parallax
    const rawAng = card.current.angvel();
    const rawRot = card.current.rotation();
    ang.set(rawAng.x, rawAng.y, rawAng.z);
    quat.set(rawRot.x, rawRot.y, rawRot.z, rawRot.w);
    euler.setFromQuaternion(quat);

    const targetCursorTiltY = state.pointer.x * 0.34;
    card.current.setAngvel(
      {
        x: ang.x,
        y: ang.y - (euler.y - targetCursorTiltY) * 0.22,
        z: ang.z,
      },
      true
    );

    // 5. Smoothly animate card flip (front <-> back) + 3D cursor tilt on visual group
    const targetFlip = isFlipped ? Math.PI : 0;
    currentFlipAngle.current = THREE.MathUtils.lerp(
      currentFlipAngle.current,
      targetFlip,
      Math.min(1, delta * 9)
    );

    if (cardVisualRef.current) {
      cardVisualRef.current.rotation.y = currentFlipAngle.current;
      cardVisualRef.current.rotation.x = THREE.MathUtils.lerp(
        cardVisualRef.current.rotation.x,
        -state.pointer.y * 0.15,
        0.1
      );
    }

    // 6. Dynamic glossy reflection bar moving with card angle & pointer
    if (glossLightRef.current) {
      glossLightRef.current.position.x = THREE.MathUtils.lerp(
        glossLightRef.current.position.x,
        state.pointer.x * 0.65,
        0.12
      );
      glossLightRef.current.position.y = THREE.MathUtils.lerp(
        glossLightRef.current.position.y,
        state.pointer.y * 0.55,
        0.12
      );
    }
  });

  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    (e.target as HTMLElement)?.setPointerCapture?.(e.pointerId);
    pointerDownPos.current = { x: e.clientX, y: e.clientY };

    if (card.current) {
      const cardPos = card.current.translation();
      setDraggedOffset(
        new THREE.Vector3().copy(e.point).sub(new THREE.Vector3(cardPos.x, cardPos.y, cardPos.z))
      );
    }
  };

  const handlePointerUp = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    (e.target as HTMLElement)?.releasePointerCapture?.(e.pointerId);

    if (pointerDownPos.current) {
      const dx = e.clientX - pointerDownPos.current.x;
      const dy = e.clientY - pointerDownPos.current.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 7) {
        onToggleFlip();
      }
    }
    pointerDownPos.current = null;
    setDraggedOffset(false);
  };

  const segmentProps = {
    canSleep: false,
    colliders: false as const,
    angularDamping: 3.4,
    linearDamping: 3.4,
  };

  return (
    <>
      <group position={[0, 4.35, 0]}>
        {/* Top Anchor Point */}
        <RigidBody ref={fixed} {...segmentProps} type="fixed" />

        {/* Rope Joint Nodes — elevated initially so the card drops with gravity & bounces on load */}
        <RigidBody position={[0.25, -0.4, 0]} ref={j1} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[0.5, -1.0, 0]} ref={j2} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[0.75, -1.6, 0]} ref={j3} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>

        {/* Physical ID Card Body */}
        <RigidBody
          position={[0.95, -2.3, 0.15]}
          ref={card}
          {...segmentProps}
          type={draggedOffset ? 'kinematicPosition' : 'dynamic'}
        >
          <CuboidCollider args={[0.88, 1.26, 0.04]} />

          <group
            ref={cardVisualRef}
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
          >
            {/* Metallic Silver/Gunmetal Clip Hardware attached to top of card */}
            <group position={[0, 1.38, 0]}>
              <mesh position={[0, 0.14, 0]}>
                <torusGeometry args={[0.11, 0.028, 16, 32]} />
                <meshStandardMaterial color="#E5E0E0" metalness={0.88} roughness={0.2} />
              </mesh>
              <RoundedBox args={[0.36, 0.24, 0.09]} radius={0.03} smoothness={4}>
                <meshStandardMaterial color="#D4C8C8" metalness={0.85} roughness={0.22} />
              </RoundedBox>
              <mesh position={[0, 0, 0.048]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.035, 0.035, 0.02, 16]} />
                <meshStandardMaterial color="#120708" metalness={0.75} roughness={0.3} />
              </mesh>
            </group>

            {/* Core Rounded Acrylic / PVC Card Base */}
            <RoundedBox args={[1.76, 2.52, 0.055]} radius={0.08} smoothness={4}>
              <meshStandardMaterial
                color="#120708"
                metalness={0.4}
                roughness={0.24}
              />
            </RoundedBox>

            {/* Front Printed Face */}
            <mesh position={[0, 0, 0.031]}>
              <planeGeometry args={[1.68, 2.44]} />
              <meshStandardMaterial
                map={frontTexture}
                roughness={0.2}
                metalness={0.08}
              />
            </mesh>

            {/* Back Printed Face (Social Links) */}
            <mesh position={[0, 0, -0.031]} rotation={[0, Math.PI, 0]}>
              <planeGeometry args={[1.68, 2.44]} />
              <meshStandardMaterial
                map={backTexture}
                roughness={0.2}
                metalness={0.08}
              />
            </mesh>

            {/* Dynamic Crimson Glossy Sheen Overlay */}
            <mesh ref={glossLightRef} position={[0, 0, 0.033]}>
              <planeGeometry args={[0.55, 2.4]} />
              <meshBasicMaterial
                color="#E11D2E"
                transparent
                opacity={0.075}
                blending={THREE.AdditiveBlending}
              />
            </mesh>
          </group>
        </RigidBody>
      </group>

      {/* Physics MeshLine Lanyard Strap with "INFORMATIKA" Texture */}
      <mesh ref={bandRef}>
        <meshLineGeometry points={initialLinePoints} />
        <meshLineMaterial
          color="#FFFFFF"
          depthTest={false}
          resolution={[Math.max(width, 300), Math.max(height, 300)]}
          useMap={1}
          map={strapTexture}
          repeat={[-3.2, 1]}
          lineWidth={0.75}
        />
      </mesh>
    </>
  );
}

export default function Lanyard3D() {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="relative w-full h-[86vh] min-h-[600px] max-h-[860px] select-none">
      {/* Subtle minimal interaction hint at bottom center */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3 px-4 py-2 rounded-full bg-[#120708]/85 backdrop-blur-md border border-[#8A0303]/40 text-xs font-mono text-[#B8A9A9] shadow-xl">
        <span className="w-2 h-2 rounded-full bg-[#E11D2E] animate-ping" />
        <span>Tarik Kartu (Drag) • Klik Kartu untuk Membalik</span>
        <button
          type="button"
          onClick={() => setIsFlipped((prev) => !prev)}
          aria-label="Balik kartu identitas"
          className="ml-1 px-2.5 py-0.5 rounded-full bg-[#8A0303] hover:bg-[#B30B0B] text-[#F5F0F0] text-[11px] font-semibold transition-colors pointer-events-auto"
        >
          {isFlipped ? 'Sisi Depan ↻' : 'Sisi Belakang ↻'}
        </button>
      </div>

      <Canvas
        camera={{ position: [0, 0, 10.6], fov: 26 }}
        dpr={[1, 2]}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={1.85} />
        <hemisphereLight intensity={1.15} color="#F5F0F0" groundColor="#120708" />
        <directionalLight position={[4, 6, 6]} intensity={2.3} color="#F5F0F0" />
        <directionalLight position={[-5, 3, 4]} intensity={1.5} color="#E11D2E" />
        <pointLight position={[0, -2, 5]} intensity={1.1} color="#B30B0B" />

        <Physics interpolate gravity={[0, -35, 0]} timeStep={1 / 60}>
          <PhysicsBand
            isFlipped={isFlipped}
            onToggleFlip={() => setIsFlipped((prev) => !prev)}
          />
        </Physics>
      </Canvas>
    </div>
  );
}
