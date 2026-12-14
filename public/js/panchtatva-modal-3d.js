/**
 * GANITH 2026 – PANCHTATVA: THE COSMIC SYNTHESIS
 * Interactive 3D Element Experience Engine (Modal & Expanded View)
 * Mathematics and Statistics Association (MSA) – PCACS
 * 
 * Provides modular Three.js 3D scenes for the 5 Panchtatva Elements:
 * 1. Space (Akash): 3D cosmos, rotating galaxies, celestial sphere, orbital rings
 * 2. Air (Vayu): 3D flowing streamline wisps, aerodynamic turbulence particles
 * 3. Fire (Agni): 3D procedural flame simulation with incandescent core & embers
 * 4. Water (Jal): 3D dynamic water surface with Gerstner waves & spray mist
 * 5. Earth (Prithvi): Authentic NASA Blue Marble globe with day/night lights & clouds
 * 
 * Performance & Memory:
 * - Lazy-loaded on card click, disposes of previous scene resources on close/switch
 * - Isolated viewer-only drag controls (never affects website or global background)
 */

import * as THREE from 'three';

const ELEMENT_METADATA = {
  akash: {
    key: 'akash',
    badge: 'ELEMENT I • SPACE',
    name: 'Space',
    sanskrit: 'आकाश',
    subtitle: 'The boundless cosmic void holding galaxies, stars, and celestial harmony.',
    accent: '#a855f7',
    glow: 'rgba(168, 85, 247, 0.45)'
  },
  vayu: {
    key: 'vayu',
    badge: 'ELEMENT II • AIR',
    name: 'Air',
    sanskrit: 'वायु',
    subtitle: 'The perpetual breath of vitality, aerodynamic turbulence, and unseen energy.',
    accent: '#06b6d4',
    glow: 'rgba(6, 182, 212, 0.45)'
  },
  agni: {
    key: 'agni',
    badge: 'ELEMENT III • FIRE',
    name: 'Fire',
    sanskrit: 'अग्नि',
    subtitle: 'The radiant force of transformation, illumination, intellect, and thermal fury.',
    accent: '#f97316',
    glow: 'rgba(249, 115, 22, 0.45)'
  },
  jal: {
    key: 'jal',
    badge: 'ELEMENT IV • WATER',
    name: 'Water',
    sanskrit: 'जल',
    subtitle: 'The fluid currents of cohesion, adaptability, boundless depth, and renewal.',
    accent: '#0284c7',
    glow: 'rgba(2, 132, 199, 0.45)'
  },
  prithvi: {
    key: 'prithvi',
    badge: 'ELEMENT V • EARTH',
    name: 'Earth',
    sanskrit: 'पृथ्वी',
    subtitle: 'The stable foundation of physical manifestation, fertile ground, and life.',
    accent: '#10b981',
    glow: 'rgba(16, 185, 129, 0.45)'
  }
};

class Element3DModalViewer {
  constructor() {
    this.modal = document.getElementById('element3dModal');
    this.canvas = document.getElementById('element-3d-canvas');
    if (!this.modal || !this.canvas) return;

    this.renderer = null;
    this.scene = null;
    this.camera = null;
    this.animFrameId = null;
    this.clock = new THREE.Clock();
    this.textureLoader = new THREE.TextureLoader();

    this.currentElement = null;
    this.elementGroup = new THREE.Group();

    // Soft circle texture
    this.circleTex = this.createCircleTexture();

    // Scene-specific update handles
    this.sceneUpdateFn = null;

    // Interactive Drag rotation (Viewer-only)
    this.isDragging = false;
    this.prevMousePos = { x: 0, y: 0 };
    this.targetRotation = { x: 0, y: 0 };
    this.currentRotation = { x: 0, y: 0 };

    this.initDOM();
    this.initThree();
  }

  createCircleTexture() {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext('2d');
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.3, 'rgba(255, 255, 255, 0.85)');
    grad.addColorStop(0.7, 'rgba(255, 255, 255, 0.2)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
    const texture = new THREE.CanvasTexture(c);
    texture.generateMipmaps = true;
    return texture;
  }

  initThree() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    const width = rect.width || 800;
    const height = rect.height || 440;

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    this.camera.position.set(0, 0, 8.5);

    this.scene.add(this.elementGroup);

    // Resize handling
    window.addEventListener('resize', this.onResize.bind(this));

