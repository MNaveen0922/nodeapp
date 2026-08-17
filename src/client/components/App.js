import React, { useState } from "react";

import Home from "./Home";
import Live from "./Live";

const styles = {
	nav: {
		display: "flex",
		gap: "12px",
		padding: "16px 24px",
		borderBottom: "1px solid #ddd",
		fontFamily: "sans-serif",
	},
	button: (active) => ({
		padding: "8px 14px",
		border: "none",
		borderRadius: "6px",
		cursor: "pointer",
		background: active ? "#2d6cdf" : "#eee",
		color: active ? "#fff" : "#333",
		fontWeight: 600,
	}),
	page: {
		padding: "24px",
		fontFamily: "sans-serif",
	},
};

export default function App() {
	const [tab, setTab] = useState("home");

	return (
		<div>
			<nav style={styles.nav}>
				<button style={styles.button(tab === "home")} onClick={() => setTab("home")}>
					Home (static)
				</button>
				<button style={styles.button(tab === "live")} onClick={() => setTab("live")}>
					Live (dynamic)
				</button>
			</nav>
			<div style={styles.page}>{tab === "home" ? <Home /> : <Live />}</div>
		</div>
	);
}
