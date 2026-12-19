# Commercial worker: unattended processing

Current worker v13 requires an authenticated organization owner/admin. Keep that endpoint unchanged. pg_cron is installed; pg_net is not installed. The internal scheduler is enabled as documented below.

Proposed internal scheduler: process only explicitly queued proposal_draft jobs, at most ten per run, scoped to the authorized organization; verify the recorded creator remains an owner/admin; claim queued rows atomically with FOR UPDATE SKIP LOCKED; produce internal drafts only; preserve existing tariffs and reject missing or malformed proposals. Do not impersonate a user or expose a service key. Use a private database routine with no public/anon/authenticated execute grants, and a dedicated scheduled job. Test with rollback and compare output to worker v13 before enabling. No web research, mail sending, payments or public intake in this scheduler.

Activation gate: verify authenticated bulk queue and worker output first; review database privileges, job cancellation and retry behavior; explicitly enable only internal draft processing. External integrations and commercial launch remain separate gates.

## Activation evidence — 2026-12-14
Private processor installed; anon/authenticated execute revoked. Rollback test with eleven CRM prospects produced ten safe completed drafts, one queued, zero failed. Cron job 3 `officeai-internal-proposal-drafts` active every ten minutes; first run 04:20 UTC succeeded. Production queue still empty; authenticated administrator must enqueue the initial prospects. No external communications enabled.

## Gmail integration gate
Use a separate server-side OAuth integration for the OfficeAI mailbox; ChatGPT connector access is not application authorization. Start with draft-only capability, no automatic sending. Keep tokens out of Git and browser storage, restrict access to authorized administrators, and verify consent, revocation and applicable provider terms. External commercial outreach requires a documented lawful channel and explicit launch approval. OAuth authorization and encrypted storage were verified on 2026-12-14; see [commercial-gmail-setup.md](commercial-gmail-setup.md). The draft-test v1 endpoint is deployed with JWT verification and a one-time reservation; authenticated execution and general proposal-to-Gmail integration remain unverified. Do not retry an uncertain draft creation automatically. No send route or external outreach is authorized.

## Discovery integration — 2026-12-17
Private checkpoint schema deployed; public, anon and authenticated access revoked. Database runner and qualification/import preview passed mocked CI tests (runs 50129053017 and 50130425305). Independent evidence acquisition, scoped runtime identity, real database execution and CRM insertion remain blocked or unverified. Do not mark census-only records qualified. No production discovery scheduler enabled. Existing internal proposal scheduler remains separate. Authenticated admin queue and Gmail draft test remain required.

## Gmail reconciliation — 2026-12-18
Authenticated first test reached token renewal and reservation but recorded uncertain with no draft ID. OfficeAI mailbox draft listing returned zero drafts twice. Diagnostics v2 deployed with JWT verification; logs contain only HTTP status or fixed transport/missing-ID markers. Private backup commit 2ad84ec9d3f8a365fe65dcc1b095218ea6d8de52. History table RLS enabled, anon/authenticated grants revoked. First attempt archived atomically; one history row, zero active rows. Second test requires existing authenticated administrator session. No send route enabled. Do not retry automatically.

## Gmail draft acceptance — 2026-12-19
Owner enabled Gmail API and granted compose permission; authenticated UI reported successful internal draft creation. Independent OfficeAI mailbox listing confirmed exactly one recipientless internal test draft, with DRAFT label and no recipients. Draft-only acceptance passed; do not repeat or send the test. General proposal-to-Gmail integration, reply access, discovery and launch approval remain separate pending gates. No production sending authorized.
