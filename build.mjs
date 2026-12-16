// Copy an explicit allowlist. Preview/test artifacts and local settings cannot leak to the website.
import { mkdir, copyFile, readdir } from 'node:fs/promises';
const root = new URL('.', import.meta.url);
const out = new URL('dist/', root);
const assets = ['index.html','style.css','app.js','content.js','curriculum-math.js','curriculum-ela.js','visual.js','visual-math.js','visual-ela.js','strings.js','fn1.html','jiyu.svg','coast.svg','jiyu-sloth-icon.svg','coast-sloth.svg','jiyu-bear-icon.svg','coast-bear.svg'];
await mkdir(out,{recursive:true});
for (const file of await readdir(out)) {
  if (!assets.includes(file)) throw new Error('Unexpected file in dist/: '+file);
}
for (const file of assets) await copyFile(new URL(file,root),new URL(file,out));
console.log('Learn with Jiyu: '+assets.length+' static files ready in dist/.');
