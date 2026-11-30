# Reception decision authorization

Supabase migration `officeai_reception_admin_update_policy` restricts UPDATE of `service_intake_requests` to authenticated organization members with `app_metadata.officeai_platform_role = administrator`. Existing SELECT policies remain unchanged.

Verified with transactional fixtures and simulated JWT claims under the authenticated database role: client update affected zero rows even with spoofed user_metadata administrator; administrator update affected exactly one row. Both fixtures were rolled back and absence verified. This is a database authorization test, not a browser test.

Public intake tests also verified invalid input rejection, unavailable service rejection, valid pending intake, deduplication and rollback. No public service was activated persistently. Browser end-to-end validation remains pending.
