"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { KTX2Loader } from "three/examples/jsm/loaders/KTX2Loader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";

type ClipName = "idle" | "look_around" | "wave";

export default function FestiveSanta3D() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 40);
    camera.position.set(0, 1.1, 3.55);
    camera.lookAt(0, 0.94, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    mount.appendChild(renderer.domElement);

    const hemi = new THREE.HemisphereLight(0xfff1c9, 0x4a0010, 1.15);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xffe2a1, 2.45);
    key.position.set(-1.6, 3.2, 2.4);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    scene.add(key);

    const rim = new THREE.DirectionalLight(0xff4d6d, 0.85);
    rim.position.set(2.2, 1.6, -1.8);
    scene.add(rim);

    const fill = new THREE.PointLight(0xfdb813, 1.8, 8);
    fill.position.set(0.2, 0.7, 2.1);
    scene.add(fill);

    const shadow = new THREE.Mesh(
      new THREE.CircleGeometry(0.62, 32),
      new THREE.MeshBasicMaterial({
        color: 0x1a0006,
        transparent: true,
        opacity: 0.38,
      })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.01;
    scene.add(shadow);

    const sparkleCount = 42;
    const sparklePositions = new Float32Array(sparkleCount * 3);
    for (let i = 0; i < sparkleCount; i += 1) {
      sparklePositions[i * 3] = (Math.random() - 0.5) * 2.2;
      sparklePositions[i * 3 + 1] = Math.random() * 2.1;
      sparklePositions[i * 3 + 2] = (Math.random() - 0.5) * 1.4;
    }
    const sparkleGeo = new THREE.BufferGeometry();
    sparkleGeo.setAttribute("position", new THREE.BufferAttribute(sparklePositions, 3));
    const sparkles = new THREE.Points(
      sparkleGeo,
      new THREE.PointsMaterial({
        color: 0xfdb813,
        size: 0.035,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
      })
    );
    scene.add(sparkles);

    const clock = new THREE.Clock();
    const pointer = { x: 0, y: 0 };
    let frame = 0;
    let mixer: THREE.AnimationMixer | null = null;
    let root: THREE.Object3D | null = null;
    let current: THREE.AnimationAction | null = null;
    const actions: Partial<Record<ClipName, THREE.AnimationAction>> = {};
    let disposed = false;
    let cycleTimer = 0;

    const resize = () => {
      const width = mount.clientWidth || 1;
      const height = mount.clientHeight || 1;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(width, height, false);
    };

    const play = (name: ClipName, loop = true) => {
      const next = actions[name];
      if (!next) return;
      next.reset();
      next.setLoop(loop ? THREE.LoopRepeat : THREE.LoopOnce, loop ? Infinity : 1);
      next.clampWhenFinished = !loop;
      next.enabled = true;
      next.fadeIn(0.28).play();
      if (current && current !== next) current.fadeOut(0.28);
      current = next;
    };

    const ktx2Loader = new KTX2Loader()
      .setTranscoderPath("/basis/")
      .detectSupport(renderer);
    const loader = new GLTFLoader();
    loader.setKTX2Loader(ktx2Loader);
    loader.setMeshoptDecoder(MeshoptDecoder);
    loader.load(
      "/models/santa.glb",
      (gltf) => {
        if (disposed) return;
        root = gltf.scene;
        root.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            mesh.castShadow = true;
            mesh.receiveShadow = true;
          }
        });

        const box = new THREE.Box3().setFromObject(root);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        root.position.x -= center.x;
        root.position.z -= center.z;
        root.position.y -= box.min.y;
        const scale = 1.78 / Math.max(size.y, 0.001);
        root.scale.setScalar(scale);
        scene.add(root);

        mixer = new THREE.AnimationMixer(root);
        gltf.animations.forEach((clip) => {
          if (clip.name === "idle" || clip.name === "look_around" || clip.name === "wave") {
            actions[clip.name] = mixer!.clipAction(clip);
          }
        });

        if (reduceMotion) {
          play("idle");
          mixer.update(0.4);
        } else {
          play("wave", false);
        }

        mixer.addEventListener("finished", () => {
          if (!reduceMotion) play("idle");
        });

        setReady(true);
      },
      undefined,
      (error) => {
        console.error("Santa model failed to load", error);
        setReady(false);
      }
    );

    const onPointerMove = (event: PointerEvent) => {
      const rect = mount.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    };

    const onPointerLeave = () => {
      pointer.x = 0;
      pointer.y = 0;
    };

    mount.addEventListener("pointermove", onPointerMove);
    mount.addEventListener("pointerleave", onPointerLeave);

    const observer = new ResizeObserver(resize);
    observer.observe(mount);
    resize();

    const tick = () => {
      frame = window.requestAnimationFrame(tick);
      const delta = clock.getDelta();
      mixer?.update(delta);

      if (root && !reduceMotion) {
        cycleTimer += delta;
        if (cycleTimer > 7.5 && current === actions.idle) {
          cycleTimer = 0;
          play(Math.random() > 0.45 ? "wave" : "look_around", false);
        }
        root.rotation.y += (pointer.x * 0.38 - root.rotation.y) * 0.06;
        root.rotation.x += (-pointer.y * 0.08 - root.rotation.x) * 0.06;
        root.position.y = Math.sin(clock.elapsedTime * 1.4) * 0.025;
        sparkles.rotation.y += delta * 0.18;
      }

      renderer.render(scene, camera);
    };
    tick();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      mount.removeEventListener("pointermove", onPointerMove);
      mount.removeEventListener("pointerleave", onPointerLeave);
      mixer?.stopAllAction();
      scene.traverse((object) => {
        const mesh = object as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        const material = mesh.material;
        if (Array.isArray(material)) material.forEach((item) => item.dispose());
        else if (material) material.dispose();
      });
      ktx2Loader.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div className={`festive-santa ${ready ? "is-ready" : ""}`} aria-hidden="true">
      <div className="festive-santa-glow" />
      <div ref={mountRef} className="festive-santa-canvas" />
    </div>
  );
}
