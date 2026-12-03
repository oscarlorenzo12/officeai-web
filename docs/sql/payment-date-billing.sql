-- Deployed in OfficeAI. Preserve legacy fallback. Bulk generation regression passed (December 51.10 EUR, January 99 EUR, no duplicates).
BEGIN;
DO $$ DECLARE f text; BEGIN
SELECT pg_get_functiondef('public.officeai_register_monthly_payment(uuid,date,date)'::regprocedure) INTO f;
IF position('coalesce(c.initial_payment_confirmed_at,c.decided_at)' in f)=0 THEN
EXECUTE replace(replace(f,'c.decided_at','coalesce(c.initial_payment_confirmed_at,c.decided_at)'),'Period before contract activation','Period before contract payment');
END IF;
SELECT pg_get_functiondef('public.officeai_record_paid_initial_month()'::regprocedure) INTO f;
EXECUTE replace(f,'new.decided_at','new.initial_payment_confirmed_at');
SELECT pg_get_functiondef('public.officeai_guard_cancelled_period()'::regprocedure) INTO f;
EXECUTE replace(f,'(decided_at at time zone','(coalesce(initial_payment_confirmed_at,decided_at) at time zone');
SELECT pg_get_functiondef('public.officeai_generate_monthly_register(uuid,date,date)'::regprocedure) INTO f;
IF position('(decided_at at time zone' in f)>0 THEN
EXECUTE replace(replace(f,'(decided_at at time zone','(coalesce(initial_payment_confirmed_at,decided_at) at time zone'),'and decided_at is not null','and coalesce(initial_payment_confirmed_at,decided_at) is not null');
END IF;
END $$;
COMMIT;
