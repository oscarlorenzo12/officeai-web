// Requires an injected trusted PostgreSQL client. No credentials or public API access.
export async function saveCheckpoint(db,organizationId,source,revision,state,pending){
 if(!Number.isSafeInteger(revision)||revision<0||!Array.isArray(pending)||!state||typeof state!=='object') throw new Error('Invalid checkpoint');
 const result=await db.query('update officeai_discovery_private.checkpoints set state=$1::jsonb,pending=$2::jsonb,revision=revision+1,updated_at=now() where organization_id=$3::uuid and source=$4 and revision=$5 returning revision',[JSON.stringify(state),JSON.stringify(pending),organizationId,source,revision]);
 if(result.rowCount!==1) throw new Error('Checkpoint missing or revision conflict');
 return result.rows[0].revision;
}
if(process.argv[2]==='--self-test'){
 const {strict:assert}=await import('node:assert');
 const db={query:async(sql,args)=>{assert.equal(args[4],2);assert.ok(sql.includes('and revision=$5'));return {rowCount:1,rows:[{revision:3}]}}};
 assert.equal(await saveCheckpoint(db,'test','madrid',2,{offset:0},[]),3);
 await assert.rejects(()=>saveCheckpoint({query:async()=>({rowCount:0})},'test','madrid',2,{},[]),/conflict/);
 console.log('Checkpoint store self-test passed');
}
