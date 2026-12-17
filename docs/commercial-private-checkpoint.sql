-- Proposed SQL, not deployed. No public API grants or user impersonation.
begin;
create schema if not exists officeai_discovery_private;
revoke all on schema officeai_discovery_private from public, anon, authenticated;
create table if not exists officeai_discovery_private.checkpoints (
 organization_id uuid not null,
 source text not null,
 revision bigint not null default 0 check (revision >= 0),
 state jsonb not null default '{"offset":0,"processed":[]}'::jsonb,
 pending jsonb not null default '[]'::jsonb,
 updated_at timestamptz not null default now(),
 primary key (organization_id, source),
 check (jsonb_typeof(state) = 'object'),
 check (jsonb_typeof(pending) = 'array')
);
alter table officeai_discovery_private.checkpoints enable row level security;
revoke all on table officeai_discovery_private.checkpoints from public, anon, authenticated;
-- A future trusted worker must use a scoped identity and revision-checked atomic updates.
-- No worker grants, scheduler, CRM writes or external calls in this draft.
commit;
