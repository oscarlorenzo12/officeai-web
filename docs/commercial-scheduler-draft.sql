create or replace function private.officeai_process_internal_drafts() returns integer language plpgsql security invoker set search_path = '' as $$
declare j record; p record; a text[]; fee integer; n integer:=0; payload jsonb;
begin
 for j in select q.* from public.crm_research_jobs q where q.organization_id='d5a243bb-0f7a-4272-a529-4c079a34dcd2'::uuid and q.job_type='proposal_draft' and q.status='queued' and exists(select 1 from public.organization_members m where m.organization_id=q.organization_id and m.user_id=q.created_by and m.role in ('owner','admin')) order by q.created_at limit 10 for update of q skip locked loop
 select company_name,notes into p from public.crm_prospects where id=j.prospect_id and organization_id=j.organization_id;
 a:=regexp_match(coalesce(p.notes,''),'BORRADOR COMERCIAL INTERNO 2026-12-14: (Profesional|Básico); alta (99|49) EUR y mensualidad (99|49) EUR antes de impuestos; primera mensualidad prorrateada\. Alcance: ([^.]+)\.');
 if a is null or not ((a[1]='Profesional' and a[2]='99' and a[3]='99') or (a[1]='Básico' and a[2]='49' and a[3]='49')) then
 update public.crm_research_jobs set status='failed',error='Propuesta interna sin tarifa válida',updated_at=now() where id=j.id;
 else
 fee:=a[2]::integer;
 payload:=jsonb_build_object('company',p.company_name,'job_type','proposal_draft','plan',a[1],'setup_eur',fee,'monthly_eur',fee,'scope',a[4],'requires_approval',true,'verification_required',true,'send_enabled',false,'evidence','Datos internos del CRM; sin consulta externa.','generated_at',now(),'draft',format(E'Hola, equipo de %s:\n\nEn OfficeAI ofrecemos atención web y gestión de solicitudes. Para vuestro negocio proponemos: %s. Las solicitudes requieren revisión humana.\n\nPlan %s: %s € de alta y %s €/mes antes de impuestos; primera mensualidad prorrateada. Sin WhatsApp ni integraciones externas. Sujeto a disponibilidad y acuerdo.\n\n¿Os interesaría conocer la demostración?\n\nUn saludo,\nOfficeAI',p.company_name,a[4],a[1],fee,fee));
 update public.crm_research_jobs set status='completed',result=payload,error=null,updated_at=now() where id=j.id;
 n:=n+1;
 end if;
 end loop;
 return n;
end; $$;
revoke all on function private.officeai_process_internal_drafts() from public,anon,authenticated;
