import {readFile} from 'node:fs/promises';
import {selectCandidates} from './commercial-dedup.mjs';
// Offline preview only. Input: existing CRM export and independently verified candidates.
export function preview(existing,candidates){
  const valid=candidates.filter(c=>{
    try {
      return ['https:','http:'].includes(new URL(c.source_url).protocol)
        && ['https:','http:'].includes(new URL(c.website).protocol)
        && typeof c.company_name==='string' && c.company_name.trim().length>0
        && typeof c.city==='string' && c.city.trim().length>0
        && typeof c.sector==='string' && c.sector.trim().length>0;
    } catch {return false;}
  });
  return selectCandidates(existing,valid,10).map(c=>({
    company_name:c.company_name.trim(),website:c.website,sector:c.sector.trim(),
    city:c.city.trim(),source_url:c.source_url,score:0,status:'research'
  }));
}
if(process.argv[2]==='--self-test'){
  const {strict:assert}=await import('node:assert');
  const c={company_name:'Example',website:'https://example.org',source_url:'https://example.org/about',city:'Vigo',sector:'Retail',verified_active:true,organization_id:'untrusted',notes:'private'};
  const rows=preview([], [c,c,{...c,company_name:'Invalid',website:'javascript:alert(1)'}]);
  assert.equal(rows.length,1);
  assert.equal(rows[0].status,'research');
  assert.equal('organization_id' in rows[0],false);
  assert.equal('notes' in rows[0],false);
  console.log('commercial import preview self-test passed');
}else if(process.argv[2]==='--preview'){
  const [existing,candidates]=await Promise.all(process.argv.slice(3,5).map(async p=>JSON.parse(await readFile(p,'utf8'))));
  console.log(JSON.stringify(preview(existing,candidates),null,2));
}
