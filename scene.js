(() => {
  const canvas = document.getElementById("scene");
  const toggleBtn = document.getElementById("scene-toggle");
  const THREE = window.THREE;
  if (!canvas) return;

  const disableScene = () => {
    canvas.hidden = true;
    if (toggleBtn) {
      toggleBtn.disabled = true;
      toggleBtn.textContent = "3D unavailable";
      toggleBtn.setAttribute("aria-pressed", "false");
    }
  };

  if (!THREE || !toggleBtn) {
    disableScene();
    return;
  }

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#221a0f");
  scene.fog = new THREE.FogExp2("#221a0f", 0.022);

  const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 120);
  camera.position.set(0, 0, 22);

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "high-performance" });
  } catch {
    disableScene();
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputEncoding = THREE.sRGBEncoding;

  scene.add(new THREE.AmbientLight("#d3af86", 0.55));
  const keyLight = new THREE.PointLight("#f79a32", 2.2, 55);
  keyLight.position.set(-10, 8, 12);
  scene.add(keyLight);

  const cursorLight = new THREE.PointLight("#dc3958", 3.0, 40);
  cursorLight.position.set(0, 0, 10);
  scene.add(cursorLight);

  const world = new THREE.Group();
  scene.add(world);

  // Subtle starfield / data dust
  const dustCount = 260;
  const dustPos = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    dustPos[i * 3] = (Math.random() - 0.5) * 70;
    dustPos[i * 3 + 1] = (Math.random() - 0.5) * 45;
    dustPos[i * 3 + 2] = (Math.random() - 0.5) * 30 - 6;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
  world.add(new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: "#d3af86", size: 0.11, transparent: true, opacity: 0.45 })));

  // Three orbital rings
  const rings = [
    { r: 15.5, tube: 0.04, color: "#f79a32", op: 0.24, rx: 1.15, ry: 0.35, speed: 0.0016 },
    { r: 19.0, tube: 0.035, color: "#d3af86", op: 0.16, rx: 1.32, ry: -0.4, speed: -0.0011 },
    { r: 22.5, tube: 0.03, color: "#dc3958", op: 0.18, rx: 0.95, ry: 0.55, speed: 0.0009 }
  ].map((s) => {
    const mesh = new THREE.Mesh(
      new THREE.TorusGeometry(s.r, s.tube, 12, 128),
      new THREE.MeshBasicMaterial({ color: s.color, transparent: true, opacity: s.op })
    );
    mesh.rotation.set(s.rx, s.ry, 0);
    mesh.position.z = -5;
    mesh.userData = { speed: s.speed };
    world.add(mesh);
    return mesh;
  });

  // Floating outer wireframe nodes
  const palette = ["#f79a32", "#dc3958", "#d3af86", "#a57a4c"];
  const geos = [
    () => new THREE.IcosahedronGeometry(1.1, 0),
    () => new THREE.OctahedronGeometry(1.0, 0),
    () => new THREE.DodecahedronGeometry(0.95, 0),
    () => new THREE.TorusKnotGeometry(0.75, 0.18, 64, 10, 2, 3)
  ];
  const nodes = [];
  for (let i = 0; i < 22; i++) {
    const mesh = new THREE.Mesh(
      geos[i % geos.length](),
      new THREE.MeshStandardMaterial({ color: palette[i % palette.length], wireframe: true, roughness: 0.4, metalness: 0.5, transparent: true, opacity: 0.62 })
    );
    const angle = (i / 22) * Math.PI * 2;
    const x = Math.cos(angle) * (11.5 + Math.random() * 11.5);
    const y = Math.sin(angle) * (6.5 + Math.random() * 9.5);
    const z = (Math.random() - 0.5) * 14 - 4;
    mesh.position.set(x, y, z);
    mesh.scale.setScalar(0.65 + Math.random() * 0.85);
    mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
    mesh.userData = { baseY: y, phase: Math.random() * Math.PI * 2, speed: 0.25 + Math.random() * 0.45, drift: 0.35 + Math.random() * 0.55 };
    world.add(mesh);
    nodes.push(mesh);
  }

  // Constellation links between nearby nodes
  const linePos = [];
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      if (nodes[i].position.distanceTo(nodes[j].position) < 11.5) {
        linePos.push(nodes[i].position.x, nodes[i].position.y, nodes[i].position.z, nodes[j].position.x, nodes[j].position.y, nodes[j].position.z);
      }
    }
  }
  const linesGeo = new THREE.BufferGeometry();
  linesGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePos, 3));
  world.add(new THREE.LineSegments(linesGeo, new THREE.LineBasicMaterial({ color: "#f79a32", transparent: true, opacity: 0.16 })));

  const target = { x: 0, y: 0 };
  const lightTarget = new THREE.Vector3(0, 0, 10);
  let frame = 0;
  let paused = false;

  document.addEventListener("pointermove", (e) => {
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = -(e.clientY / window.innerHeight) * 2 + 1;
    target.x = x;
    target.y = y;
    lightTarget.set(x * 12, y * 8, 10);
  }, { passive: true });

  const resize = () => {
    const width = Math.max(1, window.innerWidth);
    const height = Math.max(1, window.innerHeight);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
  };
  window.addEventListener("resize", resize, { passive: true });

  canvas.addEventListener("webglcontextlost", (event) => {
    event.preventDefault();
    window.cancelAnimationFrame(frame);
    disableScene();
  });

  const clock = new THREE.Clock();
  const animate = () => {
    if (paused) return;
    frame = window.requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    rings.forEach((r) => { r.rotation.z += r.userData.speed; });
    nodes.forEach((n) => {
      n.rotation.x += 0.004 * n.userData.speed;
      n.rotation.y += 0.006 * n.userData.speed;
      n.position.y = n.userData.baseY + Math.sin(t * n.userData.speed + n.userData.phase) * n.userData.drift;
    });

    world.rotation.y += (target.x * 0.08 - world.rotation.y) * 0.04;
    world.rotation.x += (-target.y * 0.05 - world.rotation.x) * 0.04;
    cursorLight.position.lerp(lightTarget, 0.06);
    renderer.render(scene, camera);
  };

  toggleBtn.addEventListener("click", () => {
    paused = !paused;
    toggleBtn.textContent = paused ? "Resume 3D" : "Pause 3D";
    toggleBtn.setAttribute("aria-pressed", String(paused));
    if (!paused) {
      clock.start();
      animate();
    } else {
      clock.stop();
      window.cancelAnimationFrame(frame);
    }
  });

  animate();
})();
