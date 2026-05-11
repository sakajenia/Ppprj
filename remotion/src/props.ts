import { z } from "zod";

export const lowerThirdSchema = z.object({
  name: z.string().default(""),
  title: z.string().default(""),
  accentColor: z.string().default("#2680eb"),
  durationInFrames: z.number().int().positive().default(90),
});

export const calloutSchema = z.object({
  text: z.string().default(""),
  position: z.enum(["top", "bottom", "left", "right"]).default("top"),
  durationInFrames: z.number().int().positive().default(90),
});

export const animatedTextSchema = z.object({
  text: z.string().default(""),
  fontSize: z.number().positive().default(96),
  durationInFrames: z.number().int().positive().default(60),
});

export type LowerThirdProps = z.infer<typeof lowerThirdSchema>;
export type CalloutProps = z.infer<typeof calloutSchema>;
export type AnimatedTextProps = z.infer<typeof animatedTextSchema>;
