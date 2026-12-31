import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONT_SANS } from "../theme";
import { GlobeIcon, ShieldCheckIcon } from "../components/Icons";

export const Scene5CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoIn = spring({ frame, fps, config: { damping: 16, stiffness: 110 } });
  const textIn = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 18, stiffness: 105 },
  });
  const ctaIn = spring({
    frame: Math.max(0, frame - 28),
    fps,
    config: { damping: 16, stiffness: 115 },
  });
  const badgesIn = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: { damping: 18, stiffness: 110 },
  });

  // Subtle sheen across CTA button
  const sheenX = interpolate(frame, [45, 130], [-240, 560], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(960px 600px at 50% 25%, rgba(16, 185, 129, 0.28), transparent 60%),
                     radial-gradient(800px 520px at 85% 85%, rgba(14, 165, 233, 0.2), transparent 60%),
                     linear-gradient(160deg, #012b24 0%, #01473d 50%, #046c52 100%)`,
        fontFamily: FONT_SANS,
        color: "#ffffff",
        justifyContent: "center",
        alignItems: "center",
        padding: "0 140px",
      }}
    >
      {/* Subtle architectural grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(circle at 50% 50%, black 35%, transparent 80%)",
        }}
      />

      {/* Logo Squircle */}
      <div
        style={{
          width: 118,
          height: 118,
          borderRadius: 30,
          backgroundColor: "#ffffff",
          padding: 18,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(255,255,255,0.25)",
          marginBottom: 32,
          opacity: logoIn,
          transform: `scale(${0.86 + 0.14 * logoIn})`,
        }}
      >
        <Img
          src={staticFile("logo-icon.png")}
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
      </div>

      {/* Headline */}
      <h1
        style={{
          margin: 0,
          fontSize: 66,
          fontWeight: 800,
          letterSpacing: "-0.03em",
          textAlign: "center",
          lineHeight: 1.1,
          maxWidth: 1100,
          opacity: textIn,
          transform: `translateY(${(1 - textIn) * 20}px)`,
        }}
      >
        La pharmacie de garde la plus proche,{" "}
        <span style={{ color: "#6ee7b7" }}>toujours à portée de main.</span>
      </h1>

      {/* Primary URL CTA Pill */}
      <div
        style={{
          marginTop: 42,
          position: "relative",
          overflow: "hidden",
          padding: "22px 48px",
          borderRadius: 999,
          backgroundColor: "#ffffff",
          color: COLORS.primaryDeep,
          fontSize: 34,
          fontWeight: 800,
          letterSpacing: "-0.02em",
          boxShadow: "0 20px 50px rgba(0, 0, 0, 0.32)",
          display: "inline-flex",
          alignItems: "center",
          gap: 14,
          opacity: ctaIn,
          transform: `translateY(${(1 - ctaIn) * 18}px) scale(${0.95 + 0.05 * ctaIn})`,
        }}
      >
        <GlobeIcon style={{ color: COLORS.primary, fontSize: 32 }} />
        <span>www.h24pharmacie.com</span>

        {/* Sheen highlight */}
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: sheenX,
            width: 110,
            background:
              "linear-gradient(90deg, transparent 0%, rgba(14,159,110,0.16) 50%, transparent 100%)",
            transform: "skewX(-20deg)",
          }}
        />
      </div>

      {/* Trust Pills */}
      <div
        style={{
          marginTop: 38,
          display: "flex",
          gap: 18,
          opacity: badgesIn,
          transform: `translateY(${(1 - badgesIn) * 14}px)`,
        }}
      >
        {[
          "100% Gratuit",
          "Sans inscription",
          "Mis à jour chaque jour",
          "Web & Mobile (PWA)",
        ].map((item) => (
          <div
            key={item}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "10px 20px",
              borderRadius: 999,
              backgroundColor: "rgba(255,255,255,0.1)",
              border: "1px solid rgba(255,255,255,0.2)",
              fontSize: 18,
              fontWeight: 600,
              color: "#ecfdf5",
            }}
          >
            <ShieldCheckIcon style={{ color: "#6ee7b7", fontSize: 19 }} />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
