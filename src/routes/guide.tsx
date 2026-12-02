import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertTriangle, ArrowRight, BookOpen, ShieldCheck } from "lucide-react";
import { DocHeader } from "../components/DocHeader";
import { SiteFooter } from "../components/SiteFooter";
import {
	buildBreadcrumbSchema,
	buildPageHead,
	buildTechArticleSchema,
	REPO_URL,
} from "../lib/seo";

const GUIDE_TITLE = "How to Use 2FA Manager — User Guide & TOTP Setup";
const GUIDE_DESCRIPTION =
	"Step-by-step guide to using 2FA Manager in your browser: add accounts with a manual Base32 setup key or otpauth:// URI, search and organize large vaults, back up tokens to JSON, and troubleshoot rejected codes.";

export const Route = createFileRoute("/guide")({
	head: () =>
		buildPageHead({
			title: GUIDE_TITLE,
			description: GUIDE_DESCRIPTION,
			path: "/guide",
			ogType: "article",
			jsonLd: [
				buildTechArticleSchema({
					headline: "How to Use 2FA Manager",
					description: GUIDE_DESCRIPTION,
					path: "/guide",
				}),
				buildBreadcrumbSchema([
					{ name: "Home", path: "/" },
					{ name: "User Guide", path: "/guide" },
				]),
			],
		}),
	component: GuidePage,
});

