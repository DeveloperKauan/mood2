import {mkdir,writeFile,readFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'
// Files are copied verbatim from one audited upstream revision, not rewritten.
const commit='bd3f6213581817b8f376e4183882c1b5e5683b1c'
const source='https://raw.githubusercontent.com/bilalgursen/liquid-glass/'+commit+'/src/components/liquid-glass/'
const manifest={'glass-select.tsx':'119ce508407532acea40a0b37a3bc778cd2aa6c7','glass-sweep.ts':'03be4609c51ca72f85982a4275be45a9eb4ec404','glass-popup.tsx':'ac7ff9863d927279de1857ede5f8cab8f0adb0ff','glass-layer.tsx':'86cacac0c08787910750b40f97d155fdcac895c8','engine.ts':'e0911f651fce0d6c1c388727db532fb1352c9777','dom-snapshot.ts':'c522baa20171f15d9ca5ce55a194ad94774182b0','glass-gather.ts':'7723c112b570cc1b605c1ac25c4d941b2308535e','glass-wave-model.ts':'0f64b0b7c43f0f401d034d818007cc2004268ccf','glass-wave-renderer.ts':'e7731e596e6892683eea238bbe95e086d4e465fd'}
const dir=new URL('./src/components/liquid-glass/',import.meta.url)
await mkdir(dir,{recursive:true});function sha(b){return createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex')}
for(const [name,expected] of Object.entries(manifest)){const path=new URL(name,dir);let b;try{b=await readFile(path)}catch{}if(b&&sha(b)===expected)continue;const res=await fetch(source+name);if(!res.ok)throw Error(name+' '+res.status);b=Buffer.from(await res.arrayBuffer());if(sha(b)!==expected)throw Error('Hash divergente: '+name);await writeFile(path,b);}
console.log('Original Liquid Glass sources verified.')
