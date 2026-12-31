import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2Search } from "./scenes/Scene2Search";
import { Scene3MapFilters } from "./scenes/Scene3MapFilters";
import { Scene4ActionsBilingual } from "./scenes/Scene4ActionsBilingual";
import { Scene5CTA } from "./scenes/Scene5CTA";

/**
 * 20.00-second (1200 frames @ 60fps) silent explainer video for H24 Pharmacie.
 * Scene breakdown:
 *  000 - 210  (3.5s) : Problem Hook & H24 Pharmacie Brand Reveal
 *  210 - 450  (4.0s) : Instant City Search & GPS Autocomplete
 *  450 - 750  (5.0s) : Live Satellite Map & Day/Night/24h Filters
 *  750 - 1020 (4.5s) : One-Tap Call, Google Maps, Waze, WhatsApp & Multilingual (FR/AR/EN/ES)
 * 1020 - 1200 (3.0s) : Trust Badges & Final CTA (www.h24pharmacie.com)
 */
export const H24ExplainerComposition: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#012b24" }}>
      <Sequence from={0} durationInFrames={210}>
        <Scene1Hook />
      </Sequence>
      <Sequence from={210} durationInFrames={240}>
        <Scene2Search />
      </Sequence>
      <Sequence from={450} durationInFrames={300}>
        <Scene3MapFilters />
      </Sequence>
      <Sequence from={750} durationInFrames={270}>
        <Scene4ActionsBilingual />
      </Sequence>
      <Sequence from={1020} durationInFrames={180}>
        <Scene5CTA />
      </Sequence>
    </AbsoluteFill>
  );
};
