import {readFile,writeFile,rename} from 'node:fs/promises';
import {advance} from './commercial-research-state.mjs';
import {randomUUID} from 'node:crypto';
// Offline internal runner. Use a private directory and a single writer.
export async function run(existing,checkpoint,source){
 const previous=JSON.parse(await readFile(checkpoint,'utf8'));
 if(!Array.isArray(previous.pending)) throw new Error('Invalid pending queue');
 const next=await advance(previous.state,existing,source);
 const output={state:next.state,pending:[...previous.pending,...next.candidates]};
 const temporary=checkpoint+'.'+randomUUID()+'.tmp';
 await writeFile(temporary,JSON.stringify(output),{mode:0o600,flag:'wx'});
 await rename(temporary,checkpoint);
 return {added:next.candidates.length,pending:output.pending.length,exhausted:next.exhausted};
}
if(process.argv[2]==='--self-test'){
 const {strict:assert}=await import('node:assert');
 const {mkdtemp,rm}=await import('node:fs/promises');
 const {tmpdir}=await import('node:os');
 const {join}=await import('node:path');
 const dir=await mkdtemp(join(tmpdir(),'officeai-'));
 try{
 const file=join(dir,'state.json');
 await writeFile(file,JSON.stringify({state:{offset:0,processed:[]},pending:[]}),{mode:0o600});
 const source=async()=>({received:1,nextOffset:1,candidates:[{company_name:'Example'}]});
 assert.equal((await run([],file,source)).added,1);
 assert.equal((await run([],file,source)).added,0);
 assert.equal(JSON.parse(await readFile(file,'utf8')).pending.length,1);
 }finally{await rm(dir,{recursive:true,force:true});}
 console.log('Research runner self-test passed');
}
