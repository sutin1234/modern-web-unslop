# Security Audit

## Goal

Find security issues that are exploitable in the reviewed codebase and report
them with evidence, realistic impact, and proportionate remediation. Prefer
verified findings over speculation. A static review can show that specific
problems exist; it cannot prove that a system is free of vulnerabilities.

## Rules of engagement

- Audit only systems you are authorized to review.
- Stay read-only unless the user asks for fixes. Do not modify production data.
- Do not run destructive payloads, brute force, or live exploitation against
  production. Use local or staging environments with permission.
- Never copy real secrets, tokens, personal data, or customer records into the
  report. Redact values and describe where they were found.
- Do not install scanners, change infrastructure, or rotate credentials without
  approval.
- If a finding suggests an active compromise, say so plainly and recommend
  containment before deeper analysis.

## Scope and threat model

Before scanning, establish:

- **Assets:** accounts, sessions, payments, personal data, admin actions,
  internal services, build and deploy credentials.
- **Actors:** anonymous visitor, authenticated user, tenant member, admin,
  support staff, external service, malicious dependency.
- **Entry points:** routes, API endpoints, forms, file uploads, webhooks, OAuth
  callbacks, background jobs, CLI commands, headers, cookies, client storage.
- **Trust boundaries:** browser to server, server to database, service to
  service, tenant to tenant, build to runtime.
- **Data flows:** where untrusted input enters, how it is validated, and where
  it reaches a sink such as SQL, shell, filesystem, HTML, redirect, or outbound
  HTTP.

State clearly what is in scope and what was not reviewed.

## What to inspect

### Authentication and sessions

- Password hashing uses a current memory-hard algorithm with per-user salt.
- Login, reset, and MFA flows resist enumeration and replay.
- Sessions are regenerated on privilege change and invalidated on logout.
- Cookies set `HttpOnly`, `Secure`, and an appropriate `SameSite` value.
- JWTs verify signature and algorithm; reject `none` and unexpected algorithms.
- Tokens are stored where client scripts cannot read them when that risk
  matters, and refresh tokens rotate and can be revoked.
- Rate limits and lockouts exist for credential endpoints without enabling
  denial of service.

### Authorization

- Every server endpoint enforces authentication and authorization; UI-only
  checks are not a boundary.
- Object-level authorization is checked, not just route-level access (IDOR /
  BOLA).
- Tenant and ownership checks use server-derived identity, not client-supplied
  IDs.
- Admin, support, and internal endpoints are protected by the same or stronger
  checks.
- Mass assignment cannot set roles, ownership, prices, or status fields the
  caller should not control.
- GraphQL fields, mutations, and subscriptions enforce authorization per
  resolver, not only at the gateway.

### Input and output

- SQL and NoSQL queries use parameterization or safe query builders.
- Shell, process, and template execution never receive untrusted input.
- Server-side fetches validate destination schemes and hosts to prevent SSRF,
  including cloud metadata endpoints.
- Filesystem paths are resolved and confined; uploads are validated by content,
  size, and type, stored outside the web root, and never executed.
- HTML output is contextually escaped. Raw HTML sinks such as
  `dangerouslySetInnerHTML`, `v-html`, `{@html}`, and `innerHTML` are
  justified and sanitized.
- Redirects and forwards validate targets to prevent open redirect.
- Deserialization, archive extraction, and parsers are bounded and guarded
  against zip-slip, prototype pollution, and resource exhaustion.
- User input is validated at the boundary with a schema, not only in the UI.

### Secrets and configuration

- No credentials, private keys, or tokens are committed or shipped to clients.
- Client-exposed environment prefixes (for example `PUBLIC_`, `VITE_`,
  `NEXT_PUBLIC_`) contain only public values.
- Debug modes, stack traces, and verbose errors are disabled in production.
- Default accounts, sample data, and development backdoors are removed.
- CORS allows only required origins and methods, not wildcard with credentials.
- Security headers are deliberate: CSP, HSTS, frame protection, content-type
  options, and referrer policy.
- TLS is enforced; internal service calls are authenticated and encrypted where
  the threat model requires it.
- Private responses are not cached in shared caches or CDNs.

### Dependencies and supply chain

- The lockfile is committed and dependencies are pinned.
- The package manager's audit command and an external scanner are run against
  the actual lockfile; results are triaged, not ignored.
- Install scripts and native binaries from untrusted packages are reviewed or
  disabled where practical.
- Abandoned or typosquatted packages are identified.
- CI secrets are scoped, masked, and unavailable to pull requests from forks.
- Build artifacts and source maps do not expose secrets or internal paths.

