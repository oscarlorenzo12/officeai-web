# Commercial decision guard

Applied in Supabase on 2026-11-30 as `officeai_platform_commercial_decision_guard`.

Both `officeai_quotes` and `officeai_service_contracts` have enabled BEFORE UPDATE OF status triggers. Pending/draft transitions to approved, rejected, active or cancelled require a non-null auth.uid() and administrator in JWT app_metadata.officeai_platform_role. Existing organization permissions and acceptance guards remain in force.

## Verification
A temporary table using the same trigger function was tested with simulated JWT claims: two unauthorized transitions (including user_metadata administrator spoofing) were blocked; two administrator transitions succeeded. The temporary table was dropped. No production commercial records were changed. This is an isolated trigger test, not a browser or full production workflow test.

## Remaining checks
Verify authenticated panel behavior for platform administrator and client roles, and verify rejection/cancellation transitions. No external messages or paid services are required.
