import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { ATOMS, BONDS, VIEW_PRESETS, scaledPosition } from './molecule.js';
import { attachPicking, showPanel } from './pick.js';

const wrap = document.getElementById('stage');
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(1280, 800);
renderer.setClearColor(0xf8fafc);
wrap.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, 1280 / 800, 0.1, 100);
camera.position.set(...VIEW_PRESETS.diag45.camera);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = false; // 静态场景：无动画循环驱动的自动运动
scene.add(new THREE.AmbientLight(0xffffff, 0.85));
const dir = new THREE.DirectionalLight(0xffffff, 1.2);
dir.position.set(4, 6, 8);
scene.add(dir);

const atomMeshes = new Map();
for (const atom of ATOMS) {
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(atom.radius, 32, 24),
    new THREE.MeshStandardMaterial({ color: atom.color, roughness: 0.35 }),
  );
  mesh.userData.atomId = atom.id;
  scene.add(mesh);
  atomMeshes.set(atom.id, mesh);
}
const bondMeshes = new Map();
for (const bond of BONDS) {
  const mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.13, 0.13, 1, 24),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.5 }),
  );
  scene.add(mesh);
  bondMeshes.set(bond.id, mesh);
}
const UP = new THREE.Vector3(0, 1, 0);
function layout(slider) {
  for (const atom of ATOMS) atomMeshes.get(atom.id).position.set(...scaledPosition(atom, slider));
  for (const bond of BONDS) {
    const a = atomMeshes.get(bond.from).position, b = atomMeshes.get(bond.to).position;
    const mesh = bondMeshes.get(bond.id);
    mesh.position.copy(a).add(b).multiplyScalar(0.5);
    mesh.scale.set(1, a.distanceTo(b), 1);
    mesh.quaternion.setFromUnitVectors(UP, b.clone().sub(a).normalize());
  }
  renderer.render(scene, camera); // 仅在交互时重绘一帧，无 requestAnimationFrame 动画
}
let sliderValue = 50;
layout(sliderValue);
showPanel(ATOMS[2], sliderValue);

document.getElementById('bondScale').addEventListener('input', (e) => {
  sliderValue = Number(e.target.value);
  document.getElementById('bondScaleVal').textContent = String(sliderValue);
  layout(sliderValue);
});
for (const btn of document.querySelectorAll('[data-view]')) {
  btn.addEventListener('click', () => {
    camera.position.set(...VIEW_PRESETS[btn.dataset.view].camera);
    controls.target.set(0, 0.3, 0);
    controls.update();
    layout(sliderValue);
  });
}
controls.addEventListener('change', () => renderer.render(scene, camera));
attachPicking(renderer, camera, [...atomMeshes.values()], (atom) => showPanel(atom, sliderValue));