### Data protection

- Sensitive data is encrypted in transit and at rest as required.
- Personal data is minimized, access-controlled, and retained only as long as
  needed.
- Logs, traces, and error reports exclude secrets, tokens, and personal data.
- Backups and exports have the same access controls as primary data.
- Cache keys and shared caches cannot leak one user's data to another.

### Business logic

- Prices, quantities, discounts, and totals are recomputed on the server.
- Race conditions cannot double-spend, duplicate orders, or bypass limits.
- Coupons, credits, and referrals have abuse controls and idempotency.
- Workflow steps cannot be skipped or replayed out of order.
- Enumeration of users, orders, or resources is limited where it matters.
- File and API operations have quotas and timeouts.

### Framework-specific boundaries

- Server-only modules cannot be imported into client bundles.
- Server Actions and Route Handlers perform their own authorization.
- Middleware and route guards are not the only protection for sensitive data.
- SSR and hydration do not expose server state, secrets, or internal errors.
- Framework caching does not serve authenticated or per-tenant content under a
  shared key.
- Client-side access control is treated as UX, never as security.

## Method

1. Map the attack surface from code: routes, handlers, server functions, jobs,
   webhooks, and third-party integrations.
2. Search for risky sinks and patterns, then trace whether untrusted input can
   reach them.
3. Verify that validation and authorization happen on the server at the correct
   boundary, not just in the UI.
4. Inspect configuration, environment handling, headers, cookies, and build
   output.
5. Run dependency and secret scans on the repository, then triage results
   manually.
6. Reproduce a suspected issue only in an authorized environment with a safe,
   minimal proof of concept.
7. Record the exact evidence: file, symbol, request path, and observed behavior
   with secrets redacted.

Do not report a finding as verified based only on a pattern match. Trace the
data flow or reproduce it.

## Risk rating

Rate each finding by impact and likelihood, then assign a severity. Include a
confidence value separately.

| Severity | Typical examples |
|---|---|
| **Critical** | Unauthenticated remote code execution, authentication bypass, mass exposure of sensitive data, production secret with broad access |
| **High** | Stored XSS, IDOR on sensitive records, privilege escalation, SQL injection, SSRF to internal metadata, payment tampering |
| **Medium** | CSRF on a sensitive action, limited information disclosure, missing rate limit with real abuse potential, permissive CORS with credentials |
| **Low** | Hardening gaps, verbose headers, minor enumeration, missing defense-in-depth control with no demonstrated exploit |

Adjust severity for real exposure: an issue behind authentication and network
restriction is usually less severe than the same issue on a public endpoint.
Mark confidence as **Verified**, **Suspected**, or **Recommendation**.

## Reporting

Use [templates/audit-report.md](../templates/audit-report.md) for the overall
report. For each security finding include:

- **Title** and a stable finding ID.
- **Severity** and **confidence**.
- **Location:** file, symbol, route, or configuration key.
- **Evidence:** the smallest safe excerpt or reproduction, with secrets and
  personal data redacted.
- **Attack scenario:** who can exploit it, from where, and under what
  preconditions.
- **Impact:** what the attacker gains and what the business loses.
- **Likelihood:** exposure, required access, and existing mitigations.
- **Recommendation:** the smallest fix that removes the root cause.
- **Verification:** the test or check that would prove the fix.
- **References:** CWE or OWASP category when useful.

Include a section for checks not performed and state that absence of findings
does not prove absence of vulnerabilities.

## Remediation priorities

1. **Contain:** rotate exposed secrets, disable vulnerable endpoints, revoke
   sessions, or block the attack path when the risk is active.
2. **Fix the root cause:** validate at the boundary, enforce authorization,
   parameterize queries, or remove the dangerous sink.
3. **Add a regression test** that fails if the issue returns.
4. **Prevent recurrence:** lint rules, CI scans, security headers, dependency
   policy, and review checklists.

## Review checklist

- [ ] Authorization is enforced server-side on every sensitive operation.
- [ ] Untrusted input is validated before reaching dangerous sinks.
- [ ] Secrets are absent from source, client bundles, logs, and reports.
- [ ] Session, cookie, and token handling is deliberate.
- [ ] CORS, CSP, and other headers are configured for the real deployment.
- [ ] Dependency and secret scans were actually run and triaged.
- [ ] Each finding has evidence, impact, and a proportionate fix.
- [ ] Verified, suspected, and untested areas are clearly separated.
- [ ] Real secrets and personal data are redacted from the report.
