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
import { ClockIcon, MapPinIcon } from "../components/Icons";

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase A: Problem hook (frames 0..100)
  const hookIn = spring({ frame, fps, config: { damping: 18, stiffness: 110 } });
  const hookOut = interpolate(frame, [85, 108], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const hookScaleOut = interpolate(frame, [85, 108], [1, 0.96], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Phase B: Brand reveal (frames 98..210)
  const brandIn = spring({
    frame: Math.max(0, frame - 98),
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  const citiesIn = spring({
    frame: Math.max(0, frame - 122),
    fps,
    config: { damping: 18, stiffness: 110 },
  });

  // Exit fade/slide at end of scene
  const sceneExit = interpolate(frame, [195, 210], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pulseScale = 1 + 0.25 * Math.sin(frame * 0.14);
  const pulseOpacity = 0.45 - 0.25 * Math.sin(frame * 0.14);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(1000px 620px at 18% 15%, rgba(14, 159, 110, 0.32), transparent 60%),
                     radial-gradient(900px 560px at 88% 85%, rgba(14, 165, 233, 0.22), transparent 60%),
                     linear-gradient(160deg, #012b24 0%, #01473d 48%, #046c52 100%)`,
        fontFamily: FONT_SANS,
        color: "#ffffff",
        opacity: sceneExit,
      }}
    >
      {/* Subtle architectural grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(circle at 50% 50%, black 35%, transparent 85%)",
        }}
      />

      {/* Phase A: Hook */}
      {frame < 112 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            padding: "0 140px",
            opacity: hookIn * hookOut,
            transform: `translateY(${(1 - hookIn) * 24}px) scale(${hookScaleOut})`,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              padding: "10px 22px",
              borderRadius: 999,
              backgroundColor: "rgba(255,255,255,0.1)",
              border: "1px solid rgba(255,255,255,0.22)",
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: "0.04em",
              color: "#a7f3d0",
              marginBottom: 34,
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                backgroundColor: COLORS.emeraldGlow,
                boxShadow: `0 0 0 ${6 * pulseScale}px rgba(52, 211, 153, ${pulseOpacity})`,
              }}
            />
            <span>PHARMACIES DE GARDE · MAROC</span>
          </div>

          <h1
            style={{
              fontSize: 78,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              textAlign: "center",
              margin: 0,
              maxWidth: 1240,
            }}
          >
            Besoin d&apos;une pharmacie{" "}
            <span style={{ color: "#6ee7b7" }}>ouverte maintenant</span> ?
          </h1>

          <p
            style={{
              marginTop: 28,
              fontSize: 32,
              fontWeight: 500,
              color: "rgba(236, 253, 245, 0.84)",
              textAlign: "center",
              maxWidth: 960,
              lineHeight: 1.4,
            }}
          >
            De jour, de nuit ou 24h/24 — ne cherchez plus au hasard.
          </p>
        </AbsoluteFill>
      )}

      {/* Phase B: Brand Reveal */}
      {frame >= 95 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            padding: "0 120px",
            opacity: brandIn,
            transform: `translateY(${(1 - brandIn) * 28}px) scale(${0.95 + 0.05 * brandIn})`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 28,
              marginBottom: 36,
            }}
          >
            <div
              style={{
                position: "relative",
                width: 112,
                height: 112,
                borderRadius: 28,
                backgroundColor: "#ffffff",
                padding: 16,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 24px 60px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(255,255,255,0.25)",
              }}
            >
              <Img
                src={staticFile("logo-icon.png")}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  fontSize: 72,
                  fontWeight: 800,
                  letterSpacing: "-0.03em",
                  lineHeight: 1,
                  display: "flex",
                  alignItems: "baseline",
                }}
              >
                <span style={{ color: "#ffffff" }}>h24</span>
                <span style={{ color: "#a7f3d0" }}>pharmacie</span>
                <span style={{ color: "rgba(255,255,255,0.55)", fontSize: 40, marginLeft: 4 }}>
                  .com
                </span>
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontSize: 24,
                  fontWeight: 600,
                  color: "rgba(209, 250, 229, 0.9)",
                  letterSpacing: "0.02em",
                }}
              >
                Pharmacies de garde au Maroc — en temps réel
              </div>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              gap: 16,
              flexWrap: "wrap",
              justifyContent: "center",
              opacity: citiesIn,
              transform: `translateY(${(1 - citiesIn) * 16}px)`,
            }}
          >
            {[
              { icon: <ClockIcon />, label: "Jour · Nuit · 24h/24" },
              { icon: <MapPinIcon />, label: "Casablanca · Rabat · Marrakech · Tanger · Fès · Agadir" },
            ].map((item, idx) => (
              <div
                key={idx}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "12px 22px",
                  borderRadius: 999,
                  backgroundColor: "rgba(255,255,255,0.12)",
                  border: "1px solid rgba(255,255,255,0.22)",
                  fontSize: 21,
                  fontWeight: 600,
                  color: "#ecfdf5",
                }}
              >
                <span style={{ fontSize: 22, color: "#6ee7b7", display: "flex" }}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
