# 葡萄糖环状分子静态场景

B1 Visual Coding 3D 场景·分子结构·困难题。球棍模型呈现六元环（环原子 6：碳 5、氧 1）与羟基取代基，重原子共 12（碳 6、氧 6）。静态场景，无动画。

## 启动（一条路径）
在仓库根目录运行 `npx serve .`，浏览器打开 `reference/index.html`。Three.js 0.170.0 经 CDN importmap 加载（需联网）；离线时把 importmap 改指向本地同版本文件。

## 结构
- `docs/` 原始需求、规格表、需求-验收对照表、选题说明
- `starter/` 输入素材（原子坐标与键连接表）+ 空白骨架 TODO，被测 Agent 约 60 分钟补完
- `reference/` 完整可运行成品（index.html、scene.js、molecule.js、pick.js）
- `acceptance/` run.mjs（A–E 五用例）、rubric.md、自检记录.md
- `来源及授权说明.md`

## 验收
`node acceptance/run.mjs` 输出 ALL_PASS 为过。坐标为合成示意值，不含真实药物/蛋白数据，不作医学结论。
