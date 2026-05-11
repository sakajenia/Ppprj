import type { FastifyInstance } from "fastify";
import type { PlanBRollRequest, PlanBRollResponse } from "@autoeditai/shared";

export async function planBRollRoute(app: FastifyInstance) {
  app.post<{ Body: PlanBRollRequest; Reply: PlanBRollResponse }>("/planBRoll", async (req) => {
    // Phase 5: send transcript to Claude with PLANNER_SYSTEM_PROMPT cached; expect JSON plan back.
    // For Phase 0 scaffold we return an empty plan + a friendly message.
    app.log.info({ transcriptLen: req.body.transcript.segments.length }, "planBRoll stub");
    return { items: [] };
  });
}