    // Viewer-only drag to rotate
    this.initViewerDragControls();
  }

  initDOM() {
    // Close buttons
    const closeBtn = document.getElementById('modalElementCloseBtn');
    const dismissBtn = document.getElementById('modalElementDismissBtn');
    if (closeBtn) closeBtn.addEventListener('click', () => this.close());
    if (dismissBtn) dismissBtn.addEventListener('click', () => this.close());

    // Backdrop click
    this.modal.addEventListener('click', (e) => {
      if (e.target === this.modal) this.close();
    });

    // Escape key
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.modal.classList.contains('active')) {
        this.close();
      }
    });

    // Element switcher buttons inside modal
    const switchBtns = document.querySelectorAll('.elem-switch-btn');
    switchBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const elKey = e.currentTarget.getAttribute('data-elem');
        if (elKey && elKey !== this.currentElement) {
          this.switchElement(elKey);
        }
      });
    });
  }

  initViewerDragControls() {
    this.canvas.addEventListener('mousedown', (e) => {
      this.isDragging = true;
      this.prevMousePos = { x: e.clientX, y: e.clientY };
    });

    window.addEventListener('mousemove', (e) => {
      if (!this.isDragging) return;
      const dx = e.clientX - this.prevMousePos.x;
      const dy = e.clientY - this.prevMousePos.y;
      this.targetRotation.y += dx * 0.008;
      this.targetRotation.x += dy * 0.008;
      this.prevMousePos = { x: e.clientX, y: e.clientY };
    });

    window.addEventListener('mouseup', () => {
      this.isDragging = false;
    });

    // Touch support for mobile
    this.canvas.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        this.isDragging = true;
        this.prevMousePos = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (!this.isDragging || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - this.prevMousePos.x;
      const dy = e.touches[0].clientY - this.prevMousePos.y;
      this.targetRotation.y += dx * 0.008;
      this.targetRotation.x += dy * 0.008;
      this.prevMousePos = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }, { passive: true });

    window.addEventListener('touchend', () => {
      this.isDragging = false;
    });
  }

  open(elementKey) {
    if (!ELEMENT_METADATA[elementKey]) return;
    this.currentElement = elementKey;

    // Update DOM texts
    const meta = ELEMENT_METADATA[elementKey];
    document.getElementById('modalElementBadge').textContent = meta.badge;
    document.getElementById('modalElementName').innerHTML = `${meta.name} <span class="sanskrit-title" id="modalElementSanskrit">${meta.sanskrit}</span>`;
    document.getElementById('modalElementDesc').textContent = meta.subtitle;

    // Active switch button styling
    document.querySelectorAll('.elem-switch-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-elem') === elementKey);
    });

    // Show modal
    this.modal.classList.add('active');
    this.modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Resize canvas
    setTimeout(() => {
      this.onResize();
      this.loadElementScene(elementKey);
      this.startLoop();
    }, 50);
  }

  close() {
    this.modal.classList.remove('active');
    this.modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    this.stopLoop();
    this.disposeCurrentScene();
    this.currentElement = null;
  }

  switchElement(elementKey) {
    if (!ELEMENT_METADATA[elementKey]) return;
    this.currentElement = elementKey;

    const meta = ELEMENT_METADATA[elementKey];
    document.getElementById('modalElementBadge').textContent = meta.badge;
    document.getElementById('modalElementName').innerHTML = `${meta.name} <span class="sanskrit-title" id="modalElementSanskrit">${meta.sanskrit}</span>`;
    document.getElementById('modalElementDesc').textContent = meta.subtitle;

    document.querySelectorAll('.elem-switch-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-elem') === elementKey);
    });

    this.disposeCurrentScene();
    this.loadElementScene(elementKey);
  }

  disposeCurrentScene() {
    // Clear custom update
    this.sceneUpdateFn = null;

    // Reset rotations & camera
    this.targetRotation = { x: 0, y: 0 };
    this.currentRotation = { x: 0, y: 0 };
    this.elementGroup.rotation.set(0, 0, 0);
    if (this.camera) {
      this.camera.position.set(0, 0, 8.5);
      this.camera.lookAt(0, 0, 0);
    }

    if (this.scene.environment) {
      this.scene.environment.dispose();
      this.scene.environment = null;
    }

    // Deep clean elementGroup and scene lights
    while (this.elementGroup.children.length > 0) {
      const obj = this.elementGroup.children[0];
      this.elementGroup.remove(obj);
      this.disposeObject(obj);
    }

    // Remove any extra lights in the scene
    const lightsToRemove = [];
    this.scene.children.forEach(child => {
      if (child !== this.elementGroup) {
        lightsToRemove.push(child);
      }
    });
    lightsToRemove.forEach(l => {
      this.scene.remove(l);
      this.disposeObject(l);
    });
  }

  disposeObject(obj) {
    if (!obj) return;
    if (obj.geometry) obj.geometry.dispose();
    if (obj.material) {
      if (Array.isArray(obj.material)) {
        obj.material.forEach(m => this.disposeMaterial(m));
      } else {
        this.disposeMaterial(obj.material);
      }
    }
    if (obj.children) {
      obj.children.forEach(c => this.disposeObject(c));
    }
  }

  disposeMaterial(mat) {
    if (!mat) return;
    if (mat.map) mat.map.dispose();
    if (mat.lightMap) mat.lightMap.dispose();
    if (mat.bumpMap) mat.bumpMap.dispose();
    if (mat.normalMap) mat.normalMap.dispose();
    if (mat.specularMap) mat.specularMap.dispose();
    if (mat.roughnessMap) mat.roughnessMap.dispose();
    mat.dispose();
  }

  onResize() {
    if (!this.canvas || !this.renderer || !this.camera) return;
    const parent = this.canvas.parentElement;
    if (!parent) return;
    const width = parent.clientWidth;
    const height = parent.clientHeight;
    if (width > 0 && height > 0) {
      this.camera.aspect = width / height;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(width, height);
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    }
  }

  startLoop() {
    if (this.animFrameId) cancelAnimationFrame(this.animFrameId);
    this.clock.start();

    const animate = () => {
      this.animFrameId = requestAnimationFrame(animate);

      const delta = this.clock.getDelta();
      const time = this.clock.getElapsedTime();

      // Smooth damping for drag rotation
      this.currentRotation.x += (this.targetRotation.x - this.currentRotation.x) * 0.1;
      this.currentRotation.y += (this.targetRotation.y - this.currentRotation.y) * 0.1;
      this.elementGroup.rotation.x = this.currentRotation.x;
      this.elementGroup.rotation.y = this.currentRotation.y;

      // Element-specific animation logic
      if (this.sceneUpdateFn) {
        this.sceneUpdateFn(time, delta);
      }

      this.renderer.render(this.scene, this.camera);
    };

    animate();
  }

  stopLoop() {
    if (this.animFrameId) {
      cancelAnimationFrame(this.animFrameId);
      this.animFrameId = null;
    }
  }

  /* =========================================================================
     BUILD SCENES FOR EACH OF THE FIVE ELEMENTS
     ========================================================================= */
  loadElementScene(elementKey) {
    switch (elementKey) {
      case 'akash':
        this.buildAkashScene();
        break;
      case 'vayu':
        this.buildVayuScene();
        break;
      case 'agni':
        this.buildAgniScene();
        break;
      case 'jal':
        this.buildJalScene();
        break;
      case 'prithvi':
        this.buildPrithviScene();
        break;
      default:
        this.buildAkashScene();
    }
  }

  /**
   * 1. SPACE (AKASH) - 3D Celestial Cosmos, Spiral Galaxy & Keplerian Orbits
   */
  buildAkashScene() {
    // Lighting
    const amb = new THREE.AmbientLight(0x0e122b, 0.4);
    const sunDir = new THREE.DirectionalLight(0xfff7e6, 2.5);
    sunDir.position.set(5, 4, 6);
    this.scene.add(amb);
    this.scene.add(sunDir);

    // Deep Starfield (800 stars)
    const starCount = 800;
    const starGeo = new THREE.BufferGeometry();
    const starPos = new Float32Array(starCount * 3);
    const starCol = new Float32Array(starCount * 3);
    const colors = [new THREE.Color(0xffffff), new THREE.Color(0xdbeafe), new THREE.Color(0xfde047), new THREE.Color(0xc084fc)];

    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 45;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 30;
      starPos[i * 3 + 2] = -15 + (Math.random() - 0.5) * 20;

      const c = colors[i % colors.length];
      starCol[i * 3] = c.r;
      starCol[i * 3 + 1] = c.g;
      starCol[i * 3 + 2] = c.b;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starCol, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.18,
      map: this.circleTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const stars = new THREE.Points(starGeo, starMat);
    this.elementGroup.add(stars);

    // Tilted Spiral Galaxy Disc in Background
    const galaxyGeo = new THREE.PlaneGeometry(12, 12);
    this.textureLoader.load('assets/images/panchtatva_layers/layer_galaxy.png', (gTex) => {
      gTex.colorSpace = THREE.SRGBColorSpace;
      const gMat = new THREE.MeshBasicMaterial({
        map: gTex,
        transparent: true,
        opacity: 0.70,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      const galaxy = new THREE.Mesh(galaxyGeo, gMat);
      galaxy.position.set(0, 0, -5);
      galaxy.rotation.x = 0.5;
      galaxy.rotation.z = -0.4;
      this.elementGroup.add(galaxy);
    });

    // Central Photorealistic NASA-Grade Dynamic Sun
    const sunUniforms = {
      uTime: { value: 0 }
    };

    const sunGeo = new THREE.SphereGeometry(1.25, 64, 64);
    const sunMat = new THREE.ShaderMaterial({
      uniforms: sunUniforms,
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vPosition;
        varying vec3 vViewDir;

        void main() {
          vNormal = normalize(normalMatrix * normal);
          vPosition = position;
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        varying vec3 vNormal;
        varying vec3 vPosition;
        varying vec3 vViewDir;

        vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
        vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
        vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
        vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

        float snoise(vec3 v) {
          const vec2 C = vec2(1.0/6.0, 1.0/3.0);
          const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
          vec3 i  = floor(v + dot(v, C.yyy));
          vec3 x0 = v - i + dot(i, C.xxx);
          vec3 g = step(x0.yzx, x0.xyz);
          vec3 l = 1.0 - g;
          vec3 i1 = min(g.xyz, l.zxy);
          vec3 i2 = max(g.xyz, l.zxy);
          vec3 x1 = x0 - i1 + C.xxx;
          vec3 x2 = x0 - i2 + C.yyy;
          vec3 x3 = x0 - D.yyy;
          i = mod289(i);
          vec4 p = permute(permute(permute(
                     i.z + vec4(0.0, i1.z, i2.z, 1.0))
                   + i.y + vec4(0.0, i1.y, i2.y, 1.0))
                   + i.x + vec4(0.0, i1.x, i2.x, 1.0));
          float n_ = 0.142857142857;
          vec3 ns = n_ * D.wyz - D.xzx;
          vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
          vec4 x_ = floor(j * ns.z);
          vec4 y_ = floor(j - 7.0 * x_);
          vec4 x = x_ *ns.x + ns.yyyy;
          vec4 y = y_ *ns.x + ns.yyyy;
          vec4 h = 1.0 - abs(x) - abs(y);
          vec4 b0 = vec4(x.xy, y.xy);
          vec4 b1 = vec4(x.zw, y.zw);
          vec4 s0 = floor(b0)*2.0 + 1.0;
          vec4 s1 = floor(b1)*2.0 + 1.0;
          vec4 sh = -step(h, vec4(0.0));
          vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
          vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
          vec3 p0 = vec3(a0.xy, h.x);
          vec3 p1 = vec3(a0.zw, h.y);
          vec3 p2 = vec3(a1.xy, h.z);
          vec3 p3 = vec3(a1.zw, h.w);
          vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
          p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
          vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
          m = m * m;
          return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
        }

        void main() {
          vec3 p = normalize(vPosition) * 3.2;
          float t = uTime * 0.16;

          // Multi-scale turbulent plasma granulation
          float n1 = snoise(p + vec3(0.0, t * 0.5, t * 0.35));
          float n2 = snoise(p * 2.6 - vec3(t * 0.65, 0.0, t * 0.45));
          float n3 = snoise(p * 5.2 + vec3(t * 1.0, t * 0.8, 0.0));

          float plasma = (n1 * 0.52 + n2 * 0.33 + n3 * 0.15) * 0.5 + 0.5;

          // Realistic Solar Dynamics Observatory (SDO) Palette
          vec3 cCore   = vec3(1.0, 0.98, 0.92);
          vec3 cGold   = vec3(1.0, 0.72, 0.14);
          vec3 cOrange = vec3(1.0, 0.40, 0.03);
          vec3 cDark   = vec3(0.70, 0.14, 0.01);

          vec3 col = mix(cDark, cOrange, smoothstep(0.12, 0.50, plasma));
          col = mix(col, cGold, smoothstep(0.46, 0.80, plasma));
          col = mix(col, cCore, smoothstep(0.76, 0.98, plasma));

          // Physical solar limb darkening
          float NdotV = clamp(dot(normalize(vNormal), normalize(vViewDir)), 0.0, 1.0);
          float limb = pow(NdotV, 0.52);
          col *= (0.72 + 0.50 * limb);

          // Incandescent fiery chromosphere rim
          float rim = 1.0 - NdotV;
          col += vec3(1.0, 0.62, 0.12) * pow(rim, 3.0) * 2.2;

          gl_FragColor = vec4(col, 1.0);
        }
      `
    });
    const sunMesh = new THREE.Mesh(sunGeo, sunMat);
    this.elementGroup.add(sunMesh);

    // Radiant Solar Point Light illuminating planets
    const sunLight = new THREE.PointLight(0xfff3d6, 3.8, 30, 1.1);
    this.elementGroup.add(sunLight);

    // 3 Golden Keplerian Orbital Tracks with Moving Celestial Bodies
    const orbits = [
      { r: 2.6, speed: 0.85, pR: 0.22, color: 0xff9800, roughness: 0.35, metalness: 0.15, angle: 0 },
      { r: 3.8, speed: 0.55, pR: 0.30, color: 0x0ea5e9, roughness: 0.30, metalness: 0.20, angle: 2.1 },
      { r: 5.0, speed: 0.35, pR: 0.38, color: 0xa855f7, roughness: 0.40, metalness: 0.15, angle: 4.2 }
    ];

    const planetMeshes = [];
    orbits.forEach((orb) => {
      // Ellipse track
      const curve = new THREE.EllipseCurve(0, 0, orb.r, orb.r * 0.75, 0, Math.PI * 2, false, 0);
      const pts = curve.getPoints(64);
      const oGeo = new THREE.BufferGeometry().setFromPoints(pts);
      const oMat = new THREE.LineBasicMaterial({
        color: 0xf59e0b,
        transparent: true,
        opacity: 0.25,
        blending: THREE.AdditiveBlending
      });
      const oLine = new THREE.Line(oGeo, oMat);
      oLine.rotation.x = 1.25;
      this.elementGroup.add(oLine);

      // Planet sphere with realistic PBR material
      const pGeo = new THREE.SphereGeometry(orb.pR, 32, 32);
      const pMat = new THREE.MeshStandardMaterial({
        color: orb.color,
        roughness: orb.roughness,
        metalness: orb.metalness
      });
      const pMesh = new THREE.Mesh(pGeo, pMat);
      this.elementGroup.add(pMesh);
      planetMeshes.push({ mesh: pMesh, r: orb.r, speed: orb.speed, angle: orb.angle });
    });

    this.sceneUpdateFn = (time, delta) => {
      stars.rotation.y = time * 0.005;
      sunUniforms.uTime.value = time;
      sunMesh.rotation.y = time * 0.05;

      planetMeshes.forEach(p => {
        p.angle += p.speed * delta;
        p.mesh.position.x = Math.cos(p.angle) * p.r;
        p.mesh.position.y = Math.sin(p.angle) * (p.r * 0.75) * Math.sin(1.25);
        p.mesh.position.z = Math.sin(p.angle) * (p.r * 0.75) * Math.cos(1.25);
        p.mesh.rotation.y += 0.02;
      });
    };
  }

  /**
   * 2. AIR (VAYU) - 3D Swirling Cyclone / Tornado Whirlwind Vortex (Matching Reference)
   */
  buildVayuScene() {
    const amb = new THREE.AmbientLight(0x0e2238, 0.7);
    const dir = new THREE.DirectionalLight(0x80deea, 2.8);
    dir.position.set(5, 6, 6);
    this.scene.add(amb);
    this.scene.add(dir);

    const cycloneUniforms = {
      uTexture: { value: null },
      uTime: { value: 0 }
    };

    this.textureLoader.load('assets/images/panchtatva_layers/air_cyclone_diffuse.png', (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      cycloneUniforms.uTexture.value = tex;
    });

    // Tornado Funnel Shader (Double-sided, additive wind vortex)
    const funnelMat = new THREE.ShaderMaterial({
      uniforms: cycloneUniforms,
      vertexShader: `
        uniform float uTime;
        varying vec2 vUv;
        varying vec3 vViewPos;

        void main() {
          vUv = uv;
          vec3 pos = position;
          // Aerodynamic helical flutter
          float flutter = sin(pos.y * 3.5 - uTime * 4.5) * 0.12;
          pos.x += flutter;
          pos.z += cos(pos.y * 3.5 - uTime * 4.5) * 0.12;

          vec4 mv = modelViewMatrix * vec4(pos, 1.0);
          vViewPos = -mv.xyz;
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        uniform sampler2D uTexture;
        uniform float uTime;
        varying vec2 vUv;
        varying vec3 vViewPos;

        void main() {
          vec2 flowUv = vUv;
          // Spiral velocity: faster at the narrow bottom, wide billowing at the top
          flowUv.x += uTime * (0.65 + (1.0 - vUv.y) * 0.85);
          flowUv.y -= uTime * 0.12;

          vec4 texCol = texture2D(uTexture, flowUv);

          // Luminous aerodynamic wind coloration (cyan-tinted ethereal white)
          vec3 windColor = mix(texCol.rgb, vec3(0.65, 0.92, 1.0), 0.45);
          float alpha = texCol.a * 0.88;

          // Atmospheric Fresnel edge rim
          vec3 viewDir = normalize(vViewPos);
          float fresnel = pow(1.0 - abs(dot(viewDir, vec3(0.0, 0.0, 1.0))), 2.0);
          windColor += vec3(0.5, 0.85, 1.0) * fresnel * 0.55;

          // Fade top and bottom edges smoothly
          float edgeY = smoothstep(0.0, 0.12, vUv.y) * smoothstep(1.0, 0.85, vUv.y);

          gl_FragColor = vec4(windColor * 1.45, alpha * edgeY);
        }
      `,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    // 1. Inverted Conical Tornado Mesh
    const funnelGeo = new THREE.CylinderGeometry(3.6, 0.5, 5.2, 36, 20, true);
    const funnelMesh = new THREE.Mesh(funnelGeo, funnelMat);
    funnelMesh.position.y = 0.1;
    this.elementGroup.add(funnelMesh);

    // 2. Stacked Concentric Cyclone Vortex Discs (Differential rotation)
    const ringCount = 7;
    const cycloneRings = [];
    const ringGeo = new THREE.PlaneGeometry(1, 1);

    for (let i = 0; i < ringCount; i++) {
      const frac = i / (ringCount - 1);
      const y = -2.2 + frac * 4.6;
      const radius = 1.0 + Math.pow(frac, 0.85) * 3.2;

      const rMat = new THREE.MeshBasicMaterial({
        map: null,
        transparent: true,
        opacity: 0.55 + frac * 0.25,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide
      });

      this.textureLoader.load('assets/images/panchtatva_layers/air_cyclone_diffuse.png', (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        rMat.map = tex;
        rMat.needsUpdate = true;
      });

      const rMesh = new THREE.Mesh(ringGeo, rMat);
      rMesh.scale.set(radius * 2, radius * 2, 1);
      rMesh.rotation.x = Math.PI / 2;
      rMesh.position.y = y;
      this.elementGroup.add(rMesh);

      cycloneRings.push({
        mesh: rMesh,
        speed: 1.8 + (1.0 - frac) * 2.4,
        dir: i % 2 === 0 ? 1 : 1.15
      });
    }

    // 3. 600 Helical Tornado Streamline Particles
    const pCount = 600;
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(pCount * 3);
    const pCol = new Float32Array(pCount * 3);
    const particleData = [];

    const colors = [
      new THREE.Color(0xffffff),
      new THREE.Color(0xe0f7fa),
      new THREE.Color(0x80deea),
      new THREE.Color(0x26c6da)
    ];

    for (let i = 0; i < pCount; i++) {
      const frac = Math.random();
      const y = -2.4 + frac * 4.8;
      const radius = 0.5 + Math.pow(frac, 0.82) * 3.0;
      const theta = Math.random() * Math.PI * 2;

      pPos[i * 3] = Math.cos(theta) * radius;
      pPos[i * 3 + 1] = y;
      pPos[i * 3 + 2] = Math.sin(theta) * radius;

      const c = colors[i % colors.length];
      pCol[i * 3] = c.r;
      pCol[i * 3 + 1] = c.g;
      pCol[i * 3 + 2] = c.b;

      particleData.push({
        frac: frac,
        theta: theta,
        speedTheta: 2.2 + (1.0 - frac) * 3.0,
        speedY: 0.18 + Math.random() * 0.25
      });
    }

    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));

    const pMat = new THREE.PointsMaterial({
      size: 0.22,
      map: this.circleTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.90,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const particles = new THREE.Points(pGeo, pMat);
    this.elementGroup.add(particles);

    this.sceneUpdateFn = (time, delta) => {
      cycloneUniforms.uTime.value = time;
      funnelMesh.rotation.y = time * 0.85;

      cycloneRings.forEach(r => {
        r.mesh.rotation.z += r.speed * delta;
      });

      const pos = particles.geometry.attributes.position.array;
      for (let i = 0; i < pCount; i++) {
        const u = particleData[i];
        u.frac += u.speedY * delta;
        if (u.frac > 1.0) u.frac = 0.0;

        u.theta += u.speedTheta * delta;
        const radius = 0.5 + Math.pow(u.frac, 0.82) * 3.0;
        const y = -2.4 + u.frac * 4.8;

        const idx = i * 3;
        pos[idx] = Math.cos(u.theta) * radius;
        pos[idx + 1] = y;
        pos[idx + 2] = Math.sin(u.theta) * radius;
      }
      particles.geometry.attributes.position.needsUpdate = true;
    };
  }

  /**
   * 3. FIRE (AGNI) - Roaring Volumetric 3D Flame Pillar / Fire Column (Matching Reference)
   */
  buildAgniScene() {
    const amb = new THREE.AmbientLight(0x380a00, 0.5);
    const firePoint = new THREE.PointLight(0xff6a00, 4.8, 20, 1.2);
    firePoint.position.set(0, 0.4, 1.8);
    this.scene.add(amb);
    this.scene.add(firePoint);

    const flameUniforms = {
      uTexture: { value: null },
      uTime: { value: 0 }
    };

    this.textureLoader.load('assets/images/panchtatva_layers/fire_diffuse.png', (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      flameUniforms.uTexture.value = tex;
    });

    const flameMat = new THREE.ShaderMaterial({
      uniforms: flameUniforms,
      vertexShader: `
        uniform float uTime;
        varying vec2 vUv;
        varying vec3 vPosition;

        void main() {
          vUv = uv;
          vec3 pos = position;

          // Organic upward curl and turbulent heat distortion
          float curl = pow(1.0 - uv.y, 1.25);
          pos.x += sin(uv.y * 6.8 - uTime * 7.5 + uv.x * 3.5) * curl * 0.42;
          pos.y += sin(uv.x * 7.5 - uTime * 4.8) * curl * 0.24;
          pos.z += cos(uv.y * 7.2 - uTime * 6.2) * curl * 0.32;

          vPosition = pos;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D uTexture;
        uniform float uTime;
        varying vec2 vUv;
        varying vec3 vPosition;

        float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                     mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
        }

        void main() {
          vec2 flowUv = vUv;
          float n = noise(vUv * 6.0 - vec2(0.0, uTime * 5.0));
          flowUv.x += (n - 0.5) * 0.07 * (1.0 - vUv.y);
          flowUv.y += (n - 0.5) * 0.05 * (1.0 - vUv.y);

          vec4 texColor = texture2D(uTexture, flowUv);

          // Thermal flicker
          float flicker = 1.0 + sin(uTime * 16.0) * 0.12 + cos(uTime * 24.0) * 0.08;

          // Combustion core ignition at the base
          vec3 col = texColor.rgb * flicker * 1.45;
          if (vUv.y < 0.30) {
            col += vec3(0.55, 0.40, 0.18) * (1.0 - vUv.y * 3.3);
          }

          gl_FragColor = vec4(col, texColor.a * 0.98);
        }
      `,
      transparent: true,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    // 4 Volumetric Curved Intersecting Flame Blades (0°, 45°, 90°, 135°)
    const flameGeo = new THREE.PlaneGeometry(5.8, 7.8, 48, 48);
    for (let i = 0; i < 4; i++) {
      const fMesh = new THREE.Mesh(flameGeo, flameMat);
      fMesh.rotation.y = (Math.PI / 4) * i;
      fMesh.position.y = -0.1;
      this.elementGroup.add(fMesh);
    }

    // Cylindrical Volumetric Flame Core Mesh
    const coreGeo = new THREE.CylinderGeometry(1.5, 2.4, 7.5, 32, 24, true);
    const coreMesh = new THREE.Mesh(coreGeo, flameMat);
    coreMesh.position.y = -0.1;
    this.elementGroup.add(coreMesh);

    // 300 Swirling Incandescent Embers & Sparks
    const emberCount = 300;
    const emberGeo = new THREE.BufferGeometry();
    const emberPos = new Float32Array(emberCount * 3);
    const emberCol = new Float32Array(emberCount * 3);
    const emberData = [];

    const cGold = new THREE.Color(0xffd54f);
    const cAmber = new THREE.Color(0xff7043);
    const cRed = new THREE.Color(0xf44336);

    for (let i = 0; i < emberCount; i++) {
      emberPos[i * 3] = (Math.random() - 0.5) * 3.0;
      emberPos[i * 3 + 1] = -2.5 + Math.random() * 5.8;
      emberPos[i * 3 + 2] = (Math.random() - 0.5) * 3.0;

      const c = i % 3 === 0 ? cGold : (i % 3 === 1 ? cAmber : cRed);
      emberCol[i * 3] = c.r;
      emberCol[i * 3 + 1] = c.g;
      emberCol[i * 3 + 2] = c.b;

      emberData.push({
        radius: 0.8 + Math.random() * 1.8,
        theta: Math.random() * Math.PI * 2,
        vy: 0.045 + Math.random() * 0.075,
        swaySpeed: 2.2 + Math.random() * 3.0,
        age: Math.random() * 80,
        maxAge: 70 + Math.random() * 50
      });
    }

    emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPos, 3));
    emberGeo.setAttribute('color', new THREE.BufferAttribute(emberCol, 3));

    const emberMat = new THREE.PointsMaterial({
      size: 0.25,
      map: this.circleTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const embers = new THREE.Points(emberGeo, emberMat);
    this.elementGroup.add(embers);

    this.sceneUpdateFn = (time, delta) => {
      flameUniforms.uTime.value = time;
      firePoint.intensity = 4.2 + Math.sin(time * 18.0) * 0.9;
      coreMesh.rotation.y = time * 0.25;

      const pos = embers.geometry.attributes.position.array;
      for (let i = 0; i < emberCount; i++) {
        const u = emberData[i];
        u.theta += 2.0 * delta;
        u.age += 1;

        const idx = i * 3;
        pos[idx] = Math.cos(u.theta) * u.radius;
        pos[idx + 1] += u.vy;
        pos[idx + 2] = Math.sin(u.theta) * u.radius;

        if (pos[idx + 1] > 4.2 || u.age > u.maxAge) {
          pos[idx + 1] = -2.5 + Math.random() * 0.5;
          u.age = 0;
        }
      }
      embers.geometry.attributes.position.needsUpdate = true;
    };
  }

  /**
   * 4. WATER (JAL) - Photorealistic 3D Gerstner Deep-Ocean Swell, Subsurface Caustics & Breaking Foam
   */
  buildJalScene() {
    this.camera.position.set(0, 2.35, 7.6);
    this.camera.lookAt(0, -0.35, 0);

    const amb = new THREE.AmbientLight(0x0a2540, 0.8);
    const sun = new THREE.DirectionalLight(0xffffff, 3.2);
    sun.position.set(5, 8, 6);
    this.scene.add(amb);
    this.scene.add(sun);

    const oceanGeo = new THREE.PlaneGeometry(11.6, 11.6, 160, 160);
    oceanGeo.rotateX(-Math.PI / 2);

    const oceanUniforms = {
      uTime: { value: 0 }
    };

    const oceanMat = new THREE.ShaderMaterial({
      uniforms: oceanUniforms,
      vertexShader: `
        uniform float uTime;
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;
        varying vec2 vPosXZ;
        varying float vWaveHeight;
        varying float vJacobianFoam;

        // Returns vec4(dx, dy, dz, slopeContribution) for a directional Gerstner wave
        vec3 gerstnerWave(vec2 xz, vec2 dir, float steepness, float wavelength, float speed, float t, inout vec3 tangent, inout vec3 binormal) {
          float k = 6.2831853 / wavelength;
          float c = sqrt(9.8 / k) * speed;
          vec2 d = normalize(dir);
          float f = k * (dot(d, xz) - c * t);
          float a = steepness / k;

          float sinF = sin(f);
          float cosF = cos(f);

          tangent += vec3(
            -d.x * d.x * (steepness * sinF),
            d.x * (steepness * cosF),
            -d.x * d.y * (steepness * sinF)
          );
          binormal += vec3(
            -d.x * d.y * (steepness * sinF),
            d.y * (steepness * cosF),
            -d.y * d.y * (steepness * sinF)
          );

          return vec3(
            d.x * (a * cosF),
            a * sinF,
            d.y * (a * cosF)
          );
        }

        void main() {
          vec3 gridPos = position;
          vec2 xz = gridPos.xz;
          vPosXZ = xz;

          // Edge fade so outer ocean tapers smoothly to flat at radial boundary
          float distR = length(xz);
          float radialEnv = smoothstep(5.6, 2.2, distR);

          vec3 tangent = vec3(1.0, 0.0, 0.0);
          vec3 binormal = vec3(0.0, 0.0, 1.0);
          vec3 disp = vec3(0.0);

          // 5 layered Gerstner swells for authentic peaked crests & wide troughs
          disp += gerstnerWave(xz, vec2(0.88, 0.45), 0.24, 5.2, 0.72, uTime, tangent, binormal);
          disp += gerstnerWave(xz, vec2(0.45, -0.89), 0.18, 3.6, 0.80, uTime, tangent, binormal);
          disp += gerstnerWave(xz, vec2(-0.65, 0.75), 0.14, 2.4, 0.92, uTime, tangent, binormal);
          disp += gerstnerWave(xz, vec2(0.95, -0.25), 0.10, 1.55, 1.05, uTime, tangent, binormal);
          disp += gerstnerWave(xz, vec2(-0.30, -0.95), 0.07, 1.05, 1.15, uTime, tangent, binormal);

          gridPos += disp * radialEnv;
          gridPos.y -= 0.15;

          vec3 localNormal = normalize(mix(vec3(0.0, 1.0, 0.0), cross(binormal, tangent), radialEnv));
          vWorldNormal = normalize(mat3(modelMatrix) * localNormal);
          vWaveHeight = disp.y * radialEnv;
          vJacobianFoam = clamp((1.0 - localNormal.y) * 2.2 + smoothstep(0.28, 0.68, vWaveHeight) * 0.65, 0.0, 1.0);

          vec4 worldPos = modelMatrix * vec4(gridPos, 1.0);
          vWorldPos = worldPos.xyz;
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;
        varying vec2 vPosXZ;
        varying float vWaveHeight;
        varying float vJacobianFoam;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }

        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
          for (int i = 0; i < 4; i++) {
            v += a * noise(p);
            p = rot * p * 2.05;
            a *= 0.5;
          }
          return v;
        }

        void main() {
          float distR = length(vPosXZ);
          float circleAlpha = smoothstep(5.5, 3.0, distR);
          if (circleAlpha <= 0.005) discard;

          // High-frequency scrolling wind micro-ripples for crisp liquid detail
          vec2 p1 = vPosXZ * 2.4 + vec2(uTime * 0.42, uTime * 0.28);
          vec2 p2 = vPosXZ * 4.8 + vec2(-uTime * 0.35, uTime * 0.50);
          float r1 = fbm(p1);
          float r2 = fbm(p2);
          float rippleH = r1 * 0.6 + r2 * 0.4;

          float eps = 0.06;
          float rx = (fbm(p1 + vec2(eps, 0.0)) - r1) * 0.75 + (fbm(p2 + vec2(eps, 0.0)) - r2) * 0.55;
          float rz = (fbm(p1 + vec2(0.0, eps)) - r1) * 0.75 + (fbm(p2 + vec2(0.0, eps)) - r2) * 0.55;

          vec3 N = normalize(vWorldNormal + vec3(-rx * 1.4, 0.0, -rz * 1.4));
          if (!gl_FrontFacing) N = -N;

          vec3 V = normalize(cameraPosition - vWorldPos);
          float NdotV = clamp(dot(N, V), 0.0, 1.0);

          // True Water Fresnel (IOR = 1.333 -> F0 = 0.0204)
          float fresnel = 0.0204 + (1.0 - 0.0204) * pow(1.0 - NdotV, 4.5);

          // Deep Abyssal Sapphire & Underwater Caustic Shimmer
          vec3 abyssBlue = vec3(0.006, 0.055, 0.16);
          vec3 deepOcean = vec3(0.012, 0.22, 0.44);
          vec3 waterCol = mix(abyssBlue, deepOcean, smoothstep(-0.35, 0.35, vWaveHeight));

          // Animated subsurface caustic rays in troughs
          float caustic = pow(1.0 - abs(sin(vPosXZ.x * 2.5 + rippleH * 4.0 + uTime * 1.2) * cos(vPosXZ.y * 2.5 - uTime * 1.0)), 4.0);
          waterCol += vec3(0.02, 0.40, 0.62) * caustic * smoothstep(4.5, 0.5, distR) * 0.28;

          // Subsurface Scattering (SSS) emerald-turquoise glow inside raised wave crests
          float sssFactor = smoothstep(0.08, 0.58, vWaveHeight) * pow(clamp(1.0 - NdotV * 0.65, 0.0, 1.0), 1.6);
          vec3 sssTeal = vec3(0.03, 0.68, 0.85);
          waterCol += sssTeal * sssFactor * 0.75;

          // Grazing-angle sky & moon horizon reflection
          vec3 R = reflect(-V, N);
          vec3 horizonSky = mix(vec3(0.02, 0.12, 0.28), vec3(0.32, 0.76, 0.96), smoothstep(0.0, 0.55, max(R.y, 0.0)));
          vec3 col = mix(waterCol, horizonSky, clamp(fresnel * 1.15, 0.0, 0.92));

          // Dual Sunlight / Moonlight Specular Glint Path
          vec3 sunDir = normalize(vec3(0.42, 0.65, -0.62));
          vec3 H = normalize(sunDir + V);
          float specSharp = pow(max(dot(N, H), 0.0), 240.0);
          float specSoft = pow(max(dot(N, H), 0.0), 28.0);
          col += vec3(1.0, 0.99, 0.96) * specSharp * 2.2;
          col += vec3(0.45, 0.85, 1.0) * specSoft * 0.32;

          // Secondary cool rim glint
          vec3 rimDir = normalize(vec3(-0.6, 0.55, 0.58));
          vec3 H2 = normalize(rimDir + V);
          col += vec3(0.65, 0.92, 1.0) * pow(max(dot(N, H2), 0.0), 120.0) * 0.85;

          // Procedural lacy sea-foam along steep breaking wave crests
          float foamNoise = fbm(vPosXZ * 3.8 - vec2(uTime * 0.3, uTime * 0.2));
          float foamMask = smoothstep(0.42, 0.88, vJacobianFoam + foamNoise * 0.42 - 0.18);
          col = mix(col, vec3(0.88, 0.96, 1.0), foamMask * 0.78);

          gl_FragColor = vec4(col, circleAlpha * 0.97);
        }
      `,
      transparent: true,
      depthWrite: true,
      side: THREE.DoubleSide
    });

    const oceanMesh = new THREE.Mesh(oceanGeo, oceanMat);
    oceanMesh.position.y = -0.2;
    this.elementGroup.add(oceanMesh);

    // Subtle fine sea-spray mist wisps rising only near breaking crests
    const mistCount = 85;
    const mistGeo = new THREE.BufferGeometry();
    const mistPos = new Float32Array(mistCount * 3);
    const mistData = [];

    for (let i = 0; i < mistCount; i++) {
      const r = Math.random() * 4.0;
      const a = Math.random() * Math.PI * 2;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      const y = 0.05 + Math.random() * 0.8;

      mistPos[i * 3] = x;
      mistPos[i * 3 + 1] = y;
      mistPos[i * 3 + 2] = z;

      mistData.push({
        baseX: x,
        baseZ: z,
        age: Math.random() * 2.2,
        maxAge: 1.6 + Math.random() * 1.2,
        vx: 0.25 + Math.random() * 0.35,
        vy: 0.35 + Math.random() * 0.45
      });
    }

    mistGeo.setAttribute('position', new THREE.BufferAttribute(mistPos, 3));
    const mistMat = new THREE.PointsMaterial({
      color: 0xcffafe,
      size: 0.08,
      map: this.circleTex,
      transparent: true,
      opacity: 0.32,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const mistPoints = new THREE.Points(mistGeo, mistMat);
    this.elementGroup.add(mistPoints);

    this.sceneUpdateFn = (time, delta) => {
      const dt = Math.min(delta, 0.05);
      oceanUniforms.uTime.value = time;

      const mPos = mistPoints.geometry.attributes.position.array;
      const g = 0.75;
      for (let i = 0; i < mistCount; i++) {
        const m = mistData[i];
        m.age += dt;
        if (m.age > m.maxAge) m.age = 0;
        const t = m.age;
        mPos[i * 3] = m.baseX + m.vx * t;
        mPos[i * 3 + 1] = Math.max(-0.1, 0.08 + m.vy * t - 0.5 * g * t * t);
        mPos[i * 3 + 2] = m.baseZ + m.vx * 0.4 * t;
      }
      mistPoints.geometry.attributes.position.needsUpdate = true;
    };
  }

  /**
   * 5. EARTH (PRITHVI) - Realistic NASA Blue Marble Rotating Globe with Clouds & Night Lights
   */
  buildPrithviScene() {
    const amb = new THREE.AmbientLight(0x060914, 0.25);
    const sun = new THREE.DirectionalLight(0xfffaed, 3.2);
    sun.position.set(6, 4, 5);
    this.scene.add(amb);
    this.scene.add(sun);

    const earthRadius = 2.4;
    const earthGeo = new THREE.SphereGeometry(earthRadius, 64, 64);

    const earthUniforms = {
      uDayTexture: { value: null },
      uNightTexture: { value: null },
      uSunPosition: { value: new THREE.Vector3(6, 4, 5) }
    };

    this.textureLoader.load('assets/images/panchtatva_layers/nasa_blue_marble.jpg', (dayTex) => {
      dayTex.colorSpace = THREE.SRGBColorSpace;
      earthUniforms.uDayTexture.value = dayTex;
    });

    this.textureLoader.load('assets/images/panchtatva_layers/earth_night.jpg', (nightTex) => {
      nightTex.colorSpace = THREE.SRGBColorSpace;
      earthUniforms.uNightTexture.value = nightTex;
    });

    const earthMat = new THREE.ShaderMaterial({
      uniforms: earthUniforms,
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vSunDir;
        varying vec3 vViewDir;
        uniform vec3 uSunPosition;

        void main() {
          vUv = uv;
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vNormal = normalize(mat3(modelMatrix) * normal);
          vSunDir = normalize(uSunPosition - worldPos.xyz);
          vViewDir = normalize(cameraPosition - worldPos.xyz);
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,
      fragmentShader: `
        uniform sampler2D uDayTexture;
        uniform sampler2D uNightTexture;
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vSunDir;
        varying vec3 vViewDir;

        void main() {
          float NdotL = dot(vNormal, vSunDir);
          float dayFactor = smoothstep(-0.15, 0.25, NdotL);

          vec4 dayColor = texture2D(uDayTexture, vUv);
          vec4 nightColor = texture2D(uNightTexture, vUv);

          // Ocean specular sun glint
          vec3 halfVec = normalize(vSunDir + vViewDir);
          float spec = pow(max(dot(vNormal, halfVec), 0.0), 32.0);
          float oceanMask = smoothstep(0.40, 0.05, dayColor.r * 0.5 + dayColor.g * 0.5);

          vec3 litDay = dayColor.rgb * (max(0.08, NdotL) * 1.35) + vec3(0.9, 0.95, 1.0) * spec * oceanMask * dayFactor * 0.55;
          vec3 litNight = nightColor.rgb * 1.85 * (1.0 - dayFactor);

          // Rayleigh atmosphere limb scattering
          float rim = 1.0 - max(dot(vNormal, vViewDir), 0.0);
          vec3 atmosphere = vec3(0.20, 0.48, 0.90) * pow(rim, 3.8) * max(0.0, NdotL + 0.35);

          vec3 finalColor = mix(litNight, litDay, dayFactor) + atmosphere;
          gl_FragColor = vec4(finalColor, 1.0);
        }
      `
    });

    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    earthMesh.rotation.z = 0.41; // 23.5° axial tilt
    this.elementGroup.add(earthMesh);

    // Rotating Cloud Layer
    let cloudMesh = null;
    const cloudGeo = new THREE.SphereGeometry(earthRadius * 1.018, 64, 64);
    this.textureLoader.load('assets/images/panchtatva_layers/earth_clouds.png', (cTex) => {
      cTex.colorSpace = THREE.SRGBColorSpace;
      const cMat = new THREE.MeshStandardMaterial({
        map: cTex,
        transparent: true,
        opacity: 0.45,
        blending: THREE.NormalBlending,
        roughness: 0.9,
        depthWrite: false
      });
      cloudMesh = new THREE.Mesh(cloudGeo, cMat);
      cloudMesh.rotation.z = 0.41;
      this.elementGroup.add(cloudMesh);
    });

    this.sceneUpdateFn = () => {
      earthMesh.rotation.y += 0.003;
      if (cloudMesh) {
        cloudMesh.rotation.y += 0.0042;
      }
    };
  }
}

// Instantiate and expose globally
window.addEventListener('DOMContentLoaded', () => {
  window.element3dModalViewer = new Element3DModalViewer();
});

export default Element3DModalViewer;
