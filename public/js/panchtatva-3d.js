/**
 * GANITH 2026 – PANCHTATVA: THE COSMIC SYNTHESIS
 * Realistic Floating Panchtatva Background Engine
 * Mathematics and Statistics Association (MSA) – PCACS
 * 
 * Cinematic Dark Cosmic Environment matching the Master Reference Artwork:
 * ┌──────────────────────────────────────────────┐
 * │ FIRE (Upper-Left)   SOLAR SYSTEM (Upper-Right)│
 * │                                              │
 * │                  EARTH                       │
 * │                 (Centre)                     │
 * │                                              │
 * │ WATER (Lower-Left)          AIR (Lower-Right)│
 * └──────────────────────────────────────────────┘
 * 
 * 1. CENTRE: Real NASA Blue Marble Earth (Priority One)
 *    - Authentic high-resolution NASA Blue Marble photographic globe.
 *    - Real space lighting with realistic day/night terminator.
 *    - Night-side illuminated city lights (earth_night.jpg).
 *    - Thin Rayleigh atmospheric scattering limb glow (no cartoon circles/rings).
 *    - Separate rotating cloud sphere using authentic earth_clouds.png.
 *    - Continuous slow axial rotation on 23.5° tilt.
 * 
 * 2. UPPER-RIGHT: Realistic 3D Solar System & Cosmic Galaxy (Akash)
 *    - Spiral galaxy tilted in deep space cosmic background.
 *    - Radiant Sun with glowing photosphere and coronal flares.
 *    - 9 Astronomical bodies (Mercury to Pluto) with authentic surface maps.
 *    - Saturn with tilted Cassini-division concentric rings.
 *    - Tilted Keplerian orbital plane with subtle golden elliptical tracks.
 * 
 * 3. UPPER-LEFT: Realistic Animated Fire (Agni)
 *    - Authentic transparent flame plume asset (layer_fire.png).
 *    - Multi-octave curl-noise vertex displacement, thermal glow, upward motion.
 *    - Rising glowing embers and thermal sparks drifting into the cosmos.
 * 
 * 4. LOWER-LEFT: Realistic Animated Water (Jal)
 *    - Curved 3D ocean wave asset (layer_water.png) surging toward the center.
 *    - Real-time wave displacement shader, caustic glints, specular sun highlights.
 *    - Glistening sea spray droplets around the wave crest.
 * 
 * 5. LOWER-RIGHT: Realistic Animated Air (Vayu)
 *    - Silky ethereal wind currents asset (layer_air.png).
 *    - Procedural undulating breeze shader and drifting streamline particles.
 * 
 * 6. FOREGROUND: Craggy Cosmic Asteroids
 *    - Floating craggy 3D space rocks along bottom foreground with dual rim lighting.
 * 
 * 7. ZERO MOUSE INTERACTION:
 *    - 100% independent of mouse movements, cursor position, or scrolling.
 *    - Non-blocking canvas with pointer-events: none.
 */

import * as THREE from 'three';

class Panchtatva3DEngine {
  constructor() {
    this.canvas = document.getElementById('bg-canvas');
    if (!this.canvas) {
      console.error('Panchtatva3D: Canvas element #bg-canvas not found!');
      return;
    }

    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.clock = new THREE.Clock();
    this.textureLoader = new THREE.TextureLoader();

    // Element Groups for Independent Floating Coordinates
    this.cosmosGroup = new THREE.Group();
    this.earthGroup = new THREE.Group();
    this.fireGroup = new THREE.Group();
    this.spaceGroup = new THREE.Group();
    this.waterGroup = new THREE.Group();
    this.airGroup = new THREE.Group();
    this.debrisGroup = new THREE.Group();

    // Regional Base Positions matching the reference composition
    this.basePositions = {
      earth: new THREE.Vector3(0, -0.2, 1.8),
      fire: new THREE.Vector3(-11.5, 5.5, 0.5),
      space: new THREE.Vector3(11.0, 5.5, -0.5),
      water: new THREE.Vector3(-10.2, -5.2, 1.5),
      air: new THREE.Vector3(10.5, -5.0, 1.2)
    };

    // Earth components
    this.earthMesh = null;
    this.cloudMesh = null;
    this.earthUniforms = null;

    // Solar system components
    this.celestialPlanets = [];
    this.sunMesh = null;
    this.sunCorona = null;
    this.sunFlare = null;
    this.sunUniforms = null;
    this.coronaUniforms = null;
    this.galaxyMesh = null;

    // Fire components
    this.fireMesh = null;
    this.fireUniforms = null;
    this.fireSparks = null;
    this.fireSparksData = [];

    // Water components
    this.waterMesh = null;
    this.waterUniforms = null;
    this.waterDroplets = null;
    this.waterDropletData = [];

    // Air components
    this.airMesh = null;
    this.airUniforms = null;
    this.airParticles = null;
    this.airStreamData = [];

    // Asteroids
    this.asteroids = [];

    // Shared soft circle texture for particles
    this.circleTexture = this.createSoftCircleTexture();

    this.init();
  }

  createSoftCircleTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.35, 'rgba(255, 255, 255, 0.85)');
    grad.addColorStop(0.7, 'rgba(255, 255, 255, 0.2)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
    const texture = new THREE.CanvasTexture(canvas);
    texture.generateMipmaps = true;
    return texture;
  }

  init() {
    // 1. Scene
    this.scene = new THREE.Scene();

    // 2. Camera: Fixed perspective, strictly independent of cursor or scroll
    const aspect = window.innerWidth / window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(45, aspect, 0.1, 1000);
    this.camera.position.set(0, 0, 24);
    this.camera.lookAt(0, 0, 0);

    // 3. WebGL Renderer
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
      stencil: false
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;

    // 4. Lighting: Space Directional Sunlight & Dark Cosmic Fill
    this.setupLighting();

    // 5. Build Deep Starfield and the 5 Elements + Foreground Debris
    this.buildDeepCosmos();
    this.buildEarth();        // CENTRE: Priority One Real Photographic Earth
    this.buildFire();         // UPPER-LEFT: Realistic Animated Fire
    this.buildSolarSystem();  // UPPER-RIGHT: Realistic 3D Solar System + Galaxy
    this.buildWater();        // LOWER-LEFT: Realistic Animated Water
    this.buildAir();          // LOWER-RIGHT: Realistic Animated Air
    this.buildForegroundDebris(); // BOTTOM: Floating Craggy Asteroids

    // Add Groups to Scene
    this.scene.add(this.cosmosGroup);
    this.scene.add(this.spaceGroup);
    this.scene.add(this.fireGroup);
    this.scene.add(this.waterGroup);
    this.scene.add(this.airGroup);
    this.scene.add(this.earthGroup); // Earth on upper layer for clear focal prominence
    this.scene.add(this.debrisGroup);

    // Apply responsive framing for desktop vs mobile portrait viewports
    this.updateResponsiveLayout();

    // 6. Responsive Resize (No mouse or scroll listeners)
    window.addEventListener('resize', this.onResize.bind(this));

    // 7. Start Independent Continuous 60 FPS Animation Loop
    this.animate = this.animate.bind(this);
    requestAnimationFrame(this.animate);

    console.log('🌌 GANITH 2026: Realistic Floating Panchtatva Background Engine Active (Zero Mouse Interaction).');
  }

  setupLighting() {
    // Deep dark cosmic ambient fill (never washes out physical materials)
    this.ambientLight = new THREE.AmbientLight(0x060914, 0.22);
    this.scene.add(this.ambientLight);

    // Dominant Directional Sunlight casting a natural day/night terminator across the scene
    this.sunLight = new THREE.DirectionalLight(0xfff5ea, 3.0);
    this.sunLight.position.set(11.0, 6.0, 5.0);
    this.scene.add(this.sunLight);

    // Fiery warm point light on upper left
    this.firePointLight = new THREE.PointLight(0xff6600, 1.4, 22, 1.8);
    this.firePointLight.position.set(-11.5, 5.5, 2.5);
    this.scene.add(this.firePointLight);
  }

  /**
   * Deep Cosmic Space: Starfield & Background Nebula Clouds
   */
  buildDeepCosmos() {
    const starCount = 550;
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(starCount * 3);
    const col = new Float32Array(starCount * 3);

    const palettes = [
      new THREE.Color(0xffffff),
      new THREE.Color(0xdbeafe),
      new THREE.Color(0xfef08a),
      new THREE.Color(0xe0e7ff),
      new THREE.Color(0xfbcfe8)
    ];

    for (let i = 0; i < starCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 85;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 55;
      pos[i * 3 + 2] = -30 + Math.random() * 12;

      const c = palettes[i % palettes.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.24,
      map: this.circleTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.80,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    this.starPoints = new THREE.Points(geo, mat);
    this.cosmosGroup.add(this.starPoints);
  }

  /* =========================================================================
     1. CENTRE: REAL PHOTOGRAPHIC NASA BLUE MARBLE EARTH (FIRST PRIORITY)
     Photographic NASA Blue Marble day texture + night city lights on shadow side.
     Separate rotating cloud sphere with real earth_clouds.png.
     Authentic Rayleigh limb scattering glow. Zero blue frames, rings, or cartoon borders.
     ========================================================================= */
  buildEarth() {
    this.earthGroup.position.copy(this.basePositions.earth);

    const earthRadius = 3.30;
    const earthGeo = new THREE.SphereGeometry(earthRadius, 64, 64);

    this.earthUniforms = {
      uDayTexture: { value: null },
      uNightTexture: { value: null },
      uSunPosition: { value: new THREE.Vector3(11.0, 6.0, 5.0) }
    };

    // Load NASA Blue Marble day texture
    this.textureLoader.load('assets/images/panchtatva_layers/nasa_blue_marble.jpg', (dayTex) => {
      dayTex.colorSpace = THREE.SRGBColorSpace;
      dayTex.anisotropy = Math.min(this.renderer.capabilities.getMaxAnisotropy(), 8);
      this.earthUniforms.uDayTexture.value = dayTex;
    });

    // Load authentic NASA night lights texture
    this.textureLoader.load('assets/images/panchtatva_layers/earth_night.jpg', (nightTex) => {
      nightTex.colorSpace = THREE.SRGBColorSpace;
      nightTex.anisotropy = Math.min(this.renderer.capabilities.getMaxAnisotropy(), 8);
      this.earthUniforms.uNightTexture.value = nightTex;
    });

    // Physically-inspired Day/Night Terminator + Rayleigh Limb Scattering Shader
    const earthCustomMat = new THREE.ShaderMaterial({
      uniforms: this.earthUniforms,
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
          
          // Smooth day/night terminator transition
          float dayFactor = smoothstep(-0.15, 0.25, NdotL);

          vec4 dayColor = texture2D(uDayTexture, vUv);
          vec4 nightColor = texture2D(uNightTexture, vUv);

          // Specular highlight on ocean surfaces
          vec3 halfVec = normalize(vSunDir + vViewDir);
          float specIntensity = pow(max(dot(vNormal, halfVec), 0.0), 32.0);
          // Ocean mask (water is darker in red/green channels than land)
          float oceanMask = smoothstep(0.40, 0.05, dayColor.r * 0.5 + dayColor.g * 0.5);
          vec3 specColor = vec3(0.9, 0.95, 1.0) * specIntensity * oceanMask * dayFactor * 0.55;

          // Realistic daytime lighting with cosine falloff
          vec3 litDay = dayColor.rgb * (max(0.08, NdotL) * 1.30) + specColor;

          // Night side with illuminated glowing golden city lights
          vec3 litNight = nightColor.rgb * 1.85 * (1.0 - dayFactor);

          // Atmosphere limb Fresnel glow (Rayleigh scattering)
          float fresnel = 1.0 - max(dot(vNormal, vViewDir), 0.0);
          vec3 atmosphereGlow = vec3(0.20, 0.48, 0.90) * pow(fresnel, 3.8) * max(0.0, NdotL + 0.35);

          vec3 finalColor = mix(litNight, litDay, dayFactor) + atmosphereGlow;

          gl_FragColor = vec4(finalColor, 1.0);
        }
      `
    });

    this.earthMesh = new THREE.Mesh(earthGeo, earthCustomMat);
    this.earthMesh.rotation.z = 0.41; // Authentic 23.5° axial tilt
    this.earthGroup.add(this.earthMesh);

    // 2. Separate Subtly Moving Cloud Layer (Authentic NASA Cloud Texture)
    const cloudGeo = new THREE.SphereGeometry(earthRadius * 1.018, 64, 64);
    this.textureLoader.load('assets/images/panchtatva_layers/earth_clouds.png', (cloudTex) => {
      cloudTex.colorSpace = THREE.SRGBColorSpace;
      const cloudMat = new THREE.MeshStandardMaterial({
        map: cloudTex,
        transparent: true,
        opacity: 0.46,
        blending: THREE.NormalBlending,
        roughness: 0.90,
        depthWrite: false
      });

      this.cloudMesh = new THREE.Mesh(cloudGeo, cloudMat);
      this.cloudMesh.rotation.z = 0.41;
      this.earthGroup.add(this.cloudMesh);
    });
  }

  /* =========================================================================
     2. UPPER-RIGHT: REALISTIC 3D SOLAR SYSTEM & SPIRAL GALAXY (AKASH)
     Spiral galaxy in deep cosmic background.
     Radiant Sun with golden photosphere and coronal flare.
     9 Spherical celestial bodies with authentic textures in Keplerian orbits.
     Saturn with tilted Cassini-division rings.
     Subtle golden elliptical tracks in tilted 3D plane.
     ========================================================================= */
  buildSolarSystem() {
    this.spaceGroup.position.copy(this.basePositions.space);

    // 1. Tilted Spiral Galaxy in Cosmic Background behind the Solar System
    const galaxyGeo = new THREE.PlaneGeometry(16.0, 16.0);
    this.textureLoader.load('assets/images/panchtatva_layers/layer_galaxy.png', (gTex) => {
      gTex.colorSpace = THREE.SRGBColorSpace;
      const gMat = new THREE.MeshBasicMaterial({
        map: gTex,
        transparent: true,
        opacity: 0.65,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      this.galaxyMesh = new THREE.Mesh(galaxyGeo, gMat);
      this.galaxyMesh.position.set(2.5, 2.0, -9.0);
      this.galaxyMesh.rotation.x = 0.60;
      this.galaxyMesh.rotation.z = -0.45;
      this.spaceGroup.add(this.galaxyMesh);
    });

    // 2. Central Realistic NASA-Grade Dynamic Sun
    this.sunUniforms = {
      uTime: { value: 0 }
    };

    const sunGeo = new THREE.SphereGeometry(1.20, 64, 64);
    const sunMat = new THREE.ShaderMaterial({
      uniforms: this.sunUniforms,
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

          float n1 = snoise(p + vec3(0.0, t * 0.5, t * 0.35));
          float n2 = snoise(p * 2.6 - vec3(t * 0.65, 0.0, t * 0.45));
          float n3 = snoise(p * 5.2 + vec3(t * 1.0, t * 0.8, 0.0));

          float plasma = (n1 * 0.52 + n2 * 0.33 + n3 * 0.15) * 0.5 + 0.5;

          // Realistic NASA SDO Palette
          vec3 cCore   = vec3(1.0, 0.98, 0.92);
          vec3 cGold   = vec3(1.0, 0.72, 0.14);
          vec3 cOrange = vec3(1.0, 0.40, 0.03);
          vec3 cDark   = vec3(0.70, 0.14, 0.01);

          vec3 col = mix(cDark, cOrange, smoothstep(0.12, 0.50, plasma));
          col = mix(col, cGold, smoothstep(0.46, 0.80, plasma));
          col = mix(col, cCore, smoothstep(0.76, 0.98, plasma));

          float NdotV = clamp(dot(normalize(vNormal), normalize(vViewDir)), 0.0, 1.0);
          float limb = pow(NdotV, 0.52);
          col *= (0.72 + 0.50 * limb);

          float rim = 1.0 - NdotV;
          col += vec3(1.0, 0.62, 0.12) * pow(rim, 3.0) * 2.2;

          gl_FragColor = vec4(col, 1.0);
        }
      `
    });
    this.sunMesh = new THREE.Mesh(sunGeo, sunMat);
    this.spaceGroup.add(this.sunMesh);

    // 3. Tilted Keplerian Planetary System
    this.celestialPlanets = [];

    const planetDefs = [
      { name: 'mercury', r: 0.14, orbit: 1.8, speed: 1.10, rotSpeed: 0.020, tex: 'planet_mercury.jpg', angle: 0.5 },
      { name: 'venus', r: 0.22, orbit: 2.6, speed: 0.85, rotSpeed: -0.015, tex: 'planet_venus.jpg', angle: 2.1 },
      { name: 'earth', r: 0.24, orbit: 3.5, speed: 0.70, rotSpeed: 0.025, tex: 'nasa_blue_marble.jpg', angle: 4.2, hasMoon: true },
      { name: 'mars', r: 0.18, orbit: 4.4, speed: 0.55, rotSpeed: 0.022, tex: 'planet_mars.jpg', angle: 1.2 },
      { name: 'jupiter', r: 0.62, orbit: 5.8, speed: 0.40, rotSpeed: 0.035, tex: 'planet_jupiter.jpg', angle: 5.4 },
      { name: 'saturn', r: 0.50, orbit: 7.2, speed: 0.30, rotSpeed: 0.030, tex: 'planet_saturn.jpg', angle: 3.0, hasRing: true },
      { name: 'uranus', r: 0.32, orbit: 8.6, speed: 0.22, rotSpeed: 0.020, tex: 'planet_uranus.jpg', angle: 0.3 },
      { name: 'neptune', r: 0.30, orbit: 10.0, speed: 0.16, rotSpeed: 0.018, tex: 'planet_neptune.jpg', angle: 3.8 },
      { name: 'pluto', r: 0.12, orbit: 11.4, speed: 0.11, rotSpeed: 0.012, tex: 'planet_pluto.jpg', angle: 1.9 }
    ];

    planetDefs.forEach((def) => {
      // Subtle golden elliptical Keplerian orbit track
      const curve = new THREE.EllipseCurve(0, 0, def.orbit, def.orbit * 0.75, 0, Math.PI * 2, false, 0);
      const pts = curve.getPoints(80);
      const oGeo = new THREE.BufferGeometry().setFromPoints(pts);
      const oMat = new THREE.LineBasicMaterial({
        color: 0xf59e0b,
        transparent: true,
        opacity: 0.16,
        blending: THREE.AdditiveBlending
      });
      const oLine = new THREE.Line(oGeo, oMat);
      oLine.rotation.x = 1.26;
      oLine.rotation.y = -0.12;
      this.spaceGroup.add(oLine);

      // Planet Sphere
      const pGeo = new THREE.SphereGeometry(def.r, 24, 24);
      this.textureLoader.load(`assets/images/panchtatva_layers/${def.tex}`, (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        const pMat = new THREE.MeshStandardMaterial({
          map: tex,
          roughness: 0.55,
          metalness: 0.10
        });
        const pMesh = new THREE.Mesh(pGeo, pMat);

        if (def.hasMoon) {
          const mGeo = new THREE.SphereGeometry(def.r * 0.28, 12, 12);
          const mMat = new THREE.MeshStandardMaterial({ color: 0xcccccc, roughness: 0.8 });
          const mMesh = new THREE.Mesh(mGeo, mMat);
          mMesh.position.set(def.r * 2.1, 0, 0);
          pMesh.add(mMesh);
        }

        if (def.hasRing) {
          const rGeo = new THREE.RingGeometry(def.r * 1.35, def.r * 2.6, 48);
          this.textureLoader.load('assets/images/panchtatva_layers/saturn_rings.png', (rTex) => {
            rTex.colorSpace = THREE.SRGBColorSpace;
            const rMat = new THREE.MeshBasicMaterial({
              map: rTex,
              side: THREE.DoubleSide,
              transparent: true,
              opacity: 0.85,
              depthWrite: false
            });
            const rMesh = new THREE.Mesh(rGeo, rMat);
            rMesh.rotation.x = Math.PI / 2.3;
            pMesh.add(rMesh);
          });
        }

        this.spaceGroup.add(pMesh);
        this.celestialPlanets.push({
          mesh: pMesh,
          orbitRx: def.orbit,
          orbitRz: def.orbit * 0.75,
          speed: def.speed,
          rotSpeed: def.rotSpeed,
          angle: def.angle
        });
      });
    });
  }

  /* =========================================================================
     3. UPPER-LEFT: REALISTIC ANIMATED FIRE (AGNI)
     Realistic transparent flame asset with multi-octave curl noise displacement,
     thermal incandescent core, and rising thermal sparks.
     ========================================================================= */
  buildFire() {
    this.fireGroup.position.copy(this.basePositions.fire);

    const fireGeo = new THREE.PlaneGeometry(9.6, 9.6, 48, 48);
    this.fireUniforms = {
      uTexture: { value: null },
      uTime: { value: 0 }
    };

    // Load authentic transparent flame asset
    this.textureLoader.load('assets/images/panchtatva_layers/layer_fire.png', (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      this.fireUniforms.uTexture.value = tex;
    });

    const fireShaderMat = new THREE.ShaderMaterial({
      uniforms: this.fireUniforms,
      vertexShader: `
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec3 pos = position;
          // Organic upward curling and turbulent vertex displacement
          float curl = pow(1.0 - uv.y, 1.3);
          pos.x += sin(uv.y * 7.5 - uTime * 6.5 + uv.x * 4.0) * curl * 0.38;
          pos.y += sin(uv.x * 8.5 - uTime * 4.2) * curl * 0.22;
          pos.z += cos(uv.y * 8.0 - uTime * 5.2) * curl * 0.26;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D uTexture;
        uniform float uTime;
        varying vec2 vUv;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                     mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
        }

        void main() {
          vec2 flowUv = vUv;
          float n1 = noise(vUv * 4.8 - vec2(0.0, uTime * 3.8));
          float n2 = noise(vUv * 9.5 - vec2(0.0, uTime * 5.8));
          float turbulence = n1 * 0.65 + n2 * 0.35;

          flowUv.x += (n1 - 0.5) * 0.05 * (1.0 - vUv.y);
          flowUv.y += (n2 - 0.5) * 0.04 * (1.0 - vUv.y);

          vec4 texColor = texture2D(uTexture, flowUv);

          // Thermal flicker & incandescent core enhancement
          float flicker = 1.0 + sin(uTime * 15.0) * 0.14 + cos(uTime * 24.0) * 0.08;
          vec3 fireCol = texColor.rgb * flicker;
          fireCol += vec3(0.40, 0.25, 0.05) * smoothstep(0.35, 0.85, texColor.r);

          // Soft alpha edge falloff to avoid hard square cuts
          float edgeAlpha = smoothstep(0.0, 0.10, vUv.x) * smoothstep(1.0, 0.90, vUv.x) *
                            smoothstep(0.0, 0.08, vUv.y);

          gl_FragColor = vec4(fireCol * 1.25, texColor.a * edgeAlpha);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });

    this.fireMesh = new THREE.Mesh(fireGeo, fireShaderMat);
    this.fireGroup.add(this.fireMesh);

    // Rising thermal glowing embers
    const emberCount = 120;
    const emberGeo = new THREE.BufferGeometry();
    const emberPos = new Float32Array(emberCount * 3);
    const emberCol = new Float32Array(emberCount * 3);
    this.fireSparksData = [];

    const cGold = new THREE.Color(0xffd54f);
    const cAmber = new THREE.Color(0xff9800);
    const cRed = new THREE.Color(0xf44336);

    for (let i = 0; i < emberCount; i++) {
      emberPos[i * 3] = (Math.random() - 0.5) * 4.0;
      emberPos[i * 3 + 1] = -3.8 + Math.random() * 7.5;
      emberPos[i * 3 + 2] = (Math.random() - 0.5) * 2.2;

      const c = i % 3 === 0 ? cGold : (i % 3 === 1 ? cAmber : cRed);
      emberCol[i * 3] = c.r;
      emberCol[i * 3 + 1] = c.g;
      emberCol[i * 3 + 2] = c.b;

      this.fireSparksData.push({
        vy: 0.035 + Math.random() * 0.055,
        sway: 1.5 + Math.random() * 2.2,
        age: Math.random() * 80,
        maxAge: 60 + Math.random() * 50
      });
    }

    emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPos, 3));
    emberGeo.setAttribute('color', new THREE.BufferAttribute(emberCol, 3));

    const emberMat = new THREE.PointsMaterial({
      size: 0.25,
      map: this.circleTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    this.fireSparks = new THREE.Points(emberGeo, emberMat);
    this.fireGroup.add(this.fireSparks);
  }

  /* =========================================================================
     4. LOWER-LEFT: REALISTIC ANIMATED WATER (JAL)
     Curved ocean wave geometry with multi-harmonic Gerstner wave shader,
     analytic normals, caustic reflections, sun glints, and ballistic sea spray.
     ========================================================================= */
  buildWater() {
    this.waterGroup.position.copy(this.basePositions.water);
    this.waterGroup.rotation.x = -0.15;
    this.waterGroup.rotation.z = 0.08;

    const waveW = 13.0;
    const waveH = 8.5;
    const waterGeo = new THREE.PlaneGeometry(waveW, waveH, 64, 48);

    this.waterUniforms = {
      uTexture: { value: null },
      uTime: { value: 0 }
    };

    // Load authentic transparent water cutout asset
    this.textureLoader.load('assets/images/panchtatva_layers/layer_water.png', (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      this.waterUniforms.uTexture.value = tex;
    });

    const waterMat = new THREE.ShaderMaterial({
      uniforms: this.waterUniforms,
      vertexShader: `
        uniform float uTime;
        varying vec2 vUv;
        varying vec3 vViewPos;
        varying vec3 vWaveNormal;
        varying float vWaveCrest;

        void main() {
          vUv = uv;
          vec3 pos = position;

          // Multi-harmonic rolling ocean waves anchored smoothly at bottom-left
          float envelope = smoothstep(0.08, 0.88, uv.x) * smoothstep(0.05, 0.78, uv.y);
          float px = uv.x * 8.0;
          float py = uv.y * 6.5;

          float w1 = sin(px - uTime * 2.1) * 0.34;
          float w2 = cos(py * 1.15 - uTime * 1.6) * 0.22;
          float w3 = sin((px + py) * 1.4 - uTime * 2.7) * 0.14;
          float wave = (w1 + w2 + w3) * envelope;

          pos.z += wave;
          pos.y += cos(px - uTime * 2.1) * 0.16 * envelope;

          // Analytic surface slopes for physically accurate specular highlights
          float dHx = (cos(px - uTime * 2.1) * 0.34 * 8.0 + cos((px + py) * 1.4 - uTime * 2.7) * 0.14 * 11.2) * envelope * 0.12;
          float dHy = (-sin(py * 1.15 - uTime * 1.6) * 0.22 * 7.47 + cos((px + py) * 1.4 - uTime * 2.7) * 0.14 * 9.1) * envelope * 0.12;
          vWaveNormal = normalize(normalMatrix * normalize(vec3(-dHx, -dHy, 1.0)));
          vWaveCrest = clamp((w1 + w2 + w3) * 0.8 + 0.35, 0.0, 1.0) * envelope;

          vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
          vViewPos = -mvPos.xyz;
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform sampler2D uTexture;
        uniform float uTime;
        varying vec2 vUv;
        varying vec3 vViewPos;
        varying vec3 vWaveNormal;
        varying float vWaveCrest;

        void main() {
          // Subtle underwater caustic ripple flow
          vec2 flowUv = vUv;
          float cx = sin(vUv.x * 11.0 - uTime * 1.9 + vUv.y * 5.0) * 0.011;
          float cy = cos(vUv.y * 12.0 - uTime * 1.5 + vUv.x * 4.0) * 0.011;
          flowUv += vec2(cx, cy);

          vec4 texColor = texture2D(uTexture, flowUv);

          // Physically computed Fresnel + Specular sunlight glints from true wave curvature
          vec3 viewDir = normalize(vViewPos);
          vec3 N = normalize(vWaveNormal);
          vec3 sunDir = normalize(vec3(0.55, 0.72, 0.45));
          vec3 halfVec = normalize(sunDir + viewDir);

          float fresnel = pow(1.0 - clamp(dot(N, viewDir), 0.0, 1.0), 3.2);
          float spec = pow(max(dot(N, halfVec), 0.0), 56.0) * 0.95;

          // Subtle foam/mist boost on rising crests
          vec3 crestFoam = vec3(0.75, 0.95, 1.0) * smoothstep(0.62, 0.95, vWaveCrest) * 0.25;
          vec3 fresnelSky = vec3(0.18, 0.65, 0.92) * fresnel * 0.32;

          // Soft alpha edge blending to eliminate square borders
          float edgeAlpha = smoothstep(0.0, 0.09, vUv.x) * smoothstep(1.0, 0.91, vUv.x) *
                            smoothstep(0.0, 0.09, vUv.y) * smoothstep(1.0, 0.91, vUv.y);

          vec3 finalColor = texColor.rgb + fresnelSky + crestFoam + vec3(0.85, 0.96, 1.0) * spec;
          gl_FragColor = vec4(finalColor, texColor.a * edgeAlpha * 0.96);
        }
      `,
      transparent: true,
      blending: THREE.NormalBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });

    this.waterMesh = new THREE.Mesh(waterGeo, waterMat);
    this.waterGroup.add(this.waterMesh);

    // Realistic subtle sea spray & fine water mist droplets (confined smoothly to wave crest)
    const dropCount = 75;
    const dropGeo = new THREE.BufferGeometry();
    const dropPos = new Float32Array(dropCount * 3);
    this.waterDropletData = [];

    for (let i = 0; i < dropCount; i++) {
      const originX = (Math.random() - 0.5) * waveW * 0.45;
      const originY = -0.3 + Math.random() * 1.4;
      const originZ = 0.15 + Math.random() * 0.7;

      dropPos[i * 3] = originX;
      dropPos[i * 3 + 1] = originY;
      dropPos[i * 3 + 2] = originZ;

      this.waterDropletData.push({
        originX,
        originY,
        originZ,
        vx: 0.25 + Math.random() * 0.45,
        vy: 0.55 + Math.random() * 0.65,
        vz: (Math.random() - 0.5) * 0.25,
        age: Math.random() * 1.1,
        maxAge: 0.75 + Math.random() * 0.45
      });
    }

    dropGeo.setAttribute('position', new THREE.BufferAttribute(dropPos, 3));
    const dropMat = new THREE.PointsMaterial({
      color: 0xbfefff,
      size: 0.08,
      map: this.circleTexture,
      transparent: true,
      opacity: 0.34,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this.waterDroplets = new THREE.Points(dropGeo, dropMat);
    this.waterGroup.add(this.waterDroplets);
  }

  /* =========================================================================
     5. LOWER-RIGHT: REALISTIC ANIMATED AIR (VAYU)
     Silky atmospheric wind currents with procedural undulating flow shader
     and drifting streamline particles.
     ========================================================================= */
  buildAir() {
    this.airGroup.position.copy(this.basePositions.air);

    const airGeo = new THREE.PlaneGeometry(13.0, 8.5, 32, 24);
    this.airUniforms = {
      uTexture: { value: null },
      uTime: { value: 0 }
    };

    // Load authentic transparent air cutout asset
    this.textureLoader.load('assets/images/panchtatva_layers/layer_air.png', (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      this.airUniforms.uTexture.value = tex;
    });

    const airMat = new THREE.ShaderMaterial({
      uniforms: this.airUniforms,
      vertexShader: `
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec3 pos = position;
          pos.y += sin(uv.x * 4.5 - uTime * 1.6 + uv.y * 2.2) * 0.35;
          pos.z += cos(uv.x * 3.5 - uTime * 1.2) * 0.25;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D uTexture;
        uniform float uTime;
        varying vec2 vUv;

        void main() {
          vec2 flowUv = vUv;
          float flow = sin(vUv.x * 6.5 - uTime * 1.6) * 0.02;
          flowUv.y += flow;

          vec4 texColor = texture2D(uTexture, flowUv);
          float breathe = 0.85 + sin(uTime * 1.6 + vUv.x * 3.5) * 0.15;

          // Soft edge blending
          float edgeAlpha = smoothstep(0.0, 0.08, vUv.x) * smoothstep(1.0, 0.92, vUv.x) *
                            smoothstep(0.0, 0.08, vUv.y) * smoothstep(1.0, 0.92, vUv.y);

          gl_FragColor = vec4(texColor.rgb, texColor.a * breathe * edgeAlpha * 0.92);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });

    this.airMesh = new THREE.Mesh(airGeo, airMat);
    this.airGroup.add(this.airMesh);

    // Streamline atmospheric drifting particles
    const airCount = 95;
    const aGeo = new THREE.BufferGeometry();
    const aPos = new Float32Array(airCount * 3);
    this.airStreamData = [];

    for (let i = 0; i < airCount; i++) {
      aPos[i * 3] = (Math.random() - 0.5) * 12.0;
      aPos[i * 3 + 1] = (Math.random() - 0.5) * 7.5;
      aPos[i * 3 + 2] = (Math.random() - 0.5) * 2.2;

      this.airStreamData.push({
        baseX: aPos[i * 3],
        speed: 0.035 + Math.random() * 0.045
      });
    }

    aGeo.setAttribute('position', new THREE.BufferAttribute(aPos, 3));
    const aMat = new THREE.PointsMaterial({
      color: 0xe0f7fa,
      size: 0.22,
      map: this.circleTexture,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this.airParticles = new THREE.Points(aGeo, aMat);
    this.airGroup.add(this.airParticles);
  }

  /* =========================================================================
     6. FOREGROUND: CRAGGY COSMIC ASTEROIDS / METEOROIDS (BOTTOM)
     Craggy floating 3D rocks matching the bottom foreground of the artwork.
     ========================================================================= */
  buildForegroundDebris() {
    this.debrisGroup.position.set(0, -7.2, 5.0);

    const asteroidCount = 16;
    this.asteroids = [];

    for (let i = 0; i < asteroidCount; i++) {
      // Irregular craggy low-poly rock
      const radius = 0.25 + Math.random() * 0.45;
      const rockGeo = new THREE.DodecahedronGeometry(radius, 1);

      // Randomize vertices for jagged meteoroid cragginess
      const pArr = rockGeo.attributes.position.array;
      for (let j = 0; j < pArr.length; j += 3) {
        pArr[j] += (Math.random() - 0.5) * radius * 0.35;
        pArr[j + 1] += (Math.random() - 0.5) * radius * 0.35;
        pArr[j + 2] += (Math.random() - 0.5) * radius * 0.35;
      }
      rockGeo.computeVertexNormals();

      const rockMat = new THREE.MeshStandardMaterial({
        color: 0x1f242e,
        roughness: 0.88,
        metalness: 0.15
      });

      const rockMesh = new THREE.Mesh(rockGeo, rockMat);
      const spanX = 28.0;
      rockMesh.position.set(
        (i / asteroidCount - 0.5) * spanX + (Math.random() - 0.5) * 2.0,
        (Math.random() - 0.5) * 1.8,
        (Math.random() - 0.5) * 2.5
      );

      this.debrisGroup.add(rockMesh);
      this.asteroids.push({
        mesh: rockMesh,
        rotX: (Math.random() - 0.5) * 0.008,
        rotY: (Math.random() - 0.5) * 0.010,
        rotZ: (Math.random() - 0.5) * 0.006,
        floatSpeed: 0.5 + Math.random() * 0.8,
        baseY: rockMesh.position.y
      });
    }
  }

  /* =========================================================================
     CONTINUOUS REAL-TIME 60 FPS ANIMATION LOOP
     - Each element floats and animates independently on continuous time-based loops.
     - ABSOLUTELY ZERO mouse tracking, cursor parallax, or scroll interaction.
     ========================================================================= */
  animate() {
    requestAnimationFrame(this.animate);

    if (document.hidden) return;

    const delta = Math.min(this.clock.getDelta(), 0.05);
    const time = this.clock.getElapsedTime();

    // -----------------------------------------------------------------------
    // 1. CENTRE: Real Earth Continuous Axial Rotation & Gentle Floating
    // -----------------------------------------------------------------------
    if (this.earthMesh) {
      this.earthMesh.rotation.y += 0.0019;
    }
    if (this.cloudMesh) {
      this.cloudMesh.rotation.y += 0.0026; // Clouds drift at independent speed
    }
    // Gentle floating breathing for Earth
    this.earthGroup.position.y = this.basePositions.earth.y + Math.sin(time * 0.60) * 0.14;
    this.earthGroup.position.x = this.basePositions.earth.x + Math.cos(time * 0.40) * 0.08;

    // -----------------------------------------------------------------------
    // 2. UPPER-LEFT: Fire Living Flickering, Rising Embers & Floating
    // -----------------------------------------------------------------------
    if (this.fireUniforms) {
      this.fireUniforms.uTime.value = time;
    }
    this.fireGroup.position.y = this.basePositions.fire.y + Math.sin(time * 0.85) * 0.30;
    this.fireGroup.position.x = this.basePositions.fire.x + Math.cos(time * 0.70) * 0.16;

    if (this.fireSparks && this.fireSparksData) {
      const p = this.fireSparks.geometry.attributes.position.array;
      for (let i = 0; i < this.fireSparksData.length; i++) {
        const u = this.fireSparksData[i];
        const idx = i * 3;
        p[idx + 1] += u.vy;
        p[idx] += Math.sin(time * u.sway + i) * 0.015;
        u.age += 1;
        if (p[idx + 1] > 4.5 || u.age > u.maxAge) {
          p[idx] = (Math.random() - 0.5) * 3.5;
          p[idx + 1] = -3.8 + Math.random() * 1.0;
          p[idx + 2] = (Math.random() - 0.5) * 2.0;
          u.age = 0;
        }
      }
      this.fireSparks.geometry.attributes.position.needsUpdate = true;
    }

    // -----------------------------------------------------------------------
    // 3. UPPER-RIGHT: Solar System Continuous Keplerian Orbiting & Galaxy Drift
    // -----------------------------------------------------------------------
    if (this.sunUniforms) {
      this.sunUniforms.uTime.value = time;
    }
    if (this.sunMesh) {
      this.sunMesh.rotation.y = time * 0.04;
    }
    if (this.galaxyMesh) {
      this.galaxyMesh.rotation.z += 0.0003;
    }
    this.spaceGroup.position.y = this.basePositions.space.y + Math.sin(time * 0.65) * 0.25;
    this.spaceGroup.position.x = this.basePositions.space.x + Math.cos(time * 0.50) * 0.18;

    if (this.celestialPlanets && this.celestialPlanets.length > 0) {
      this.celestialPlanets.forEach((p) => {
        p.angle += p.speed * delta * 0.45;
        p.mesh.position.x = Math.cos(p.angle) * p.orbitRx;
        p.mesh.position.y = Math.sin(p.angle) * p.orbitRz;
        p.mesh.rotation.y += p.rotSpeed;
      });
    }

    // -----------------------------------------------------------------------
    // 4. LOWER-LEFT: Water Waves Rolling & Ballistic Sea Spray Mist
    // -----------------------------------------------------------------------
    if (this.waterUniforms) {
      this.waterUniforms.uTime.value = time;
    }
    this.waterGroup.position.y = this.basePositions.water.y + Math.sin(time * 0.7) * 0.06;

    if (this.waterDroplets && this.waterDropletData) {
      const dPos = this.waterDroplets.geometry.attributes.position.array;
      const g = 3.2;
      for (let i = 0; i < this.waterDropletData.length; i++) {
        const d = this.waterDropletData[i];
        d.age += delta;
        if (d.age > d.maxAge) {
          d.age = 0;
        }
        const t = d.age;
        const idx = i * 3;
        dPos[idx] = d.originX + d.vx * t;
        dPos[idx + 1] = d.originY + d.vy * t - 0.5 * g * t * t;
        dPos[idx + 2] = d.originZ + d.vz * t;
      }
      this.waterDroplets.geometry.attributes.position.needsUpdate = true;
    }

    // -----------------------------------------------------------------------
    // 5. LOWER-RIGHT: Air Flow, Gentle Drifting & Streamline Particles
    // -----------------------------------------------------------------------
    if (this.airUniforms) {
      this.airUniforms.uTime.value = time;
    }
    this.airGroup.position.y = this.basePositions.air.y + Math.sin(time * 0.80) * 0.28;
    this.airGroup.position.x = this.basePositions.air.x + Math.cos(time * 0.60) * 0.22;
    this.airGroup.rotation.z = Math.sin(time * 0.25) * 0.03;

    if (this.airParticles && this.airStreamData) {
      const aPos = this.airParticles.geometry.attributes.position.array;
      for (let i = 0; i < this.airStreamData.length; i++) {
        const s = this.airStreamData[i];
        const idx = i * 3;
        aPos[idx] += s.speed;
        if (aPos[idx] > 6.0) aPos[idx] = -6.0;
        aPos[idx + 1] += Math.sin(time * 1.5 + i) * 0.01;
      }
      this.airParticles.geometry.attributes.position.needsUpdate = true;
    }

    // -----------------------------------------------------------------------
    // 6. FOREGROUND: Craggy Asteroids Tumbling & Floating
    // -----------------------------------------------------------------------
    if (this.asteroids && this.asteroids.length > 0) {
      this.asteroids.forEach((ast) => {
        ast.mesh.rotation.x += ast.rotX;
        ast.mesh.rotation.y += ast.rotY;
        ast.mesh.rotation.z += ast.rotZ;
        ast.mesh.position.y = ast.baseY + Math.sin(time * ast.floatSpeed) * 0.12;
      });
    }

    // Subtle twinkling rotation of deep space stars
    if (this.starPoints) {
      this.starPoints.rotation.y = time * 0.0025;
    }

    // Render frame (Camera remains stationary at 0, 0, 24)
    this.renderer.render(this.scene, this.camera);
  }

  /**
   * Adapts 3D Panchtatva element anchors & camera distance so mobile portrait
   * shows the complete 5-element cosmic framing just like laptop/desktop.
   */
  updateResponsiveLayout() {
    const aspect = window.innerWidth / Math.max(window.innerHeight, 1);

    if (aspect < 0.95) {
      // Portrait / Mobile framing: pull elements into vertical corners & gently back camera
      this.camera.position.z = 27.5;
      this.basePositions.earth.set(0, -0.2, 1.8);
      this.basePositions.fire.set(-4.9, 8.2, 0.5);
      this.basePositions.space.set(4.8, 8.0, -0.5);
      this.basePositions.water.set(-4.6, -7.8, 1.5);
      this.basePositions.air.set(4.8, -7.6, 1.2);

      this.earthGroup.scale.setScalar(0.72);
      this.fireGroup.scale.setScalar(0.62);
      this.spaceGroup.scale.setScalar(0.56);
      this.waterGroup.scale.setScalar(0.62);
      this.airGroup.scale.setScalar(0.62);
      this.debrisGroup.scale.setScalar(0.62);
      this.debrisGroup.position.set(0, -10.8, 5.0);
    } else {
      // Desktop / Laptop widescreen framing
      this.camera.position.z = 24;
      this.basePositions.earth.set(0, -0.2, 1.8);
      this.basePositions.fire.set(-11.5, 5.5, 0.5);
      this.basePositions.space.set(11.0, 5.5, -0.5);
      this.basePositions.water.set(-10.2, -5.2, 1.5);
      this.basePositions.air.set(10.5, -5.0, 1.2);

      this.earthGroup.scale.setScalar(1);
      this.fireGroup.scale.setScalar(1);
      this.spaceGroup.scale.setScalar(1);
      this.waterGroup.scale.setScalar(1);
      this.airGroup.scale.setScalar(1);
      this.debrisGroup.scale.setScalar(1);
      this.debrisGroup.position.set(0, -7.2, 5.0);
    }

    this.fireGroup.position.copy(this.basePositions.fire);
    this.spaceGroup.position.copy(this.basePositions.space);
    this.waterGroup.position.copy(this.basePositions.water);
    this.airGroup.position.copy(this.basePositions.air);
    this.earthGroup.position.copy(this.basePositions.earth);
  }

  onResize() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    this.updateResponsiveLayout();
  }
}

// Mount upon DOM readiness
window.addEventListener('DOMContentLoaded', () => {
  window.panchtatvaEngine = new Panchtatva3DEngine();
});

export default Panchtatva3DEngine;
