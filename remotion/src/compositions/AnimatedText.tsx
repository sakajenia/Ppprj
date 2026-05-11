import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import type { AnimatedTextProps } from "../props.js";

export function AnimatedText({ text, fontSize }: AnimatedTextProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scale = spring({ frame, fps, config: { damping: 12 } });
  const opacity = interpolate(frame, [0, 6], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "rgba(0,0,0,0)" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${scale})`,
          opacity,
        }}
      >
        <div
          style={{
            color: "white",
            fontSize,
            fontWeight: 900,
            fontFamily: "Inter, system-ui, sans-serif",
            textShadow: "0 6px 18px rgba(0,0,0,0.7)",
            textAlign: "center",
            padding: "0 60px",
          }}
        >
          {text}
        </div>
      </div>
    </AbsoluteFill>
  );
}
