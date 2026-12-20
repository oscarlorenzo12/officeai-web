// Pure preview: no network, credentials, sending or database writes.
export function exportPreview(jobs, organizationId) {
  const seen = new Set();
  return jobs.filter(j => j.organization_id === organizationId && j.job_type === 'proposal_draft' && j.status === 'completed').flatMap(j => {
    const r = j.result || {};
    if (r.gmail_draft_id || r.gmail_transfer_status || r.send_enabled !== false || r.requires_approval !== true || typeof r.draft !== 'string' || !r.draft.trim() || typeof r.company !== 'string' || !j.id || seen.has(j.id)) return [];
    seen.add(j.id);
    return [{job_id:j.id, to:'', subject:'OfficeAI | Propuesta interna | '+r.company.replace(/[\r\n]/g,' ')+' | '+j.id, body:'REVISIÓN INTERNA — No enviar. Necesidades y autorización de contacto pendientes de validación.\n\n'+r.draft.replace(/\\n/g,'\n'), send_enabled:false}];
  });
}
