import {nameKey,domainKey} from './commercial-dedup.mjs';
// Evidence must be supplied by an independent trusted research process.
// This gate does not fetch websites or claim to verify evidence itself.
export function qualify(candidate,evidence){
 if(!candidate||!evidence||!nameKey(candidate.company_name)||nameKey(candidate.company_name)!==nameKey(evidence.company_name)) return null;
 if(evidence.active!==true||!domainKey(evidence.website)||!domainKey(evidence.source_url)||!evidence.sector?.trim()) return null;
 if(domainKey(candidate.source_url)===domainKey(evidence.source_url)) return null;
 return {...candidate,website:evidence.website,sector:evidence.sector.trim(),verification_source_url:evidence.source_url,verified_active:true};
}
if(process.argv[2]==='--self-test'){
 const {strict:assert}=await import('node:assert');
 const c={company_name:'Example',source_url:'https://census.example'};
 const e={company_name:'Example',website:'https://company.example',source_url:'https://company.example/about',sector:'Retail',active:true};
 assert.equal(qualify(c,e).verified_active,true);
 assert.equal(qualify(c,{...e,active:false}),null);
 assert.equal(qualify(c,{...e,company_name:'Other'}),null);
 assert.equal(qualify(c,{...e,source_url:c.source_url}),null);
 console.log('Verification gate self-test passed');
}
