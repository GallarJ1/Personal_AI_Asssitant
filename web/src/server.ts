import express from "express";
const app = express();
app.get("/health", (_req, res) => res.json({ ok: true, svc: "web" }));
app.get("/", (_req, res) => res.send("<h1>web: hello 👋</h1>"));
app.listen(process.env.PORT || 8080, () => console.log("web up"));