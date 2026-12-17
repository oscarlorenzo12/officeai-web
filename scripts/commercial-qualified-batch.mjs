import {qualify} from './commercial-verification.mjs';
import {preview} from './commercial-import-preview.mjs';
import {nameKey} from './commercial-dedup.mjs';
// Trusted evidence input only. No CRM mutations.
export function qualifiedBatch(existing,pending,evidence){
 const byName=new Map(evidence.map(e=>[nameKey(e.company_name),e]));
 const qualified=pending.map(c=>qualify(c,byName.get(nameKey(c.company_name)))).filter(Boolean);
 const rows=preview(existing,qualified.map(c=>({...c,source_url:c.verification_source_url})));
 return {rows,qualifiedCount:qualified.length};
}
if(process.argv[2]==='--self-test'){
 const {strict:assert}=await import('node:assert');
 const c={company_name:'Example',city:'Madrid',source_url:'https://census.example'};
 const e={company_name:'Example',website:'https://company.example',source_url:'https://company.example/about',sector:'Retail',active:true};
 assert.equal(qualifiedBatch([], [c,c], [e]).rows.length,1);
 assert.equal(qualifiedBatch([], [c], []).rows.length,0);
 assert.equal(qualifiedBatch([c], [c], [e]).rows.length,0);
 console.log('Qualified batch self-test passed');
}
