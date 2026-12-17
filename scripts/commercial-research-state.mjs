import {researchBatch} from './commercial-research-batch.mjs';
import {nameKey} from './commercial-dedup.mjs';
// Pure state transition; caller must persist state atomically before advancing.
export async function advance(state,existing,source){
 if(!state||!Number.isSafeInteger(state.offset)||state.offset<0||!Array.isArray(state.processed)||!Array.isArray(existing)) throw new Error('Invalid research state');
 const result=await researchBatch([...existing,...state.processed.map(company_name=>({company_name}))],{offset:state.offset,source});
 return {candidates:result.candidates,state:{offset:result.nextOffset,processed:[...new Set([...state.processed,...result.candidates.map(c=>nameKey(c.company_name))])]},exhausted:result.received===0};
}
if(process.argv[2]==='--self-test'){
 const {strict:assert}=await import('node:assert');
 const source=async()=>({received:12,nextOffset:12,candidates:Array.from({length:12},(_,i)=>({company_name:'Company '+i}))});
 const first=await advance({offset:0,processed:[]},[],source);
 assert.equal(first.candidates.length,10);assert.equal(first.state.offset,0);
 const second=await advance(first.state,[],source);
 assert.equal(second.candidates.length,2);assert.equal(second.state.offset,12);
 assert.equal(second.state.processed.length,12);
 console.log('Research state self-test passed');
}
