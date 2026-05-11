import { Composition, registerRoot } from "remotion";
import { LowerThird } from "./compositions/LowerThird.js";
import { Callout } from "./compositions/Callout.js";
import { AnimatedText } from "./compositions/AnimatedText.js";
import { lowerThirdSchema, calloutSchema, animatedTextSchema } from "./props.js";

const FPS = 30;
const WIDTH = 1920;
const HEIGHT = 1080;

function RemotionRoot() {
  return (
    <>
      <Composition
        id="LowerThird"
        component={LowerThird}
        durationInFrames={90}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        schema={lowerThirdSchema}
        defaultProps={{
          name: "Speaker Name",
          title: "Role / Title",
          accentColor: "#2680eb",
          durationInFrames: 90,
        }}
      />
      <Composition
        id="Callout"
        component={Callout}
        durationInFrames={90}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        schema={calloutSchema}
        defaultProps={{
          text: "Callout text",
          position: "top",
          durationInFrames: 90,
        }}
      />
      <Composition
        id="AnimatedText"
        component={AnimatedText}
        durationInFrames={60}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        schema={animatedTextSchema}
        defaultProps={{
          text: "Big Idea",
          fontSize: 96,
          durationInFrames: 60,
        }}
      />
    </>
  );
}

registerRoot(RemotionRoot);
