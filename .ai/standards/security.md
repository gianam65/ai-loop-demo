# Security Standards

Baseline security rules for every change. Security is a gate in
[Self Review](../workflows/10-self-review.md) and the
[Security checklist](../checklists/security.md), not an afterthought.

## Input validation

- Validate every external input: type, range, length, format, allow-list.
- Reject by default; accept only what is explicitly permitted.
- Treat all client data as hostile, including IDs, headers, and file uploads.
- Guard against injection (SQL/NoSQL/command/template) via parameterization, never
  string concatenation.

## Output sanitization

- Encode/escape output for its context (HTML, attribute, URL, shell, SQL).
- Prevent XSS: escape on render; avoid `dangerouslySetInnerHTML`/raw HTML sinks.
- Set safe response headers (CSP, no-sniff, frame options) where applicable.

## Permission checks

- Enforce authentication and authorization on **every** protected operation,
  server-side. The UI hiding a button is not access control.
- Check object-level ownership (no IDOR): the caller may act on *this* resource.
- Default deny; least privilege for tokens, roles, and service accounts.

## Secret management

- No secrets in code, configs, logs, or version control. Use a secrets manager / env.
- Rotate credentials; scope tokens narrowly; short lifetimes.
- Never log secrets, tokens, or full PII.

## Secure defaults

- Encryption in transit (TLS) and at rest for sensitive data.
- Safe defaults: features ship locked down, opened deliberately.
- Verify webhooks/callbacks (HMAC/signature) before trusting them.
- Keep dependencies current; review new dependencies for risk and license.
- Generic error messages externally; detailed diagnostics only in server logs.

## Review smells

- Authorization checked only on the client.
- A resource fetched by client-supplied ID without an ownership check.
- A secret or token in code, config, or a log line.
- Unvalidated input flowing into a query, command, or template.
- An unverified inbound webhook treated as trusted.

See also: [Backend](backend.md) · [Frontend](frontend.md) · [Architecture](architecture.md).
