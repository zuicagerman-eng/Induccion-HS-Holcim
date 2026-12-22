// Compila los modelos 3D de la induccion. Desde una carpeta que tenga
// three@0.170.0 y esbuild@0.24 en node_modules:
//   node <repositorio>/js-induccion/fuente/construye.mjs
// tres.js lleva three.js (licencia MIT) con solo lo que usan los modelos de la
// lista, y cada modelo queda aparte y liviano. andamio-3d.js es anterior y trae
// su propia copia; se compila con la orden que esta en el LEEME.
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
const { build } = createRequire(path.join(process.cwd(), 'x.js'))('esbuild');
const F = path.dirname(fileURLToPath(import.meta.url)), S = path.dirname(F);
const MODELOS = { 'mar-3d': 'Mar3D', 'reglas-3d': 'Reglas3D', 'silo-3d': 'Silo3D', 'permisos-3d': 'Permisos3D', 'brigada-3d': 'Brigada3D' };
const T = new Set(), extra = new Map();
for (const n of [...Object.keys(MODELOS).map(n => n + '.src.js'), 'gente.mjs', 'logo.mjs']) { const t = fs.readFileSync(`${F}/${n}`, 'utf8');
  for (const m of t.matchAll(/\bT\.([A-Z]\w*)/g)) T.add(m[1]);
  for (const m of t.matchAll(/import \{([^}]+)\} from '(three\/[^']+)'/g)) { if (!extra.has(m[2])) extra.set(m[2], new Set()); m[1].split(',').forEach(x => extra.get(m[2]).add(x.trim())); } }
const entrada = `export { ${[...T].sort().join(', ')} } from 'three';\n` + [...extra].map(([r, s]) => `export { ${[...s].join(', ')} } from '${r}';`).join('\n');
const op = { bundle: true, minify: true, format: 'iife', logLevel: 'warning', legalComments: 'none' };
await build({ ...op, stdin: { contents: entrada, resolveDir: process.cwd() }, globalName: 'TRES', outfile: `${S}/tres.js`, banner: { js: '/* three.js 0.170.0 - licencia MIT - https://threejs.org */' } });
const comun = { name: 'comun', setup(b) { b.onResolve({ filter: /^three(\/|$)/ }, () => ({ path: 'tres', namespace: 'tres' })); b.onLoad({ filter: /.*/, namespace: 'tres' }, () => ({ contents: 'module.exports = window.TRES' })); } };
for (const n in MODELOS) await build({ ...op, entryPoints: [`${F}/${n}.src.js`], globalName: MODELOS[n], outfile: `${S}/${n}.js`, plugins: [comun] });
for (const n of ['tres', ...Object.keys(MODELOS)]) console.log(n + '.js', Math.round(fs.statSync(`${S}/${n}.js`).size / 1024) + ' KB');
