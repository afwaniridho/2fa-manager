import { Link } from "@tanstack/react-router";
import { LICENSE_URL, REPO_URL } from "../lib/seo";

export function SiteFooter() {
	return (
		<footer className="app-footer">
			<div className="footer-content">
				<div className="footer-col">
					<h2 className="footer-heading">Stored in your browser</h2>
					<p>
						Codes are calculated locally with the Web Crypto API. Saved secrets
						and JSON backups are not encrypted. Use a trusted device and protect
						your backup files.
					</p>
				</div>

				<div className="footer-col">
					<h2 className="footer-heading">Guides &amp; Resources</h2>
					<nav className="footer-links" aria-label="Footer navigation">
						<Link to="/" className="footer-link">
							Authenticator App
						</Link>
						<Link to="/guide" className="footer-link">
							User Guide
						</Link>
						<Link to="/security" className="footer-link">
							Security, Privacy &amp; FAQ
						</Link>
						<a
							href={REPO_URL}
							target="_blank"
							rel="noreferrer"
							className="footer-link"
						>
							Source on GitHub
						</a>
						<a
							href={LICENSE_URL}
							target="_blank"
							rel="noreferrer"
							className="footer-link"
						>
							MIT License
						</a>
					</nav>
				</div>

				<div className="footer-col">
					<h2 className="footer-heading">Shortcuts &amp; Standards</h2>
					<div className="footer-key-list">
						<div className="footer-key-row">
							<kbd className="footer-kbd">/</kbd>
							<span>Focus token search</span>
						</div>
						<div className="footer-key-row">
							<kbd className="footer-kbd">Esc</kbd>
							<span>Clear search / dismiss</span>
						</div>
						<div className="footer-key-row">
							<kbd className="footer-kbd">⌘K</kbd>
							<span>Quick search</span>
						</div>
					</div>
					<p className="footer-standards-note">
						RFC 6238 TOTP · SHA-1 / SHA-256 / SHA-512
					</p>
				</div>
			</div>
		</footer>
	);
}
