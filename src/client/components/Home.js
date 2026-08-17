import React from "react";

export default function Home() {
	return (
		<div>
			<h1>Welcome to My Project</h1>
			<p>
				This page is <strong>static</strong> — the content below is baked into the
				JavaScript bundle at build time (<code>npm run build</code>) and never
				changes unless you edit the code and rebuild.
			</p>
			<ul>
				<li>Deployed via GitHub → systemd → Nginx</li>
				<li>Node.js/Express serves this bundle</li>
				<li>React renders this component client-side</li>
			</ul>
		</div>
	);
}
