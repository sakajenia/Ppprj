import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import type { CalloutProps } from "../props.js";

export function Callout({ text, position }: CalloutProps) {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 8, 75, 90], [0, 1, 1, 0], { extrapolateRight: "clamp" });

  const pos: Record<string, React.CSSProperties> = {
    top: { top: 80, left: "50%", transform: "translateX(-50%)" },
    bottom: { bottom: 80, left: "50%", transform: "translateX(-50%)" },
    left: { top: "50%", left: 80, transform: "translateY(-50%)" },
    right: { top: "50%", right: 80, transform: "translateY(-50%)" },
  };

  return (
    <AbsoluteFill style={{ backgroundColor: "rgba(0,0,0,0)" }}>
      <div
        style={{
          position: "absolute",
          ...pos[position],
          opacity,
          backgroundColor: "rgba(0,0,0,0.9)",
          color: "white",
          fontSize: 36,
          padding: "16px 32px",
          borderRadius: 8,
          fontFamily: "Inter, system-ui, sans-serif",
          maxWidth: "60%",
          textAlign: "center",
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
}
