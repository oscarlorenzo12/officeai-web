import {discover} from './commercial-madrid-source.mjs';
import {nameKey} from './commercial-dedup.mjs';
// Research only: no CRM writes, no external messages, no verification claims.
export async function researchBatch(existing,{offset=0,limit=10,source=discover}={}){
 if(!Array.isArray(existing)||!Number.isSafeInteger(limit)||limit<1||limit>10) throw new Error('Invalid batch');
 const seen=new Set(existing.map(x=>nameKey(x.company_name)));
 const page=await source(offset,undefined,true);
 const candidates=[];
 let hasMore=false;
 for(const c of page.candidates){
  const key=nameKey(c.company_name);
  if(!key||seen.has(key)) continue;
  if(candidates.length===limit){hasMore=true;break;}
  seen.add(key);
  candidates.push({...c,verified_active:false});
 }
 return {candidates,received:page.received,nextOffset:hasMore?offset:page.nextOffset,hasMore};
}
if(process.argv[2]==='--self-test'){
 const {strict:assert}=await import('node:assert');
 const source=async()=>({received:3,nextOffset:3,candidates:[{company_name:'Existing'},{company_name:'New'},{company_name:'Néw'}]});
 const result=await researchBatch([{company_name:'Existing'}],{source});
 assert.equal(result.candidates.length,1);
 assert.equal(result.candidates[0].verified_active,false);
 const partial=await researchBatch([],{source,limit:1,offset:0});
 assert.equal(partial.nextOffset,0);assert.equal(partial.hasMore,true);
 const resumed=await researchBatch(partial.candidates,{source,limit:1,offset:partial.nextOffset});
 assert.equal(resumed.candidates[0].company_name,'New');assert.equal(resumed.nextOffset,3);
 console.log('Research batch self-test passed');
}
