const express = require("express");
const path = require("path");

const PORT = process.env.PORT || 3000;
const STATIC_ASSETS_PATH = path.resolve(`${__dirname}/../../static`);

const app = express();

// --- In-memory "dynamic" state (resets on restart; swap for a DB later) ---
let visitCount = 0;

// --- Dynamic API routes -----------------------------------------------
app.get("/api/time", (request, response) => {
	response.json({ serverTime: new Date().toISOString() });
});

app.get("/api/stats", (request, response) => {
	visitCount += 1;
	response.json({
		visitCount,
		uptimeSeconds: Math.floor(process.uptime()),
	});
});

// --- Static front end assets (built by webpack into /static) ----------
app.use("/static", express.static(STATIC_ASSETS_PATH));

// --- Single-page app entry point ---------------------------------------
app.get("*", (request, response) => {
	response.send(`
<!DOCTYPE html>
<html>
	<head>
		<title>Example App</title>
		<meta charset="utf-8" />
		<meta name="viewport" content="width=device-width, initial-scale=1" />
	</head>
	<body>
		<div id="container"></div>
		<script src="/static/bundle.js"></script>
	</body>
</html>
	`);
});

app.listen(PORT, () =>
	console.log(`Example app listening on port ${PORT}.\n\nLoad it in your browser at http://localhost:${PORT}`)
);
