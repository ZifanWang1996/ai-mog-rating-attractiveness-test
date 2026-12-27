import {cp,mkdir,writeFile,readFile,readdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
await mkdir('dist/vision',{recursive:true});
await cp('node_modules/@mediapipe/tasks-vision/wasm','dist/vision',{recursive:true});
// Emscripten routes native stderr to console.error, even TFLite INFO logs.
for(const name of await readdir('dist/vision')){
 if(!name.endsWith('.js'))continue;
 const path=`dist/vision/${name}`,src=await readFile(path,'utf8');
 await writeFile(path,src.replace('Module["printErr"]||console.error.bind(console)',`Module["printErr"]||((...args)=>String(args[0]).startsWith('INFO: ')?console.info(...args):console.error(...args))`));
}
const r=await fetch('https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task');
const bytes=Buffer.from(await r.arrayBuffer());
if(createHash('sha256').update(bytes).digest('hex')!=='64184e229b263107bc2b804c6625db1341ff2bb731874b0bcc2fe6544e0bc9ff')throw Error('Unexpected model');
await writeFile('dist/vision/face.task',bytes);
