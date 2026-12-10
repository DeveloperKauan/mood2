import {copyFileSync,existsSync,readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
for(const name of ['glass-ui.bundle.js','glass-ui.css']){if(!existsSync('dist/'+name))throw Error('Missing '+name);copyFileSync('dist/'+name,'../'+name);}
const fingerprint=createHash('sha256').update(readFileSync('../glass-ui.bundle.js')).update(readFileSync('../glass-ui.css')).digest('hex').slice(0,12);
const sw=readFileSync('../sw.js','utf8').replace(/const CACHE="[^"]+";/,`const CACHE="problab6-3-glass-${fingerprint}";`);writeFileSync('../sw.js',sw);
console.log('Liquid Glass compiled with original registry components.');
