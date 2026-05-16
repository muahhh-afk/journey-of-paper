import './style.css';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// Historical figure data for the character panel
const figureData = [
  {
    name: "蔡伦  Cai Lun",
    title: "HAN DYNASTY COURT OFFICIAL",
    dates: "c. 50 – 121 CE",
    portraitUrl: "./portraits/CaiLun.png",
    story: `Born in Guiyang (modern Hunan), Cai Lun rose through palace service to oversee the imperial workshops under Emperor He. In 105 CE he presented the emperor with a refined process—mixing mulberry bark, hemp, rags, and fishing nets—creating paper far cheaper than silk or bamboo. Emperor He was so pleased he granted Cai Lun noble rank; the material was called "Marquis Cai's Paper" (蔡侯紙). Yet palace intrigue proved fatal. Implicated in a plot surrounding Empress Deng, he was ordered to stand trial in 121 CE. Unwilling to face humiliation, Cai Lun bathed, dressed in his finest robes, and drank poison. His invention, however, survived two thousand years.`
  },
  {
    name: "杜环  Du Huan",
    title: "TANG SOLDIER · WITNESS OF THE SILK ROAD",
    dates: "Captured 751 CE · Returned 762 CE",
    portraitUrl: "./portraits/DuHuan.png",
    story: `Du Huan (杜环) was a Tang Dynasty soldier captured by Abbasid forces at the Battle of Talas in 751 CE. Unlike most prisoners who vanished into history, Du Huan spent twelve years traversing the Islamic world—reaching as far as the Byzantine frontier and possibly East Africa. Upon finally returning to China by sea in 762 CE, he wrote the Jingxingji (经行记, "Record of Travels"), a remarkable eyewitness account of the lands, peoples, customs, and technologies he encountered. He recorded seeing Chinese papermakers, weavers, and goldsmiths working in Kufa and Samarkand—coerced craftsmen who unwittingly became vectors of civilisational transmission. Du Huan is one of the very few named survivors of Talas whose story endured.`
  },
  {
    name: "ابن النديم  Ibn al-Nadim",
    title: "BIBLIOGRAPHER OF BAGHDAD",
    dates: "c. 932 – 990 CE",
    portraitUrl: "./portraits/IbnAlNadim.png",
    objectPosition: "center 60%",
    story: `The son of a Baghdad bookseller, Muhammad ibn Ishaq al-Nadim grew up in a city where paper had become as common as bread. In 988 CE he completed the Fihrist (الفهرست — "The Index"), a catalogue of every Arabic book he could find or learn of: Quranic sciences, philosophy, mathematics, magic, alchemy, and more. The Fihrist survives today as a priceless window into the intellectual life of the Islamic Golden Age. Without cheap paper, the House of Wisdom's vast translation movement—preserving Greek, Persian, and Sanskrit texts—would have been economically impossible. Ibn al-Nadim's catalogue is itself the proof of paper's civilisational power.`
  },
  {
    name: "Johannes Gutenberg",
    title: "GOLDSMITH & PRINTER, MAINZ",
    dates: "c. 1400 – 1468 CE",
    portraitUrl: "./portraits/Gutenberg.png",
    story: `A goldsmith's training gave Johannes Gutenberg the metallurgical skill to create durable, reusable type cast from a precise alloy of lead, tin, and antimony. Working in secrecy in Strasbourg around 1440, he combined oil-based ink with a modified screw press to build the first practical movable-type printing system in Europe. By 1455 his Mainz workshop had produced ~180 copies of the 42-line Bible—the first mass-produced book in the West. A single press could print 3,600 pages per day versus a scribe's one or two. Though he lost his equipment to financier Johann Fust in a lawsuit, Gutenberg's press made paper's latent potential fully realisable. The Reformation, the Scientific Revolution, and the newspaper all follow directly from that workshop.`
  },
  {
    name: "Tim Berners-Lee",
    title: "COMPUTER SCIENTIST, CERN",
    dates: "b. 1955, London",
    portraitUrl: "./portraits/TimBL.png",
    objectPosition: "82% top",
    story: `An Oxford physics graduate working at CERN in Geneva, Tim Berners-Lee submitted a proposal in March 1989 titled "Information Management: A Proposal." His manager wrote "Vague but exciting" on the cover and handed it back. Undeterred, Berners-Lee built three interlocking technologies—HTML, HTTP, and URLs—and on 20 December 1990 launched the world's first website from a NeXT workstation. His most consequential decision was refusing to patent the technology. "Had it been proprietary, it would probably not have taken off." Like Cai Lun 1,900 years before him, Berners-Lee understood that knowledge infrastructure must be open to reshape civilisation. He was knighted in 2004.`
  }
];

