# Security and privacy

This application runs locally for one user. Do not upload API keys, local data,
personal notes, browser exports or environment configuration to the repository.

AI credentials stay on the local server. Browser settings are not persisted.
Generation sends only the requested topic, retrieved public materials and the
non-personal exhibit template. Learning records are not part of AI requests.

The server validates Host, same-origin writes, a strict session cookie and a
CSRF token. Provider endpoints are configured by the local owner, not by the
model. Redirects are refused, responses and request bodies are bounded, and
generated strings are validated/escaped. AI output is data, never executable
code. These measures do not make this a production multi-user hosting service.

If you accidentally commit a real key, revoke it before trying to remove it
from Git history. Do not post it in an issue, screenshot or support log.
Report vulnerabilities privately to the repository maintainer through GitHub's
private reporting feature if enabled; never include live credentials.
