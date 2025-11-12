import express from "express";
const app = express();
app.get("/health", (_req, res) => res.json({ ok: true, svc: "orchestrator" }));
app.get("/", (_req, res) => res.send("orchestrator: hello 👋"));
app.listen(process.env.PORT || 8080, () => console.log("orchestrator up"));