const stagesData = [
  {
    id: 1, region: 'CHINA', subtitle: 'Invention',
    icon: `<svg viewBox="0 0 24 28" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
      <line x1="12" y1="1" x2="12" y2="3.5"/>
      <path d="M8 5.5 Q12 3.8 16 5.5 L15 7.5 H9 Z"/>
      <rect x="9.5" y="7.5" width="5" height="2"/>
      <path d="M5.5 10.5 Q12 8.5 18.5 10.5 L17 12.5 H7 Z"/>
      <rect x="8" y="12.5" width="8" height="2.5"/>
      <path d="M3 16.5 Q12 14 21 16.5 L19.5 18.5 H4.5 Z"/>
      <rect x="7" y="18.5" width="10" height="7"/>
      <path d="M10 25.5 L10 22 Q12 20.5 14 22 L14 25.5"/>
    </svg>`,
    name: "China: Invention", lat: 34.34, lon: 108.93, color: 0xD4AF37,
    period: "1st Century CE",
    desc: "During the Eastern Han Dynasty, court official Cai Lun perfected papermaking. By refining techniques with mulberry bark and hemp, he created a durable medium that revolutionized official record-keeping.",
    evidence: "The 'Book of Later Han' explicitly records Cai Lun submitting his refined papermaking process to the emperor in 105 CE.",
    tech: "Transition from heavy bamboo slips and expensive silk to a composite of bark, hemp, and fishing nets.",
    meaning: "Cheap paper allowed the Han Empire to dramatically expand its bureaucratic administration and census capabilities."
  },
  {
    id: 2, region: 'SAMARKAND', subtitle: 'Silk Road', icon: '🏛',
    name: "Central Asia: Transmission", lat: 39.65, lon: 66.97, color: 0xE8A76B,
    period: "4th – 7th Century CE",
    desc: "Papermaking traveled west along the Silk Road. The capture of Chinese artisans at the Battle of Talas (751 CE) catalyzed the establishment of paper mills in Samarkand, transforming merchant communication.",
    evidence: "Historical accounts following the Battle of Talas (751 CE) detail the capture of Chinese papermakers taken to Samarkand.",
    tech: "Artisans adapted the technique to use linen, cotton rags, and local irrigation systems for water-powered milling.",
    meaning: "The monopoly on knowledge materials shifted from Chinese courts to Central Asian merchant networks."
  },
  {
    id: 3, region: 'BAGHDAD', subtitle: 'Islamic Golden Age', icon: '🕌',
    name: "Islamic World: Flourishing", lat: 33.31, lon: 44.36, color: 0xD4AF37,
    period: "8th – 12th Century CE",
    desc: "In Baghdad, paper replaced parchment, fueling an administrative and scholarly boom. The 'House of Wisdom' utilized this accessible medium to translate and expand upon classical global knowledge.",
    evidence: "The 'Fihrist' (Index) of Ibn al-Nadim catalogs thousands of paper manuscripts in 10th-century Baghdad.",
    tech: "Standardization of paper sizes and the perfection of the 'codex' (bound book) format.",
    meaning: "By making books affordable, the 'House of Wisdom' could institutionalize a cross-civilizational intellectual golden age."
  },
  {
    id: 4, region: 'EUROPE', subtitle: 'Renaissance', icon: '⛪',
    name: "Europe: Institutionalization", lat: 48.85, lon: 2.35, color: 0x00D9FF,
    period: "13th – 15th Century CE",
    desc: "Arriving via Islamic Spain, paper mills spread across Europe. Combined with Gutenberg's printing press (~1440), paper transformed from a rare commodity to a mass medium, shifting institutional power.",
    evidence: "Early decrees from European figures show initial resistance to 'Islamic' paper, before economic realities forced mass adoption.",
    tech: "The critical intersection of water-powered paper mills with Johannes Gutenberg's movable type printing press.",
    meaning: "The democratization of texts broke the Catholic Church's monopoly on scripture and shifted intellectual authority to emerging secular universities."
  },
  {
    id: 5, region: 'MODERN WORLD', subtitle: 'Global Impact', icon: '🌐',
    name: "Today: Digital Civilization", lat: 40.71, lon: -74.00, color: 0x00FFFF,
    period: "20th Century CE – Present",
    desc: "We stand in a new era. Just as paper broke monastic monopolies on knowledge, digital networks and AI have democratized data—yet they present new challenges in information control and institutional oversight.",
    evidence: "Global data creation is estimated to exceed 180 Zettabytes by 2025, processed through transnational submarine cables.",
    tech: "Information is no longer bound to physical atoms (paper/ink) but exists as easily replicable digital bits.",
    meaning: "Control over Data Centers and AI algorithms defines modern geopolitical power. The crisis of our era is algorithmic gatekeeping."
  }
];