function GuidePage() {
	return (
		<div className="app-shell">
			<div className="doc-frame">
				<DocHeader currentPath="/guide" />

				<main className="doc-main">
					<article className="doc-article">
						<header className="doc-intro">
							<p className="doc-eyebrow">
								<BookOpen className="size-3.5" aria-hidden="true" />
								<span>User Guide</span>
							</p>
							<h1>How to Use 2FA Manager</h1>
							<p className="doc-lead">
								A practical walkthrough for adding two-factor authentication
								accounts with a manual setup key, copying codes quickly,
								managing large vaults, and backing up your tokens safely.
							</p>
						</header>

						<section aria-labelledby="quick-start-manual">
							<h2 id="quick-start-manual">
								Quick start: Add an account with Manual setup
							</h2>
							<p>
								2FA Manager does not scan QR codes with a camera. When a service
								like GitHub, Google, AWS, Cloudflare, or Discord shows a QR code
								during 2FA setup, look directly below or beside the QR code for
								a link labeled{" "}
								<em>&ldquo;Can&apos;t scan the QR code?&rdquo;</em>,{" "}
								<em>&ldquo;Enter a setup key&rdquo;</em>, or{" "}
								<em>&ldquo;Set up manually&rdquo;</em> to reveal the Base32
								secret key.
							</p>
							<ol className="doc-list">
								<li>
									Open <Link to="/">2FA Manager</Link>. On mobile, tap{" "}
									<strong>Add</strong> in the bottom navigation bar.
								</li>
								<li>
									In the <strong>Add Token</strong> panel, select{" "}
									<strong>Manual setup</strong>.
								</li>
								<li>
									Pick a <strong>Popular issuer</strong> chip (for example,
									GitHub, Google, or AWS), or type the <strong>Issuer</strong>{" "}
									and <strong>Account name</strong> yourself.
								</li>
								<li>
									Paste the setup key from the service into{" "}
									<strong>Base32 Secret</strong>. You can toggle the eye icon to
									check what you pasted. Leave{" "}
									<strong>Custom token parameters</strong> alone unless the
									service specifically requires a non-standard period, digit
									count, or hash algorithm.
								</li>
								<li>
									Click <strong>Save token</strong>.
								</li>
								<li>
									Click <strong>Copy code</strong> on the newly generated
									6-digit code and paste it back into the service to confirm 2FA
									setup.
								</li>
								<li>
									Save the service&apos;s one-time{" "}
									<strong>recovery codes</strong> somewhere safe outside your
									browser.
								</li>
							</ol>

							<div className="doc-callout">
								<AlertTriangle className="size-5 shrink-0" aria-hidden="true" />
								<div>
									<strong>
										Always use the secret provided by the service.
									</strong>
									<p>
										The <em>Generate secret</em> button in Manual setup creates
										a new random Base32 key for testing or building your own
										TOTP integration—it does not connect to an existing
										third-party account.
									</p>
								</div>
							</div>
						</section>

						<section aria-labelledby="uri-import">
							<h2 id="uri-import">
								Alternative: Adding from an <code>otpauth://</code> URI
							</h2>
							<p>
								If you already have a provisioning URI (for example, exported
								from another tool or decoded from a QR image), switch to the{" "}
								<strong>URI / Quick import</strong> tab in the{" "}
								<strong>Add Token</strong> panel and paste the full{" "}
								<code>otpauth://totp/...</code> string.
							</p>
							<p>
								When the URI is valid, a{" "}
								<strong>Detected: Issuer (account)</strong> preview pill appears
								below the text box so you can verify the account details before
								clicking <strong>Save token</strong>.
							</p>
						</section>

						<section aria-labelledby="everyday-workflows">
							<h2 id="everyday-workflows">
								Everyday workflows: Copying, searching &amp; large vaults
							</h2>
							<ul className="doc-list">
								<li>
									<strong>One-click copy:</strong> Click the large code digits,
									the <strong>Copy code</strong> button, or the quick-copy code
									chip right inside any row in the Vault.
								</li>
								<li>
									<strong>Search &amp; keyboard shortcuts:</strong> Press{" "}
									<kbd>/</kbd> or <kbd>⌘K</kbd> (<kbd>Ctrl+K</kbd> on Windows
									and Linux) to focus search, <kbd>↑</kbd> / <kbd>↓</kbd> to
									move between matching accounts, and <kbd>Esc</kbd> to clear
									the search or dismiss delete confirmation.
								</li>
								<li>
									<strong>Managing 20+ accounts on desktop:</strong> Use the{" "}
									<strong>Compact list</strong> button in the Vault header to
									fit more rows at once, or switch to <strong>Grid view</strong>{" "}
									to scan and copy across all accounts in a multi-column layout.
									Clicking any account in Grid view jumps back to Split view
									with that token selected.
								</li>
								<li>
									<strong>Copy an existing token&apos;s URI:</strong> Open the{" "}
									<strong>Provisioning URI</strong> disclosure below the active
									code to inspect or copy that account&apos;s{" "}
									<code>otpauth://totp</code> URI.
								</li>
								<li>
									<strong>Deleting safely:</strong> Click the trash icon and
									confirm deletion. If you delete the wrong token, click{" "}
									<strong>Undo</strong> in the toast banner to restore it.
								</li>
							</ul>
						</section>

						<section aria-labelledby="backups-and-browsers">
							<h2 id="backups-and-browsers">
								Backing up and moving to another browser
							</h2>
							<p>
								Accounts are saved in your browser&apos;s{" "}
								<code>localStorage</code> for this exact site address and do not
								sync across devices. Clearing site data removes your saved
								accounts.
							</p>
							<ol className="doc-list">
								<li>
									Click <strong>Export</strong> in the top bar to download a
									JSON backup file of your saved accounts.
								</li>
								<li>
									Store that file inside an encrypted password manager or
									encrypted disk—exported JSON files contain unencrypted
									secrets.
								</li>
								<li>
									On a new browser or profile, click <strong>Import</strong> and
									select the JSON file to merge your tokens back in.
								</li>
							</ol>
						</section>

						<section aria-labelledby="troubleshooting">
							<h2 id="troubleshooting">Troubleshooting rejected codes</h2>
							<ul className="doc-list">
								<li>
									<strong>Check your device clock:</strong> TOTP codes depend on
									accurate UTC time. Even a 30- to 60-second drift on your OS
									clock causes codes to fail. Enable automatic date &amp; time
									synchronization in your system settings.
								</li>
								<li>
									<strong>Check algorithm, digits, and period:</strong> Most
									services use SHA-1, 6 digits, and a 30-second interval, while
									some enterprise providers require SHA-256, 8 digits, or 60
									seconds.
								</li>
								<li>
									<strong>Watch the countdown ring:</strong> If fewer than 5
									seconds remain, wait for the timer to reset to a fresh code
									before pasting into the service.
								</li>
							</ul>
						</section>

						<section aria-labelledby="technical-reference">
							<h2 id="technical-reference">
								Technical reference: RFC 6238 TOTP &amp; <code>otpauth://</code>{" "}
								format
							</h2>
							<p>
								For developers and self-hosters: 2FA Manager implements{" "}
								<a
									href="https://www.rfc-editor.org/rfc/rfc6238"
									target="_blank"
									rel="noreferrer"
								>
									RFC 6238
								</a>{" "}
								locally using the browser&apos;s Web Crypto API (
								<code>crypto.subtle</code>), deriving HMAC-SHA-1, HMAC-SHA-256,
								or HMAC-SHA-512 codes from the shared Base32 secret and current
								Unix time step.
							</p>

							<figure className="doc-figure">
								<figcaption id="otpauth-example-caption">
									Example <code>otpauth://totp</code> URI (dummy secret only):
								</figcaption>
								<pre className="doc-code-block">
									<code>
										otpauth://totp/GitHub:dev%40example.com?secret=JBSWY3DPEHPK3PXP&amp;issuer=GitHub&amp;algorithm=SHA1&amp;digits=6&amp;period=30
									</code>
								</pre>
							</figure>

							<div className="doc-table-wrap">
								<table className="doc-table">
									<thead>
										<tr>
											<th>Parameter</th>
											<th>Default</th>
											<th>Purpose</th>
										</tr>
									</thead>
									<tbody>
										<tr>
											<td>
												<code>secret</code>
											</td>
											<td>Required</td>
											<td>
												Base32-encoded shared key provided by the service.
											</td>
										</tr>
										<tr>
											<td>
												<code>issuer</code>
											</td>
											<td>Label prefix</td>
											<td>
												Service or organization name (for example, GitHub or
												AWS).
											</td>
										</tr>
										<tr>
											<td>
												<code>algorithm</code>
											</td>
											<td>
												<code>SHA1</code>
											</td>
											<td>
												Hash function: <code>SHA1</code>, <code>SHA256</code>,
												or <code>SHA512</code>.
											</td>
										</tr>
										<tr>
											<td>
												<code>digits</code>
											</td>
											<td>
												<code>6</code>
											</td>
											<td>
												Verification code length: <code>6</code>, <code>7</code>
												, or <code>8</code> digits.
											</td>
										</tr>
										<tr>
											<td>
												<code>period</code>
											</td>
											<td>
												<code>30</code>
											</td>
											<td>
												Time step in seconds before the code rotates (30s, 45s,
												or 60s).
											</td>
										</tr>
									</tbody>
								</table>
							</div>

							<p>
								2FA Manager is MIT open-source and can be run locally or
								deployed to Cloudflare Workers from the{" "}
								<a href={REPO_URL} target="_blank" rel="noreferrer">
									GitHub repository
								</a>
								.
							</p>
						</section>

						<aside className="doc-cta" aria-label="Next steps">
							<div className="doc-cta-copy">
								<h2>Ready to add your first account?</h2>
								<p>
									Open the authenticator workspace or review how browser storage
									and privacy work.
								</p>
							</div>
							<div className="doc-cta-actions">
								<Link to="/" className="primary-button">
									<span>Open 2FA Manager</span>
									<ArrowRight className="size-4" />
								</Link>
								<Link to="/security" className="secondary-button">
									<ShieldCheck className="size-4" />
									<span>Security &amp; FAQ</span>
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
