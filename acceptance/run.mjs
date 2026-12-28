// 验收脚本：node acceptance/run.mjs（Node ≥18，无依赖）
// 五用例 A–E，任一 FAIL 退出码 1，全部通过打印 ALL_PASS
import { readFileSync, statSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { ATOMS, BONDS, VIEW_PRESETS, PANEL_FIELDS, SPEC, bondScale, bondLength, panelData, estimatedTriangles } from '../reference/molecule.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
let failures = 0;
const check = (name, ok, detail) => { console.log(`${ok ? 'PASS' : 'FAIL'} ${name} ${detail}`); if (!ok) failures++; };

// A 环原子数：等于 6（环碳 5、环氧 1）；重原子共 12（碳 6、氧 6）
const carbons = ATOMS.filter((a) => a.symbol === 'C').length;
const oxygens = ATOMS.filter((a) => a.symbol === 'O').length;
const ring = ATOMS.filter((a) => a.ring);
const ringC = ring.filter((a) => a.symbol === 'C').length;
const ringO = ring.filter((a) => a.symbol === 'O').length;
check('A_ring_atoms', ring.length === 6 && ringC === 5 && ringO === 1 && ATOMS.length === 12 && carbons === 6 && oxygens === 6, `ring=${ring.length} ringC=${ringC} ringO=${ringO} total=${ATOMS.length} C=${carbons} O=${oxygens}`);

// B 键长缩放公式：滑杆 0/50/100 → 0.70/1.00/1.30，误差 <0.01；键长同比缩放
const pts = [[0, 0.70], [50, 1.00], [100, 1.30]];
const formulaOk = pts.every(([v, exp]) => Math.abs(bondScale(v) - exp) < 0.01);
const base = bondLength(BONDS[0], 50);
const scaledOk = Math.abs(bondLength(BONDS[0], 100) / base - 1.30) < 0.01 && Math.abs(bondLength(BONDS[0], 0) / base - 0.70) < 0.01;
check('B_bond_scale', formulaOk && scaledOk, `scale0=${bondScale(0).toFixed(2)} scale50=${bondScale(50).toFixed(2)} scale100=${bondScale(100).toFixed(2)} baseBond=${base.toFixed(3)}`);

// C 视角预设与画布/滑杆规格：4 预设齐全、画布 1280×800、滑杆 0–100 步进 5（查 index.html 与 SPEC）
const html = readFileSync(join(root, 'reference/index.html'), 'utf8');
const viewsOk = Object.keys(VIEW_PRESETS).length === 4 && ['front', 'side', 'top', 'diag45'].every((k) => html.includes(`data-view="${k}"`));
const sliderOk = html.includes('min="0"') && html.includes('max="100"') && html.includes('step="5"');
const canvasOk = SPEC.canvasWidth === 1280 && SPEC.canvasHeight === 800 && html.includes('width:1280px') && html.includes('height:800px');
check('C_views_canvas_slider', viewsOk && sliderOk && canvasOk, `views=${Object.keys(VIEW_PRESETS).join(',')} canvas=${SPEC.canvasWidth}x${SPEC.canvasHeight} slider=${SPEC.sliderMin}-${SPEC.sliderMax}/step${SPEC.sliderStep}`);

// D 信息面板字段齐全 5 项，且每个原子数据非空
const fieldsOk = PANEL_FIELDS.length === 5 && ATOMS.every((a) => {
  const d = panelData(a, 50);
  return PANEL_FIELDS.every((f) => typeof d[f] === 'string' && d[f].length > 0);
});
check('D_panel_fields', fieldsOk, `fields=${PANEL_FIELDS.join('/')} sample=${JSON.stringify(panelData(ATOMS[2], 50))}`);

// E 三角面总数 ≤10 万，且自有文件总大小 ≤190KB（面板宽 280px 为独立规格，不与文件上限混写）
function totalBytes(dir) {
  return readdirSync(dir, { withFileTypes: true }).reduce((sum, e) =>
    sum + (e.isDirectory() ? totalBytes(join(dir, e.name)) : statSync(join(dir, e.name)).size), 0);
}
const bytes = totalBytes(root);
const tris = estimatedTriangles();
check('E_triangles_filesize', tris <= SPEC.triangleCap && bytes <= SPEC.fileSizeCapKB * 1024 && SPEC.panelWidthPx === 280,
  `triangles=${tris} cap=${SPEC.triangleCap} bytes=${bytes} capKB=${SPEC.fileSizeCapKB} panelWidthPx=${SPEC.panelWidthPx}`);

console.log(failures === 0 ? 'ALL_PASS' : `FAILURES=${failures}`);
process.exit(failures === 0 ? 0 : 1);
