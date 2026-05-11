import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import type { LowerThirdProps } from "../props.js";

export function LowerThird({ name, title, accentColor }: LowerThirdProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 16 } });
  const translateX = interpolate(enter, [0, 1], [-400, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: "rgba(0,0,0,0)" }}>
      <div
        style={{
          position: "absolute",
          left: 80,
          bottom: 100,
          transform: `translateX(${translateX}px)`,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            backgroundColor: accentColor,
            padding: "12px 24px",
            color: "white",
            fontSize: 48,
            fontWeight: 700,
            fontFamily: "Inter, system-ui, sans-serif",
          }}
        >
          {name}
        </div>
        <div
          style={{
            backgroundColor: "rgba(0,0,0,0.85)",
            padding: "8px 24px",
            color: "white",
            fontSize: 24,
            fontFamily: "Inter, system-ui, sans-serif",
          }}
        >
          {title}
        </div>
      </div>
    </AbsoluteFill>
  );
}
