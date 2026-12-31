import React from "react";
import { Composition } from "remotion";
import { H24ExplainerComposition } from "./Composition";
import { DURATION_IN_FRAMES, FPS, HEIGHT, WIDTH } from "./theme";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="H24Explainer"
      component={H24ExplainerComposition}
      durationInFrames={DURATION_IN_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
