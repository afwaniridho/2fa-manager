# Security Policy

## Storage and threat model

2FA Manager computes RFC 6238 TOTP codes locally in the browser using the Web Crypto API (`crypto.subtle`) and stores account entries in the browser's `localStorage` for the current origin.

Please keep the following trade-offs in mind:

- **Unencrypted local storage and backups:** Saved tokens in `localStorage` and exported JSON backups are not encrypted, and there is no master password or vault lock. Anyone with access to your browser profile or script execution on the same origin could read saved secrets.
- **No server-side token storage:** Token secrets are never sent to an application backend. The hosted site makes network requests only to load static application assets and Google Fonts.
- **Single-origin scope:** Accounts do not sync between devices or origins, and clearing browser site data removes saved accounts.

## Supported versions

Security fixes are applied to the latest state of the `main` branch and deployed to `https://2fa-manager.ridhoafwani.dev/`.

## Reporting a vulnerability

If you discover a security issue in 2FA Manager:

1. **Do not open a public issue** for unpatched security vulnerabilities.
2. Report it privately using [GitHub Security Advisories](https://github.com/afwaniridho/2fa-manager/security/advisories/new) on `afwaniridho/2fa-manager`.
3. Include clear reproduction steps, affected files or browser versions, and the potential impact.
4. **Never include real 2FA secrets, `otpauth://` provisioning URIs, recovery codes, or live JSON backups** in any report or screenshot. Use dummy secrets such as `JBSWY3DPEHPK3PXP`.
