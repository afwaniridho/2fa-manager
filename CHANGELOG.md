# Changelog

All notable changes to 2FA Manager are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [1.0.0] - 2026-12-02

### Added
- Browser-based RFC 6238 TOTP code generation via the Web Crypto API (`crypto.subtle`) supporting SHA-1, SHA-256, and SHA-512, 6–8 digits, and custom refresh periods.
- Manual Base32 secret entry, `otpauth://totp` URI quick import, issuer presets, and one-click code copy.
- Account search with `/` and `Cmd/Ctrl+K` keyboard shortcuts, delete confirmation with undo toast, and unencrypted JSON backup export/import.
- Responsive desktop, tablet, and mobile layouts deployed on Cloudflare Workers.
- Dedicated SSR `/guide` and `/security` pages, JSON-LD structured data, Open Graph preview (`public/og-image.png`), custom brand icons, `sitemap.xml`, and `llms.txt`.
- MIT License, `SECURITY.md`, GitHub Actions CI workflow, and issue/PR templates.
