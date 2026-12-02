# Contributing to 2FA Manager

For bugs, include the steps to reproduce the problem, what you expected, what happened, and your browser version. For changes to behavior, open an issue to describe the use case before starting a large pull request.

Use dummy accounts and secrets in examples. Never include a real setup secret, provisioning URI, recovery code, or backup file in an issue or pull request.

## Local setup

Follow [Run locally](README.md#run-locally), then make a focused change on a branch.

```bash
pnpm test
pnpm check
pnpm build
```

For interface changes, check desktop and mobile widths and include screenshots using dummy accounts. For token generation or backup changes, add tests for the behavior you change.

Explain the problem your pull request solves and how you checked it. Keep unrelated formatting changes out of the diff.

## Where to start

- `src/routes/index.tsx` contains the account list, code display, token form, and landing overview.
- `src/routes/guide.tsx` and `src/routes/security.tsx` serve the SSR TOTP guide and security/FAQ pages.
- `src/lib/seo.ts` defines site metadata, canonical helpers, FAQs, and JSON-LD builders.
- `src/hooks/useTokenVault.ts` manages local storage, accounts, and backups.
- `src/lib/totp.ts` calculates codes and parses provisioning URIs.
- `src/lib/tokenAccounts.ts` handles account records and JSON imports.
- `src/styles.css` defines the interface styling.

This project is released under the [MIT License](LICENSE). By contributing, you agree that your contributions will be licensed under the same terms. For security issues, follow [SECURITY.md](SECURITY.md).
