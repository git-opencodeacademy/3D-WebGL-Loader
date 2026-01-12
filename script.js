const canvas = document.getElementById("webgl");
const percentText = document.getElementById("percent");
const statusText = document.getElementById("status");
const loader = document.getElementById("loader");
const app = document.getElementById("app");

/* THREE.JS SETUP */
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);
camera.position.z = 4;

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

/* LIGHTS */
scene.add(new THREE.AmbientLight(0x00fff0, 0.3));

const pointLight = new THREE.PointLight(0x00fff0, 1);
pointLight.position.set(3, 3, 3);
scene.add(pointLight);

/* 3D OBJECT */
const geometry = new THREE.BoxGeometry(1.4, 1.4, 1.4);
const material = new THREE.MeshStandardMaterial({
  color: 0x00fff0,
  metalness: 0.8,
  roughness: 0.2,
  emissive: 0x007777
});
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);

/* PARTICLE RING */
const particles = new THREE.BufferGeometry();
const count = 400;
const positions = new Float32Array(count * 3);

for (let i = 0; i < count * 3; i++) {
  positions[i] = (Math.random() - 0.5) * 6;
}

particles.setAttribute(
  "position",
  new THREE.BufferAttribute(positions, 3)
);

const particleMaterial = new THREE.PointsMaterial({
  color: 0x00fff0,
  size: 0.02
});

const particleMesh = new THREE.Points(particles, particleMaterial);
scene.add(particleMesh);

/* ANIMATION LOOP */
function animate() {
  cube.rotation.x += 0.01;
  cube.rotation.y += 0.012;

  particleMesh.rotation.y += 0.002;

  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}
animate();

/* LOADING SIMULATION */
let progress = 0;
const stages = [
  "Initializing 3D Engine",
  "Loading Shaders",
  "Building Geometry",
  "Optimizing Scene",
  "Finalizing"
];

const interval = setInterval(() => {
  progress += Math.random() * 6 + 3;
  if (progress > 100) progress = 100;

  percentText.textContent = `${Math.floor(progress)}%`;
  statusText.textContent = stages[Math.floor(progress / 20)] || "Ready";

  if (progress === 100) {
    clearInterval(interval);
    statusText.textContent = "✔ Ready";

    setTimeout(() => {
      loader.style.opacity = "0";
      loader.style.transition = "opacity 1s ease";

      setTimeout(() => {
        loader.remove();
        app.style.display = "block";
      }, 1000);
    }, 600);
  }
}, 200);

/* RESIZE */
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
