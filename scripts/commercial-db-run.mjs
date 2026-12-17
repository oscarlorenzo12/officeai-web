import {advance} from './commercial-research-state.mjs';
import {saveCheckpoint} from './commercial-checkpoint-store.mjs';
// Trusted injected database client; no public endpoint or credentials.
export async function runDatabase(db,organizationId,sourceName='madrid',source){
 const result=await db.query('select revision,state,pending from officeai_discovery_private.checkpoints where organization_id=$1::uuid and source=$2',[organizationId,sourceName]);
 if(result.rowCount!==1) throw new Error('Checkpoint not provisioned');
 const row=result.rows[0];
 const existing=await db.query('select company_name from public.crm_prospects where organization_id=$1::uuid',[organizationId]);
 const next=await advance(row.state,existing.rows,source);
 const revision=await saveCheckpoint(db,organizationId,sourceName,Number(row.revision),next.state,[...row.pending,...next.candidates]);
 return {added:next.candidates.length,revision,exhausted:next.exhausted};
}
if(process.argv[2]==='--self-test'){
 const {strict:assert}=await import('node:assert');
 const db={query:async(sql,args)=>{
 if(sql.startsWith('select revision')) return {rowCount:1,rows:[{revision:'0',state:{offset:0,processed:[]},pending:[]}]};
 if(sql.startsWith('select company_name')) return {rows:[{company_name:'Existing'}]};
 assert.equal(args[4],0);assert.equal(JSON.parse(args[1]).length,1);return {rowCount:1,rows:[{revision:'1'}]};
 }};
 const source=async()=>({received:2,nextOffset:2,candidates:[{company_name:'Existing'},{company_name:'New'}]});
 assert.equal((await runDatabase(db,'test','madrid',source)).added,1);
 console.log('Database runner self-test passed');
}
