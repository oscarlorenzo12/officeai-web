// Pure internal candidate filter. No network, database writes or outreach.
export function nameKey(value) {
  return String(value ?? '').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
}
export function domainKey(value) {
  if (!value) return '';
  try {
    const raw=String(value).trim();
    const url=new URL(/^[a-z][a-z0-9+.-]*:/i.test(raw)?raw:'https://'+raw);
    if (!['https:','http:'].includes(url.protocol)||url.username||url.password) return '';
    return url.hostname.toLowerCase().replace(/^www\./,'').replace(/\.$/,'');
  } catch { return ''; }
}
export function selectCandidates(existing, candidates, limit=10) {
  const names=new Set(existing.map(x=>nameKey(x.company_name)));
  const domains=new Set(existing.map(x=>domainKey(x.website)).filter(Boolean));
  const result=[];
  for(const candidate of candidates) {
    if(result.length>=Math.min(10,Math.max(0,limit))) break;
    const name=nameKey(candidate.company_name), domain=domainKey(candidate.website);
    if(!name||!domain||!candidate.source_url||candidate.verified_active!==true||names.has(name)||domains.has(domain)) continue;
    names.add(name); domains.add(domain); result.push(candidate);
  }
  return result;
}
// Run: node scripts/commercial-dedup.mjs --self-test
if(typeof process!=='undefined'&&process.argv.includes('--self-test')){
  const {strict:assert}=await import('node:assert');
  const row=(company_name,website,verified_active=true)=>({company_name,website,verified_active,source_url:'https://example.org/source'});
  const existing=[row('Clínica A','https://www.example.com/a')];
  const candidates=[row('Clinica A','https://other.example'),row('B','http://example.com/b'),row('C','https://c.example',false),row('D','https://d.example'),row('E','https://d.example/path')];
  assert.deepEqual(selectCandidates(existing,candidates).map(x=>x.company_name),['D']);
  assert.equal(selectCandidates([],Array.from({length:15},(_,i)=>row('Company '+i,'https://company'+i+'.example'))).length,10);
  assert.equal(domainKey('javascript:alert(1)'),'');
  console.log('commercial dedup self-test passed');
}
