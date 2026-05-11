import type { FastifyInstance } from "fastify";
import type { PlanMographRequest, PlanMographResponse } from "@autoeditai/shared";

export async function planMographRoute(app: FastifyInstance) {
  app.post<{ Body: PlanMographRequest; Reply: PlanMographResponse }>("/planMograph", async (req) => {
    // Phase 6: send transcript to Claude; return mograph plan items.
    app.log.info({ transcriptLen: req.body.transcript.segments.length }, "planMograph stub");
    return { items: [] };
  });
}
