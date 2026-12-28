import * as THREE from 'three';
import { ATOMS, PANEL_FIELDS, panelData } from './molecule.js';

export function showPanel(atom, slider) {
  const data = panelData(atom, slider);
  document.getElementById('panelTitle').textContent = `${atom.id} · ${atom.element}`;
  document.getElementById('panelBody').innerHTML = PANEL_FIELDS
    .map((f) => `<div class="row"><span>${f}</span><strong>${data[f]}</strong></div>`).join('');
}
export function attachPicking(renderer, camera, meshes, onPick) {
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  renderer.domElement.addEventListener('click', (e) => {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster.intersectObjects(meshes)[0];
    if (hit) onPick(ATOMS.find((a) => a.id === hit.object.userData.atomId));
  });
}
