// Read-only discovery; census entries are not independently verified prospects.
export async function discover(offset=0, fetcher=fetch){
 if(!Number.isSafeInteger(offset)||offset<0) throw new Error('Invalid offset');
 const url=new URL('https://datos.madrid.es/api/3/action/datastore_search');
 url.search=new URLSearchParams({resource_id:'200085-1-censo-locales',limit:'50',offset:String(offset)}).toString();
 const response=await fetcher(url,{signal:AbortSignal.timeout(15000),redirect:'error'});
 if(!response.ok) throw new Error('Census HTTP '+response.status);
 const body=await response.json();
 if(body.success!==true||!Array.isArray(body.result?.records)) throw new Error('Invalid census response');
 // Do not export raw records, which may contain personal data.
 return {source:'https://datos.madrid.es/dataset/200085-0-censo-locales/resource/200085-1-censo-locales',license:'CC BY 4.0',received:body.result.records.length,nextOffset:offset+body.result.records.length,verified:0,fields:[...new Set(body.result.records.flatMap(record=>Object.keys(record)))].sort()};
}
if(process.argv[2]==='--probe') console.log(JSON.stringify(await discover()));
if(process.argv[2]==='--self-test'){
 const {strict:assert}=await import('node:assert');
 const result=await discover(50,async url=>{assert.equal(url.searchParams.get('offset'),'50');return {ok:true,json:async()=>({success:true,result:{records:[{private:'not exported'}]}})}});
 assert.equal(result.received,1);assert.equal(result.nextOffset,51);assert.equal(result.verified,0);assert.equal('records' in result,false);
 console.log('Madrid source self-test passed');
}
