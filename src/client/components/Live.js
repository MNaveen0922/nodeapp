import React, { useEffect, useState } from "react";

export default function Live() {
	const [stats, setStats] = useState(null);
	const [error, setError] = useState(null);

	useEffect(() => {
		let cancelled = false;

		async function fetchStats() {
			try {
				const [timeRes, statsRes] = await Promise.all([
					fetch("/api/time"),
					fetch("/api/stats"),
				]);
				const time = await timeRes.json();
				const stats = await statsRes.json();
				if (!cancelled) {
					setStats({ ...time, ...stats });
					setError(null);
				}
			} catch (err) {
				if (!cancelled) setError("Could not reach the API.");
			}
		}

		fetchStats();
		const interval = setInterval(fetchStats, 3000);

		return () => {
			cancelled = true;
			clearInterval(interval);
		};
	}, []);

	return (
		<div>
			<h1>Live Data</h1>
			<p>
				This page is <strong>dynamic</strong> — it calls the Express backend's{" "}
				<code>/api/time</code> and <code>/api/stats</code> routes every 3 seconds
				and re-renders with fresh data. Nothing here is baked into the bundle.
			</p>
			{error && <p style={{ color: "crimson" }}>{error}</p>}
			{stats ? (
				<ul>
					<li>Server time: {stats.serverTime}</li>
					<li>Visit count (since server restart): {stats.visitCount}</li>
					<li>Server uptime: {stats.uptimeSeconds}s</li>
				</ul>
			) : (
				<p>Loading...</p>
			)}
		</div>
	);
}
