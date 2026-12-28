// 输入素材：原子坐标与键连接表（合成示意值）
// 葡萄糖环状分子：纯逻辑层（浏览器与 Node 验收共用，无 Three.js 依赖）
// 合成坐标示意六元环（5 碳 + 1 氧）与羟基取代基，不含真实药物/蛋白数据，不作医学结论。
export const ATOMS = [
  { id: 'C1', element: '碳', symbol: 'C', atomicNumber: 6, group: '环碳 C1（异头碳位）', ring: true, color: 0x334155, radius: 0.42, position: [0.0, -1.6, 0.35] },
  { id: 'C2', element: '碳', symbol: 'C', atomicNumber: 6, group: '环碳 C2', ring: true, color: 0x334155, radius: 0.42, position: [1.39, -0.8, -0.35] },
  { id: 'C3', element: '碳', symbol: 'C', atomicNumber: 6, group: '环碳 C3', ring: true, color: 0x334155, radius: 0.42, position: [1.39, 0.8, 0.35] },
  { id: 'C4', element: '碳', symbol: 'C', atomicNumber: 6, group: '环碳 C4', ring: true, color: 0x334155, radius: 0.42, position: [0.0, 1.6, -0.35] },
  { id: 'C5', element: '碳', symbol: 'C', atomicNumber: 6, group: '环碳 C5', ring: true, color: 0x334155, radius: 0.42, position: [-1.39, 0.8, 0.35] },
  { id: 'O5', element: '氧', symbol: 'O', atomicNumber: 8, group: '环氧 O5', ring: true, color: 0xdc2626, radius: 0.4, position: [-1.39, -0.8, -0.35] },
  { id: 'O1', element: '氧', symbol: 'O', atomicNumber: 8, group: '羟基氧（C1—OH）', ring: false, color: 0xdc2626, radius: 0.4, position: [0.0, -2.95, 0.85] },
  { id: 'O2', element: '氧', symbol: 'O', atomicNumber: 8, group: '羟基氧（C2—OH）', ring: false, color: 0xdc2626, radius: 0.4, position: [2.56, -1.47, 0.15] },
  { id: 'O3', element: '氧', symbol: 'O', atomicNumber: 8, group: '羟基氧（C3—OH）', ring: false, color: 0xdc2626, radius: 0.4, position: [2.56, 1.47, 0.85] },
  { id: 'O4', element: '氧', symbol: 'O', atomicNumber: 8, group: '羟基氧（C4—OH）', ring: false, color: 0xdc2626, radius: 0.4, position: [0.0, 2.95, 0.15] },
  { id: 'C6', element: '碳', symbol: 'C', atomicNumber: 6, group: '羟甲基碳（—CH2OH）', ring: false, color: 0x334155, radius: 0.42, position: [-2.65, 1.52, 0.85] },
  { id: 'O6', element: '氧', symbol: 'O', atomicNumber: 8, group: '羟基氧（C6—OH）', ring: false, color: 0xdc2626, radius: 0.4, position: [-3.78, 2.17, 1.25] },
];
export const BONDS = [
  { id: 'B1', from: 'C1', to: 'C2', label: 'C1—C2 单键' },
  { id: 'B2', from: 'C2', to: 'C3', label: 'C2—C3 单键' },
  { id: 'B3', from: 'C3', to: 'C4', label: 'C3—C4 单键' },
  { id: 'B4', from: 'C4', to: 'C5', label: 'C4—C5 单键' },
  { id: 'B5', from: 'C5', to: 'O5', label: 'C5—O5 单键' },
  { id: 'B6', from: 'O5', to: 'C1', label: 'O5—C1 单键' },
  { id: 'B7', from: 'C1', to: 'O1', label: 'C1—O1 单键' },
  { id: 'B8', from: 'C2', to: 'O2', label: 'C2—O2 单键' },
  { id: 'B9', from: 'C3', to: 'O3', label: 'C3—O3 单键' },
  { id: 'B10', from: 'C4', to: 'O4', label: 'C4—O4 单键' },
  { id: 'B11', from: 'C5', to: 'C6', label: 'C5—C6 单键' },
  { id: 'B12', from: 'C6', to: 'O6', label: 'C6—O6 单键' },
];
export const VIEW_PRESETS = {
  front: { label: '正面', camera: [0, 0, 10] },
  side: { label: '侧面', camera: [10, 0, 0] },
  top: { label: '俯视', camera: [0, 10, 0.001] },
  diag45: { label: '斜45度', camera: [7.07, 3.5, 7.07] },
};
export const PANEL_FIELDS = ['元素名称', '元素符号', '原子序数', '所属基团', '坐标'];
export const SPEC = {
  canvasWidth: 1280, canvasHeight: 800, layerCount: 5,
  ringAtoms: 6, heavyAtoms: 12, carbonCount: 6, oxygenCount: 6,
  sliderMin: 0, sliderMax: 100, sliderStep: 5, sliderDefault: 50,
  viewPresetCount: 4, panelWidthPx: 280, fileSizeCapKB: 190,
  triangleCap: 100000, threeVersion: '0.170.0',
};
export function bondScale(slider) {
  const v = Math.min(100, Math.max(0, Number(slider)));
  return 0.7 + (v / 100) * 0.6;
}
export function scaledPosition(atom, slider) {
  const s = bondScale(slider);
  return atom.position.map((n) => n * s);
}
export function bondLength(bond, slider) {
  const a = ATOMS.find((x) => x.id === bond.from);
  const b = ATOMS.find((x) => x.id === bond.to);
  const pa = scaledPosition(a, slider), pb = scaledPosition(b, slider);
  return Math.hypot(pa[0]-pb[0], pa[1]-pb[1], pa[2]-pb[2]);
}
export function panelData(atom, slider) {
  const p = scaledPosition(atom, slider);
  return { '元素名称': atom.element, '元素符号': atom.symbol, '原子序数': String(atom.atomicNumber), '所属基团': atom.group, '坐标': p.map((n)=>n.toFixed(2)).join(', ') };
}
export function estimatedTriangles() {
  return ATOMS.length * 32 * 24 * 2 + BONDS.length * 24 * 4;
}
