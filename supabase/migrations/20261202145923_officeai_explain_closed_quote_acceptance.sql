CREATE OR REPLACE FUNCTION public.officeai_record_quote_acceptance(p_id uuid, p_reference text)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare q public.officeai_quotes%rowtype;
begin
 if auth.uid() is null or coalesce(auth.jwt()->'app_metadata'->>'officeai_platform_role','') <> 'administrator' then raise exception 'OfficeAI administrator required' using errcode='42501'; end if;
 select * into q from public.officeai_quotes where id=p_id for update;
 if not found or auth.uid() is null or not exists(select 1 from public.organization_members where organization_id=q.organization_id and user_id=auth.uid() and role in ('owner','admin')) then
  raise exception 'Presupuesto no accesible' using errcode='42501';
 end if;
 if q.status<>'approved' or q.setup_eur is null or q.monthly_eur is null then raise exception 'Presupuesto no preparado'; end if;
 if q.followup_closed_at is not null then
  raise exception 'El seguimiento está cerrado. Reactiva el presupuesto si está pausado antes de registrar la aceptación';
 end if;
 if q.customer_accepted_at is not null then return q.id; end if;
 if p_reference is null or length(btrim(p_reference)) not between 1 and 500 then raise exception 'Referencia de aceptación obligatoria'; end if;
 update public.officeai_quotes set customer_accepted_at=now(),customer_acceptance_recorded_by=auth.uid(),customer_acceptance_reference=btrim(p_reference) where id=q.id;
 return q.id;
end $function$;