function latLongToVector3(lat, lon, radius) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -(radius * Math.sin(phi) * Math.cos(theta)),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

class GlobeScene {
  constructor(container) {
    this.container = container;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 1, 10000);
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

    this.currentStageIndex = 0;
    this.isUserDragging = false;
    this.nodeLabelEls = [];

    this.init();
  }

  init() {
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    // Opaque dark background — do NOT use alpha:0 which can show white on some systems
    this.renderer.setClearColor(0x060912, 1);
    this.container.appendChild(this.renderer.domElement);

    this.camera.position.set(0, 200, 1400);
    this.camera.setViewOffset(
      window.innerWidth, window.innerHeight,
      window.innerWidth * 0.20, 0,
      window.innerWidth, window.innerHeight
    );

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.05;
    this.controls.enablePan = false;
    this.controls.minDistance = 600;
    this.controls.maxDistance = 2500;
    this.controls.addEventListener('start', () => this.isUserDragging = true);
    this.controls.addEventListener('end', () => this.isUserDragging = false);

    this.globeGroup = new THREE.Group();
    this.scene.add(this.globeGroup);

    this.addBackground();
    this.createGlobe();
    this.createNodes();
    this.createRoutes();
    this.addLights();

    this.initUI();
    this.animate();

    window.addEventListener('resize', () => this.onWindowResize());
  }

  addBackground() {
    const starGeometry = new THREE.BufferGeometry();
    const starCount = 2000;
    const positions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 8000;
      positions[i + 1] = (Math.random() - 0.5) * 8000;
      positions[i + 2] = (Math.random() - 0.5) * 8000;
    }
    starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const starMaterial = new THREE.PointsMaterial({ color: 0xFFFFFF, size: 2.5, transparent: true, opacity: 0.7 });
    this.stars = new THREE.Points(starGeometry, starMaterial);
    this.scene.add(this.stars);

    const pCount = 300;
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(pCount * 3);
    const pVel = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount * 3; i += 3) {
      pPos[i] = (Math.random() - 0.5) * 4000;
      pPos[i + 1] = (Math.random() - 0.5) * 4000;
      pPos[i + 2] = (Math.random() - 0.5) * 4000;
      pVel[i] = (Math.random() - 0.5) * 0.5;
      pVel[i + 1] = (Math.random() - 0.5) * 0.5;
      pVel[i + 2] = (Math.random() - 0.5) * 0.5;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    pGeo.setAttribute('velocity', new THREE.BufferAttribute(pVel, 3));
    const pMat = new THREE.PointsMaterial({ color: 0xD4AF37, size: 5, transparent: true, opacity: 0.5 });
    this.floatingParticles = new THREE.Points(pGeo, pMat);
    this.floatingParticles.userData.update = () => {
      const pos = this.floatingParticles.geometry.attributes.position.array;
      const vel = this.floatingParticles.geometry.attributes.velocity.array;
      for (let i = 0; i < pCount * 3; i += 3) {
        pos[i] += vel[i]; pos[i + 1] += vel[i + 1]; pos[i + 2] += vel[i + 2];
        if (Math.abs(pos[i]) > 2000) vel[i] *= -1;
      }
      this.floatingParticles.geometry.attributes.position.needsUpdate = true;
    };
    this.scene.add(this.floatingParticles);
  }

  createGlobe() {
    const geometry = new THREE.SphereGeometry(500, 64, 64);
    const textureLoader = new THREE.TextureLoader();

    // Day texture + night emissive for city-lights on the shadow side
    const material = new THREE.MeshStandardMaterial({
      map: textureLoader.load('https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg'),
      emissiveMap: textureLoader.load('https://unpkg.com/three-globe/example/img/earth-night.jpg'),
      emissive: new THREE.Color(0xFFFFDD), // near-white: keeps city lights neutral, no orange tint
      emissiveIntensity: 0.85,
      bumpMap: textureLoader.load('https://unpkg.com/three-globe/example/img/earth-topology.png'),
      bumpScale: 8.0,
      metalness: 0.0,
      roughness: 0.92
    });

    this.globe = new THREE.Mesh(geometry, material);
    this.globeGroup.add(this.globe);

    this.addGlobeHalo();
  }

  addGlobeHalo() {
    const haloGeometry = new THREE.SphereGeometry(515, 64, 64);
    const canvas = document.createElement('canvas');
    canvas.width = 512; canvas.height = 512;
    const ctx = canvas.getContext('2d');
    const gradient = ctx.createRadialGradient(256, 256, 0, 256, 256, 256);
    gradient.addColorStop(0, 'rgba(0, 120, 255, 0.3)');
    gradient.addColorStop(0.6, 'rgba(0, 80, 200, 0.08)');
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 512, 512);
    const haloTexture = new THREE.CanvasTexture(canvas);
    const haloMaterial = new THREE.MeshBasicMaterial({
      map: haloTexture, transparent: true,
      blending: THREE.AdditiveBlending, side: THREE.BackSide
    });
    const halo = new THREE.Mesh(haloGeometry, haloMaterial);
    halo.scale.set(1.12, 1.12, 1.12);
    this.globeGroup.add(halo);
    this.globeGroup.userData.halo = halo;
  }

  createNodes() {
    this.nodes = [];
    stagesData.forEach((data) => {
      const pos = latLongToVector3(data.lat, data.lon, 502);
      const node = this.createEnhancedNode(pos, data.color, data.name);
      this.globeGroup.add(node);
      this.nodes.push(node);
    });
  }

  createEnhancedNode(position, color, label) {
    const nodeGroup = new THREE.Group();
    nodeGroup.position.copy(position);
    nodeGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), position.clone().normalize());

    const core = new THREE.Mesh(
      new THREE.SphereGeometry(7, 32, 32),
      new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 1.2, metalness: 0.3, roughness: 0.4 })
    );
    nodeGroup.add(core);
    nodeGroup.userData.core = core;

    const pulseRing = new THREE.Mesh(
      new THREE.TorusGeometry(14, 1.8, 16, 100),
      new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.8, transparent: true, opacity: 0.8 })
    );
    nodeGroup.add(pulseRing);
    nodeGroup.userData.pulseRing = pulseRing;

    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(22, 1, 16, 100),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending })
    );
    nodeGroup.add(outerRing);
    nodeGroup.userData.outerRing = outerRing;

    const glow = new THREE.Mesh(
      new THREE.SphereGeometry(20, 32, 32),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending })
    );
    nodeGroup.add(glow);
    nodeGroup.userData.glow = glow;

    nodeGroup.userData.animate = function (time, isActive) {
      const corePulse = 1 + Math.sin(time * 3) * 0.15;
      this.core.scale.set(corePulse, corePulse, corePulse);

      const ringScale = 1 + Math.sin(time * 2) * 0.25;
      this.pulseRing.scale.set(ringScale, ringScale, 1);
      this.pulseRing.rotation.z += 0.02;
      this.outerRing.rotation.z -= 0.015;

      if (isActive) {
        this.core.material.emissiveIntensity = 2.0;
        this.pulseRing.material.opacity = 1.0;
        this.outerRing.material.opacity = 0.7;
        this.glow.material.opacity = 0.5;
        this.glow.scale.set(1.8, 1.8, 1.8);
        this.core.scale.multiplyScalar(1.5);
      } else {
        this.core.material.emissiveIntensity = 0.7;
        this.pulseRing.material.opacity = 0.25;
        this.outerRing.material.opacity = 0.15;
        this.glow.material.opacity = 0.08;
        this.glow.scale.set(1, 1, 1);
      }
    };
    return nodeGroup;
  }

  createRoutes() {
    this.routeGroup = new THREE.Group();
    this.routes = [];

    const canvas = document.createElement('canvas');
    canvas.width = 256; canvas.height = 64;
    const ctx = canvas.getContext('2d');
    const gradient = ctx.createLinearGradient(0, 0, 256, 0);
    gradient.addColorStop(0, 'rgba(255,255,255,0)');
    gradient.addColorStop(0.5, 'rgba(255,255,255,1)');
    gradient.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 256, 64);
    this.flowTexture = new THREE.CanvasTexture(canvas);
    this.flowTexture.wrapS = THREE.RepeatWrapping;
    this.flowTexture.repeat.set(4, 1);

    for (let i = 0; i < this.nodes.length - 1; i++) {
      const p1 = this.nodes[i].position;
      const p4 = this.nodes[i + 1].position;
      const p2 = p1.clone().lerp(p4, 0.33).normalize().multiplyScalar(550);
      const p3 = p1.clone().lerp(p4, 0.67).normalize().multiplyScalar(550);

      const curve = new THREE.CatmullRomCurve3([p1, p2, p3, p4]);
      const points = curve.getPoints(64);
      const color = stagesData[i + 1].color;

      const line = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(points),
        new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.15 })
      );
      this.routeGroup.add(line);

      const tube = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 64, 2.5, 8),
        new THREE.MeshStandardMaterial({
          color, emissive: color, emissiveIntensity: 1.0,
          transparent: true, opacity: 0.0,
          map: this.flowTexture, blending: THREE.AdditiveBlending, depthWrite: false
        })
      );
      this.routeGroup.add(tube);
      this.routes.push({ line, tube, curve });
    }
    this.globeGroup.add(this.routeGroup);
  }

  addLights() {
    // Sun strongly from the RIGHT side — creates a visible day/night terminator
    const sunLight = new THREE.DirectionalLight(0xFFF8F2, 2.2);
    sunLight.position.set(1800, 100, 100);
    this.scene.add(sunLight);

    // Tiny ambient — night side stays truly dark, not grey
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.06);
    this.scene.add(ambientLight);

    // Faint deep-blue fill from behind-left (simulates earthshine)
    const starlight = new THREE.DirectionalLight(0x112255, 0.18);
    starlight.position.set(-1500, -100, -300);
    this.scene.add(starlight);
  }

  createNodeLabelEls() {
    const container = document.getElementById('globe-node-labels');
    container.innerHTML = '';
    this.nodeLabelEls = [];

    stagesData.forEach((data, i) => {
      const el = document.createElement('div');
      el.className = 'gnl-item';
      el.dataset.index = i;
      // Set per-element color variable so CSS can use it for border/glow
      const colorHex = '#' + data.color.toString(16).padStart(6, '0');
      el.style.setProperty('--node-color', colorHex);

      const issvg = data.icon.trim().startsWith('<svg');
      el.innerHTML = `
        <div class="gnl-badge">
          <span class="gnl-icon${issvg ? ' gnl-icon-svg' : ''}">${data.icon}</span>
        </div>
        <div class="gnl-text">
          <div class="gnl-region">${data.region}</div>
          <div class="gnl-sub">${data.subtitle}</div>
        </div>
      `;
      container.appendChild(el);
      this.nodeLabelEls.push(el);
    });
  }

  updateNodeLabelPositions() {
    const cameraDirFromCenter = this.camera.position.clone().normalize();

    this.nodes.forEach((node, index) => {
      const el = this.nodeLabelEls[index];
      if (!el) return;

      const worldPos = new THREE.Vector3();
      node.userData.core.getWorldPosition(worldPos);

      const nodeDirFromCenter = worldPos.clone().normalize();
      const isFront = nodeDirFromCenter.dot(cameraDirFromCenter) > 0.1;

      const screenPos = worldPos.clone().project(this.camera);
      const x = (screenPos.x * 0.5 + 0.5) * window.innerWidth;
      const y = (screenPos.y * -0.5 + 0.5) * window.innerHeight;

      el.style.left = x + 'px';
      el.style.top = y + 'px';
      el.style.opacity = isFront ? '1' : '0';
      el.style.pointerEvents = isFront ? 'auto' : 'none';

      const isActive = index === this.currentStageIndex;
      el.classList.toggle('active', isActive);

      // Directly inject color — bypasses CSS variable inheritance issues
      const colorHex = '#' + stagesData[index].color.toString(16).padStart(6, '0');
      const badge = el.querySelector('.gnl-badge');
      const regionEl = el.querySelector('.gnl-region');
      if (badge) {
        if (isActive) {
          badge.style.borderColor = colorHex;
          badge.style.boxShadow = `0 0 22px ${colorHex}, 0 0 48px ${colorHex}`;
        } else {
          badge.style.borderColor = '';
          badge.style.boxShadow = '';
        }
      }
      if (regionEl) {
        regionEl.style.color = isActive ? colorHex : '';
      }
    });
  }

  initUI() {
    this.domElements = {
      stageNum: document.getElementById('current-stage'),
      title: document.getElementById('stage-title'),
      period: document.getElementById('stage-period'),
      desc: document.getElementById('stage-desc'),
      panel: document.getElementById('event-panel'),
      dots: document.querySelectorAll('.dot'),
    };

    document.getElementById('prev-btn').addEventListener('click', () => this.changeStage(-1));
    document.getElementById('next-btn').addEventListener('click', () => this.changeStage(1));
    this.domElements.dots.forEach((dot, idx) => {
      dot.addEventListener('click', () => this.changeStage(idx, true));
    });

    document.getElementById('open-explore-btn').addEventListener('click', () => {
      document.getElementById('explore-modal').classList.remove('hidden');
    });

    // Splash → main
    document.getElementById('splash-btn')?.addEventListener('click', () => {
      document.getElementById('splash-screen').classList.add('fade-out');
    });

    // Return to splash
    document.getElementById('return-btn')?.addEventListener('click', () => {
      document.getElementById('splash-screen').classList.remove('fade-out');
      // close any open modal
      document.getElementById('explore-modal').classList.add('hidden');
    });

    // Figure panel open
    document.getElementById('figure-trigger-btn')?.addEventListener('click', () => {
      this.openFigurePanel(this.currentStageIndex);
    });

    // Figure panel close
    document.getElementById('figure-back-btn')?.addEventListener('click', () => {
      document.getElementById('modal-content').classList.remove('figure-open');
    });

    // Close modal resets figure panel too
    document.getElementById('close-modal-btn')?.addEventListener('click', () => {
      document.getElementById('explore-modal').classList.add('hidden');
      document.getElementById('modal-content').classList.remove('figure-open');
    });

    this.createNodeLabelEls();
    this.updateUI();
  }

  changeStage(direction, isAbsolute = false) {
    if (isAbsolute) this.currentStageIndex = direction;
    else this.currentStageIndex = (this.currentStageIndex + direction + stagesData.length) % stagesData.length;
    this.updateUI();
  }

  updateUI() {
    const stage = stagesData[this.currentStageIndex];

    this.domElements.panel.classList.remove('enter');
    this.domElements.panel.classList.add('exit');

    setTimeout(() => {
      this.domElements.title.textContent = stage.name;
      this.domElements.period.textContent = stage.period;
      this.domElements.desc.textContent = stage.desc;
      this.domElements.stageNum.textContent = `0${stage.id}`;

      document.getElementById('modal-title').textContent = stage.name;
      document.getElementById('modal-period').textContent = stage.period;
      document.getElementById('modal-evidence').textContent = stage.evidence;
      document.getElementById('modal-tech').textContent = stage.tech;
      document.getElementById('modal-meaning').textContent = stage.meaning;

      // Figure trigger label
      const fig = figureData[this.currentStageIndex];
      if (fig) {
        document.getElementById('modal-figure-name').textContent = fig.name.split('  ').pop().trim();
      }
      // Reset figure panel on stage change
      document.getElementById('modal-content')?.classList.remove('figure-open');

      const isCyan = stage.id === 4 || stage.id === 5;
      document.getElementById('ui-layer').classList.toggle('theme-cyan', isCyan);
      document.getElementById('explore-modal').classList.toggle('theme-cyan', isCyan);

      this.domElements.dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === this.currentStageIndex);
      });

      this.domElements.panel.classList.remove('exit');
      this.domElements.panel.classList.add('enter');

      // Pulse the active node label
      const el = this.nodeLabelEls[this.currentStageIndex];
      if (el) {
        el.classList.remove('just-activated');
        void el.offsetWidth;
        el.classList.add('just-activated');
      }
    }, 300);

    this.targetRotY = (-stage.lon - 90) * (Math.PI / 180) + this.controls.getAzimuthalAngle();

    this.routes.forEach((route, index) => {
      route.line.material.opacity = (index < this.currentStageIndex) ? 0.9 : 0.15;
      route.tube.material.opacity = (index < this.currentStageIndex) ? 0.8 : 0.0;
    });
  }

  openFigurePanel(idx) {
    const fig = figureData[idx];
    if (!fig) return;

    // Portrait
    const wrap = document.getElementById('figure-portrait-wrap');
    const img = document.createElement('img');
    img.className = 'figure-portrait-img';
    img.src = fig.portraitUrl;
    if (fig.objectPosition) img.style.objectPosition = fig.objectPosition;
    img.onerror = () => img.style.display = 'none';
    wrap.innerHTML = '';
    wrap.appendChild(img);

    document.getElementById('figure-name-h').textContent = fig.name;
    document.getElementById('figure-role-p').textContent = fig.title;
    document.getElementById('figure-dates-p').textContent = fig.dates;
    document.getElementById('figure-story-p').textContent = fig.story;

    document.getElementById('modal-content').classList.add('figure-open');
  }

  animate = () => {
    requestAnimationFrame(this.animate);
    const time = performance.now() * 0.001;

    if (!this.isUserDragging && this.targetRotY !== undefined) {
      this.globeGroup.rotation.y += (this.targetRotY - this.globeGroup.rotation.y) * 0.06;
    }

    if (this.stars) this.stars.rotation.y -= 0.0001;
    if (this.flowTexture) this.flowTexture.offset.x -= 0.012;

    if (this.globeGroup.userData.halo) {
      const s = 1.05 + Math.sin(time * 1.5) * 0.008;
      this.globeGroup.userData.halo.scale.set(s, s, s);
    }

    if (this.nodes) {
      this.nodes.forEach((node, index) => {
        node.userData.animate(time, index === this.currentStageIndex);
      });
      this.updateNodeLabelPositions();
    }

    if (this.floatingParticles && this.floatingParticles.userData.update) {
      this.floatingParticles.userData.update();
    }

    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  }

  onWindowResize() {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.camera.setViewOffset(
      window.innerWidth, window.innerHeight,
      window.innerWidth * 0.20, 0,
      window.innerWidth, window.innerHeight
    );
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }
}

// ── Splash screen star canvas ──
(function initSplashStars() {
  const canvas = document.getElementById('splash-stars-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const stars = Array.from({ length: 300 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: Math.random() * 1.4 + 0.2,
    o: Math.random() * 0.7 + 0.15,
    speed: Math.random() * 0.0004 + 0.0001,
    phase: Math.random() * Math.PI * 2,
  }));

  let raf;
  function draw(t) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => {
      const opacity = s.o * (0.6 + 0.4 * Math.sin(t * s.speed * 1000 + s.phase));
      ctx.beginPath();
      ctx.arc(s.x * canvas.width, s.y * canvas.height, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${opacity})`;
      ctx.fill();
    });
    raf = requestAnimationFrame(draw);
  }
  raf = requestAnimationFrame(draw);

  // Stop rendering once splash fades out to save resources
  document.getElementById('splash-screen')?.addEventListener('transitionend', () => {
    cancelAnimationFrame(raf);
  }, { once: true });
})();

const container = document.getElementById('globe-container');
new GlobeScene(container);
