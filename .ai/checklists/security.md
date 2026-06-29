# Security Checklist

Apply to any change touching input, output, auth, data, or external calls.
Backed by [security standards](../standards/security.md).

## Input
- [ ] All external input validated (type, range, length, format, allow-list).
- [ ] No injection sinks (SQL/NoSQL/command/template) — parameterized, not concatenated.
- [ ] File uploads / large payloads bounded and type-checked.

## Output
- [ ] Output encoded for its context (HTML/attr/URL/shell).
- [ ] No XSS sinks (raw HTML injection) without sanitization.

## AuthN / AuthZ
- [ ] Authentication enforced on protected operations (server-side).
- [ ] Authorization + object ownership checked (no IDOR).
- [ ] Least privilege for tokens, roles, service accounts.

## Secrets & transport
- [ ] No secrets in code, config, logs, or VCS.
- [ ] TLS in transit; sensitive data encrypted at rest.
- [ ] Inbound webhooks/callbacks signature-verified.

## Defaults
- [ ] Safe-by-default; features locked down unless explicitly opened.
- [ ] Generic external error messages; details only in server logs.
- [ ] New/updated dependencies reviewed for risk and license.
