// Usage:
//   node scripts/stills.mjs                  -> posters into ../assets/video/<id>.jpg (quality 80)
//   node scripts/stills.mjs check <id> 3 9.5 -> PNG check frames (seconds) into out/check/
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'node:path';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const posters = {intro: 10.5, principios: 9.5, compras: 12.5, instalacion: 21, sensores: 38, avisos: 29.5};
const [mode, id, ...secs] = process.argv.slice(2);
const entry = path.join(root, 'src/index.ts');
const serveUrl = await bundle({entryPoint: entry, rootDir: root});
const FPS = 30;
if (mode === 'check') {
  fs.mkdirSync(path.join(root, 'out/check'), {recursive: true});
  const comp = await selectComposition({serveUrl, id});
  for (const s of secs) {
    const frame = s === 'end' ? comp.durationInFrames - 1 : s.endsWith('%') ? Math.round(parseFloat(s) / 100 * comp.durationInFrames) : Math.min(comp.durationInFrames - 1, Math.round(parseFloat(s) * FPS));
    await renderStill({composition: comp, serveUrl, frame, output: path.join(root, `out/check/${id}-${s}.png`)});
  }
  console.log(`${id}: ${comp.durationInFrames} frames = ${(comp.durationInFrames / FPS).toFixed(1)} s`);
} else {
  const outDir = path.resolve(root, '../assets/video');
  fs.mkdirSync(outDir, {recursive: true});
  for (const [vid, sec] of Object.entries(posters)) {
    let comp;
    try { comp = await selectComposition({serveUrl, id: vid}); } catch { continue; }
    await renderStill({composition: comp, serveUrl, frame: Math.round(sec * FPS), imageFormat: 'jpeg', jpegQuality: 80, output: path.join(outDir, `${vid}.jpg`)});
    console.log('poster', vid);
  }
}
