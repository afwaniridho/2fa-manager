import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertTriangle, ArrowRight, BookOpen, ShieldAlert } from "lucide-react";
import { DocHeader } from "../components/DocHeader";
import { FaqAccordion } from "../components/FaqAccordion";
import { SiteFooter } from "../components/SiteFooter";
import {
	buildBreadcrumbSchema,
	buildFaqSchema,
	buildPageHead,
	HOME_FAQS,
	REPO_URL,
	SECURITY_EXTRA_FAQS,
} from "../lib/seo";

const ALL_SECURITY_FAQS = [...HOME_FAQS, ...SECURITY_EXTRA_FAQS];
const SECURITY_TITLE = "Security, Privacy & FAQ — 2FA Manager";
const SECURITY_DESCRIPTION =
	"Understand how 2FA Manager computes TOTP codes locally via Web Crypto, its unencrypted browser storage trade-offs, network requests, and supported capabilities.";

export const Route = createFileRoute("/security")({
	head: () =>
		buildPageHead({
			title: SECURITY_TITLE,
			description: SECURITY_DESCRIPTION,
			path: "/security",
			jsonLd: [
				buildFaqSchema(ALL_SECURITY_FAQS),
				buildBreadcrumbSchema([
					{ name: "Home", path: "/" },
					{ name: "Security & FAQ", path: "/security" },
				]),
			],
		}),
	component: SecurityPage,
});

function SecurityPage() {
	return (
		<div className="app-shell">
			<div className="doc-frame">
				<DocHeader currentPath="/security" />

				<main className="doc-main">
					<article className="doc-article">
						<header className="doc-intro">
							<p className="doc-eyebrow">
								<ShieldAlert className="size-3.5" aria-hidden="true" />
								<span>Security &amp; Privacy Model</span>
							</p>
							<h1>Security, Privacy &amp; Frequently Asked Questions</h1>
							<p className="doc-lead">
								A straightforward breakdown of how 2FA Manager handles your
								secrets, what stays in your browser, and the intentional limits
								you should know before storing live accounts.
							</p>
						</header>

						<section aria-labelledby="local-crypto">
							<h2 id="local-crypto">Local Web Crypto computation</h2>
							<p>
								2FA Manager has no user accounts, database, or backend API for
								tokens. When you add a Base32 secret or{" "}
								<code>otpauth://totp</code> URI, your browser computes HMAC
								digests directly through <code>window.crypto.subtle</code>.
								Token secrets are never transmitted to an application server.
							</p>
						</section>

						<section aria-labelledby="storage-tradeoffs">
							<h2 id="storage-tradeoffs">Storage trade-offs and limitations</h2>
							<div className="doc-callout">
								<AlertTriangle className="size-5 shrink-0" aria-hidden="true" />
								<div>
									<strong>
										Saved secrets and JSON backups are not encrypted.
									</strong>
									<p>
										There is no master password or vault lock. Anyone with
										access to your browser profile—or malicious script execution
										on the same origin—could read saved secrets from{" "}
										<code>localStorage</code>. Use a trusted device and store
										exported JSON backup files inside an encrypted container or
										password manager.
									</p>
								</div>
							</div>
							<ul className="doc-list">
								<li>
									<strong>Origin-scoped storage:</strong> Accounts belong only
									to the current browser profile and site address and do not
									sync between devices.
								</li>
								<li>
									<strong>Clearing site data deletes tokens:</strong> Export a
									JSON backup before clearing browser storage or moving to
									another domain.
								</li>
								<li>
									<strong>Network requests:</strong> The hosted site loads
									static application assets and Google Fonts over HTTPS. There
									are no ad trackers or analytics SDKs.
								</li>
							</ul>
						</section>

						<section aria-labelledby="compatibility-matrix">
							<h2 id="compatibility-matrix">
								Compatibility &amp; non-features
							</h2>
							<div className="doc-table-wrap">
								<table className="doc-table">
									<thead>
										<tr>
											<th>Capability</th>
											<th>Status in 2FA Manager</th>
										</tr>
									</thead>
									<tbody>
										<tr>
											<td>RFC 6238 TOTP generation</td>
											<td>Supported (SHA-1, SHA-256, SHA-512)</td>
										</tr>
										<tr>
											<td>Code length &amp; custom period</td>
											<td>Supported (6, 7, or 8 digits; 30s / 45s / 60s)</td>
										</tr>
										<tr>
											<td>Setup input</td>
											<td>Manual Base32 key or otpauth://totp URI</td>
										</tr>
										<tr>
											<td>Backups</td>
											<td>Unencrypted JSON export and import</td>
										</tr>
										<tr>
											<td>Camera QR scanning</td>
											<td>Not supported (use manual key or URI)</td>
										</tr>
										<tr>
											<td>Google Authenticator migration exports</td>
											<td>Not supported</td>
										</tr>
										<tr>
											<td>Offline service worker</td>
											<td>
												Not supported (works after load, not guaranteed if
												reopened offline)
											</td>
										</tr>
									</tbody>
								</table>
							</div>
						</section>

						<FaqAccordion
							items={ALL_SECURITY_FAQS}
							headingId="security-faq-heading"
							headingText="Frequently asked questions"
						/>

						<section aria-labelledby="report-vulnerability">
							<h2 id="report-vulnerability">Reporting a security issue</h2>
							<p>
								If you discover a vulnerability in 2FA Manager, please follow
								the private reporting instructions in{" "}
								<a
									href={`${REPO_URL}/blob/main/SECURITY.md`}
									target="_blank"
									rel="noreferrer"
								>
									SECURITY.md on GitHub
								</a>{" "}
								and never include real 2FA secrets, provisioning URIs, or backup
								files in reports.
							</p>
						</section>

						<aside className="doc-cta" aria-label="Next steps">
							<div className="doc-cta-copy">
								<h2>Ready to use or self-host?</h2>
								<p>
									Launch the browser authenticator or read the step-by-step user
									guide.
								</p>
							</div>
							<div className="doc-cta-actions">
								<Link to="/" className="primary-button">
									<span>Open 2FA Manager</span>
									<ArrowRight className="size-4" />
								</Link>
								<Link to="/guide" className="secondary-button">
									<BookOpen className="size-4" />
									<span>User Guide</span>
								</Link>
							</div>
						</aside>
					</article>
				</main>
			</div>

			<SiteFooter />
		</div>
	);
}
