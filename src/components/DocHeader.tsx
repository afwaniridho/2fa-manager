import { Link } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { REPO_URL } from "../lib/seo";

type DocHeaderProps = {
	currentPath: "/guide" | "/security";
};

export function DocHeader({ currentPath }: DocHeaderProps) {
	return (
		<header className="app-header doc-header">
			<Link to="/" className="brand-lockup brand-link">
				<div className="brand-mark" aria-hidden="true">
					<ShieldCheck className="size-6" />
				</div>
				<div className="brand-text">
					<span className="brand-title">2FA Manager</span>
					<div className="brand-badge-row">
						<span className="secure-badge">
							<span className="secure-dot" />
							Browser TOTP authenticator
						</span>
					</div>
				</div>
			</Link>

			<nav className="header-nav" aria-label="Primary navigation">
				<Link to="/" className="header-nav-link">
					Authenticator
				</Link>
				<Link
					to="/guide"
					className={`header-nav-link ${currentPath === "/guide" ? "header-nav-link-active" : ""}`}
					aria-current={currentPath === "/guide" ? "page" : undefined}
				>
					Guide
				</Link>
				<Link
					to="/security"
					className={`header-nav-link ${currentPath === "/security" ? "header-nav-link-active" : ""}`}
					aria-current={currentPath === "/security" ? "page" : undefined}
				>
					Security &amp; FAQ
				</Link>
				<a
					href={REPO_URL}
					target="_blank"
					rel="noreferrer"
					className="header-nav-link"
				>
					GitHub
				</a>
			</nav>
		</header>
	);
}
