# Jenkins notes

This job expects:

- Docker available on the agent (pipeline uses the official Playwright image)
- HTML Publisher plugin
- JUnit plugin
- AnsiColor plugin (optional, just makes logs readable)

If you cannot use Docker, switch the agent to a Node 20 box and add a stage:

```
npx playwright install --with-deps chromium
```

Credentials for the public demo (`admin` / `password`) are already documented in `.env.example`. For a private AUT, move `ADMIN_USER` / `ADMIN_PASSWORD` into a Jenkins credential binding instead of `environment {}`.
