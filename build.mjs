// Copy an explicit allowlist. Preview/test artifacts and local settings cannot leak to the website.
import { mkdir, copyFile, readdir } from 'node:fs/promises';
const root = new URL('.', import.meta.url);
const out = new URL('dist/', root);
const assets = ['index.html','style.css','app.js','content.js','curriculum-math.js','curriculum-ela.js','visual.js','visual-math.js','visual-ela.js','strings.js','fn1.html','jiyu.svg','coast.svg','jiyu-sloth-icon.svg','coast-sloth.svg','jiyu-bear-icon.svg','coast-bear.svg'];
assets.push('bc/grade-5/math/equivalent-fractions/index.html');

// Check each level, including leftover files and symlinks in nested directories.
async function verifyOutput(prefix='') {
  for (const entry of await readdir(new URL(prefix,out),{withFileTypes:true})) {
    const path = prefix + entry.name;
    if (entry.isDirectory() && assets.some(file => file.startsWith(path+'/'))) {
      await verifyOutput(path+'/');
    } else if (!entry.isFile() || !assets.includes(path)) {
      throw new Error('Unexpected file in dist/: '+path);
    }
  }
}
await mkdir(out,{recursive:true});
await verifyOutput();
for (const file of assets) {
  const target = new URL(file,out);
  await mkdir(new URL('.',target),{recursive:true});
  await copyFile(new URL(file,root),target);
}
console.log('Learn with Jiyu: '+assets.length+' static files ready in dist/.');
