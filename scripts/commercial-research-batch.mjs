import {discover} from './commercial-madrid-source.mjs';
import {nameKey} from './commercial-dedup.mjs';
// Research only: no CRM writes, no external messages, no verification claims.
export async function researchBatch(existing,{offset=0,limit=10,source=discover}={}){
 if(!Array.isArray(existing)||!Number.isSafeInteger(limit)||limit<1||limit>10) throw new Error('Invalid batch');
 const seen=new Set(existing.map(x=>nameKey(x.company_name)));
 const page=await source(offset,undefined,true);
 const candidates=[];
 for(const c of page.candidates){
  const key=nameKey(c.company_name);
  if(!key||seen.has(key)) continue;
  seen.add(key);
  candidates.push({...c,verified_active:false});
  if(candidates.length===limit) break;
 }
 return {candidates,received:page.received,nextOffset:page.nextOffset};
}
if(process.argv[2]==='--self-test'){
 const {strict:assert}=await import('node:assert');
 const source=async()=>({received:3,nextOffset:3,candidates:[{company_name:'Existing'},{company_name:'New'},{company_name:'Néw'}]});
 const result=await researchBatch([{company_name:'Existing'}],{source});
 assert.equal(result.candidates.length,1);
 assert.equal(result.candidates[0].verified_active,false);
 console.log('Research batch self-test passed');
}
