import Fastify from "fastify";
import cors from "@fastify/cors";
import { randomBytes } from "node:crypto";
import { mkdirSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { analyzeSilenceRoute } from "./routes/analyzeSilence.js";
import { planBRollRoute } from "./routes/planBRoll.js";
import { higgsfieldRoute } from "./routes/higgsfield.js";
import { planMographRoute } from "./routes/planMograph.js";
import { renderMographRoute } from "./routes/renderMograph.js";

const PORT = Number(process.env.AUTOEDITAI_PORT ?? 7777);
const DATA_DIR = join(homedir(), "AutoEditAI");
if (!existsSync(DATA_DIR)) mkdirSync(DATA_DIR, { recursive: true });

const SESSION_FILE = join(DATA_DIR, ".session");
let sessionToken = "";
if (existsSync(SESSION_FILE)) {
  sessionToken = readFileSync(SESSION_FILE, "utf8").trim();
}
if (!sessionToken) {
  sessionToken = randomBytes(32).toString("hex");
  writeFileSync(SESSION_FILE, sessionToken, { mode: 0o600 });
}

const app = Fastify({ logger: true });

await app.register(cors, {
  origin: (origin, cb) => {
    if (!origin) return cb(null, true);
    if (origin.startsWith("http://127.0.0.1") || origin.startsWith("http://localhost")) {
      return cb(null, true);
    }
    cb(new Error("origin not allowed"), false);
  },
});

app.addHook("onRequest", async (req, reply) => {
  if (req.url === "/health") return;
  const auth = req.headers["authorization"];
  if (auth !== `Bearer ${sessionToken}`) {
    reply.code(401).send({ error: "unauthorized" });
  }
});

app.get("/health", async () => ({ ok: true, dataDir: DATA_DIR }));

await app.register(analyzeSilenceRoute);
await app.register(planBRollRoute);
await app.register(higgsfieldRoute);
await app.register(planMographRoute);
await app.register(renderMographRoute);

app.listen({ port: PORT, host: "127.0.0.1" }).then(() => {
  app.log.info(`AutoEditAI helper listening on http://127.0.0.1:${PORT}`);
  app.log.info(`Session token at ${SESSION_FILE} (panel reads this on startup)`);
});
