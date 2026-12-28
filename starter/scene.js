import * as THREE from 'three';
import { ATOMS, BONDS } from './molecule-data.js';
// 已给：渲染器/相机/光照骨架。TODO（被测 Agent 补完，约 60 分钟）：
// 1. 按 ATOMS 生成球体、按 BONDS 生成圆柱键（键中点+朝向）
// 2. 键长缩放：scale = 0.7 + 滑杆/100*0.6，滑杆 0/50/100 → 0.70/1.00/1.30
// 3. 4 个视角预设按钮切换相机位置（VIEW_PRESETS）
// 4. OrbitControls 拖动旋转；静态场景，禁止自动动画
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(1280, 800);
renderer.setClearColor(0xf8fafc);
document.getElementById('stage').appendChild(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, 1280 / 800, 0.1, 100);
camera.position.set(5.66, 3, 5.66);
scene.add(new THREE.AmbientLight(0xffffff, 0.85));
console.log('starter atoms/bonds', ATOMS.length, BONDS.length); // TODO: 生成分子后删除
renderer.render(scene, camera);
