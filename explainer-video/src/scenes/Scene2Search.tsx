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
import { CrosshairIcon, CursorArrow, GlobeIcon, SearchIcon } from "../components/Icons";

const POPULAR_CITIES = [
  { name: "Casablanca", region: "Casablanca-Settat", count: 18 },
  { name: "Rabat", region: "Rabat-Salé-Kénitra", count: 11 },
  { name: "Marrakech", region: "Marrakech-Safi", count: 14 },
  { name: "Tanger", region: "Tanger-Tétouan", count: 9 },
  { name: "Fès", region: "Fès-Meknès", count: 10 },
  { name: "Agadir", region: "Souss-Massa", count: 7 },
];

export const Scene2Search: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 18, stiffness: 105 } });
  const browserEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 18, stiffness: 95 },
  });
  const exit = interpolate(frame, [225, 240], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Typing "Casablanca" between frame 62 and 115
  const typedCount = Math.floor(
    interpolate(frame, [62, 112], [0, 10], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const typedText = "Casablanca".slice(0, typedCount);

  // Dropdown opens after typing starts
  const dropdownIn = spring({
    frame: Math.max(0, frame - 92),
    fps,
    config: { damping: 20, stiffness: 140 },
  });

  // Cursor path: enters -> clicks input (f54) -> moves to dropdown row (f145) -> clicks (f170)
  const cursorX = interpolate(
    frame,
    [20, 52, 125, 155, 220],
    [1380, 740, 740, 760, 760],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const cursorY = interpolate(
    frame,
    [20, 52, 125, 155, 220],
    [760, 488, 488, 566, 566],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const isClicking =
    (frame >= 52 && frame <= 60) || (frame >= 165 && frame <= 175);
  const clickRipple =
    frame >= 166
      ? interpolate(frame, [166, 196], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(900px 540px at 85% 10%, rgba(14, 159, 110, 0.09), transparent 60%),
                     radial-gradient(800px 500px at 10% 90%, rgba(14, 165, 233, 0.07), transparent 60%),
                     ${COLORS.bgLight}`,
        fontFamily: FONT_SANS,
        color: COLORS.ink,
        padding: "54px 100px",
        opacity: exit,
      }}
    >
      {/* Top step caption */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 28,
          opacity: enter,
          transform: `translateY(${(1 - enter) * 18}px)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <span
            style={{
              padding: "8px 16px",
              borderRadius: 999,
              backgroundColor: COLORS.primaryLight,
              color: COLORS.primaryDark,
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: "0.05em",
            }}
          >
            01 · RECHERCHE RAPIDE
          </span>
          <h2
            style={{
              margin: 0,
              fontSize: 38,
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: COLORS.ink,
            }}
          >
            Choisissez votre ville ou utilisez le GPS
          </h2>
        </div>

        <div
          style={{
            fontSize: 18,
            fontWeight: 700,
            color: COLORS.primaryDark,
            backgroundColor: "#ffffff",
            border: `1px solid ${COLORS.border}`,
            padding: "8px 18px",
            borderRadius: 999,
            boxShadow: "0 4px 14px rgba(15,23,42,0.05)",
          }}
        >
          10+ grandes villes couvertes
        </div>
      </div>

      {/* Browser window */}
      <div
        style={{
          flex: 1,
          borderRadius: 24,
          backgroundColor: "#ffffff",
          border: `1px solid ${COLORS.border}`,
          boxShadow: "0 30px 70px rgba(15, 23, 42, 0.11)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          opacity: browserEnter,
          transform: `translateY(${(1 - browserEnter) * 32}px) scale(${0.97 + 0.03 * browserEnter})`,
        }}
      >
        {/* Browser chrome */}
        <div
          style={{
            height: 48,
            backgroundColor: "#f8fafc",
            borderBottom: `1px solid ${COLORS.border}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 20px",
          }}
        >
          <div style={{ display: "flex", gap: 8 }}>
            <span style={{ width: 12, height: 12, borderRadius: 999, backgroundColor: "#fca5a5" }} />
            <span style={{ width: 12, height: 12, borderRadius: 999, backgroundColor: "#fcd34d" }} />
            <span style={{ width: 12, height: 12, borderRadius: 999, backgroundColor: "#86efac" }} />
          </div>
          <div
            style={{
              padding: "5px 28px",
              borderRadius: 999,
              backgroundColor: "#ffffff",
              border: `1px solid ${COLORS.border}`,
              fontSize: 14,
              fontWeight: 600,
              color: COLORS.muted,
            }}
          >
            https://www.h24pharmacie.com
          </div>
          <div style={{ width: 52 }} />
        </div>

        {/* Website Header */}
        <div
          style={{
            height: 68,
            background: "linear-gradient(90deg, #01473d 0%, #02604f 50%, #01473d 100%)",
            padding: "0 48px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            color: "#ffffff",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: 11,
                backgroundColor: "#ffffff",
                padding: 5,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Img
                src={staticFile("logo-icon.png")}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </div>
            <div>
              <div style={{ fontSize: 19, fontWeight: 800, letterSpacing: "-0.02em" }}>
                h24<span style={{ color: "#a7f3d0" }}>pharmacie</span>
              </div>
              <div style={{ fontSize: 11, color: "rgba(209, 250, 229, 0.85)" }}>
                Pharmacies de garde au Maroc
              </div>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 14px",
              borderRadius: 10,
              backgroundColor: "rgba(255,255,255,0.12)",
              border: "1px solid rgba(255,255,255,0.2)",
              fontSize: 14,
              fontWeight: 700,
            }}
          >
            <GlobeIcon />
            <span>FR · AR · EN · ES</span>
          </div>
        </div>

        {/* Website Hero */}
        <div
          style={{
            background: `radial-gradient(700px 360px at 15% 0%, rgba(14, 159, 110, 0.25), transparent 60%),
                         radial-gradient(600px 340px at 90% 0%, rgba(14, 165, 233, 0.2), transparent 55%),
                         linear-gradient(180deg, #064e3b 0%, #065f46 50%, #047857 100%)`,
            padding: "40px 48px 54px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            position: "relative",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 16px",
              borderRadius: 999,
              backgroundColor: "rgba(255,255,255,0.14)",
              border: "1px solid rgba(255,255,255,0.24)",
              color: "#ecfdf5",
              fontSize: 14,
              fontWeight: 700,
              marginBottom: 16,
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: 999,
                backgroundColor: "#6ee7b7",
              }}
            />
            Aujourd&apos;hui · Mis à jour en direct
          </div>

          <div
            style={{
              fontSize: 44,
              fontWeight: 800,
              color: "#ffffff",
              letterSpacing: "-0.025em",
              textAlign: "center",
            }}
          >
            Pharmacies de garde au Maroc
          </div>
          <div
            style={{
              marginTop: 8,
              fontSize: 19,
              color: "rgba(236,253,245,0.9)",
              textAlign: "center",
            }}
          >
            Trouvez rapidement une pharmacie ouverte près de vous
          </div>

          {/* Search bar + GPS */}
          <div
            style={{
              marginTop: 28,
              width: 860,
              position: "relative",
              display: "flex",
              gap: 12,
            }}
          >
            <div
              style={{
                flex: 1,
                height: 60,
                backgroundColor: "#ffffff",
                borderRadius: 16,
                padding: "0 20px",
                display: "flex",
                alignItems: "center",
                gap: 12,
                boxShadow: "0 16px 36px rgba(0,0,0,0.18)",
                border: frame >= 54 ? `2px solid ${COLORS.primary}` : "2px solid transparent",
              }}
            >
              <span style={{ color: COLORS.muted, fontSize: 22, display: "flex" }}>
                <SearchIcon />
              </span>
              <span
                style={{
                  fontSize: 19,
                  fontWeight: typedText ? 700 : 500,
                  color: typedText ? COLORS.ink : "#94a3b8",
                }}
              >
                {typedText || "Cherchez votre ville (ex. Casablanca)…"}
                {frame >= 54 && frame < 150 && Math.floor(frame / 15) % 2 === 0 && (
                  <span style={{ color: COLORS.primary, fontWeight: 400 }}>|</span>
                )}
              </span>
            </div>

            <div
              style={{
                height: 60,
                padding: "0 22px",
                borderRadius: 16,
                backgroundColor: "rgba(255,255,255,0.16)",
                border: "1px solid rgba(255,255,255,0.28)",
                color: "#ffffff",
                fontSize: 17,
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                gap: 10,
                backdropFilter: "blur(8px)",
              }}
            >
              <CrosshairIcon style={{ fontSize: 20, color: "#a7f3d0" }} />
              <span>Utiliser ma position</span>
            </div>

            {/* Autocomplete Dropdown */}
            {frame >= 92 && (
              <div
                style={{
                  position: "absolute",
                  top: 68,
                  left: 0,
                  width: 590,
                  backgroundColor: "#ffffff",
                  borderRadius: 16,
                  border: `1px solid ${COLORS.border}`,
                  boxShadow: "0 20px 44px rgba(15, 23, 42, 0.18)",
                  padding: 8,
                  zIndex: 30,
                  opacity: dropdownIn,
                  transform: `translateY(${(1 - dropdownIn) * 8}px)`,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "14px 16px",
                    borderRadius: 12,
                    backgroundColor: frame >= 152 ? "#ecfdf5" : "#f8fafc",
                    border: frame >= 152 ? "1px solid #6ee7b7" : "1px solid transparent",
                  }}
                >
                  <div>
                    <div style={{ fontSize: 18, fontWeight: 800, color: COLORS.ink }}>
                      Casablanca{" "}
                      <span style={{ fontSize: 15, color: COLORS.muted, fontWeight: 600 }}>
                        · الدار البيضاء
                      </span>
                    </div>
                    <div style={{ fontSize: 13, color: COLORS.muted, marginTop: 2 }}>
                      Casablanca-Settat
                    </div>
                  </div>
                  <span
                    style={{
                      padding: "6px 14px",
                      borderRadius: 999,
                      backgroundColor: COLORS.primary,
                      color: "#ffffff",
                      fontSize: 14,
                      fontWeight: 800,
                    }}
                  >
                    18 de garde →
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Popular Cities Grid */}
        <div style={{ flex: 1, backgroundColor: COLORS.bgLight, padding: "28px 48px" }}>
          <div
            style={{
              fontSize: 20,
              fontWeight: 800,
              color: COLORS.ink,
              marginBottom: 16,
            }}
          >
            Villes populaires
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 14,
            }}
          >
            {POPULAR_CITIES.map((city, i) => {
              const cardIn = spring({
                frame: Math.max(0, frame - 24 - i * 5),
                fps,
                config: { damping: 18, stiffness: 115 },
              });
              return (
                <div
                  key={city.name}
                  style={{
                    backgroundColor: "#ffffff",
                    borderRadius: 14,
                    border: `1px solid ${COLORS.border}`,
                    padding: "16px 20px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    boxShadow: "0 2px 8px rgba(15,23,42,0.04)",
                    opacity: cardIn,
                    transform: `translateY(${(1 - cardIn) * 14}px)`,
                  }}
                >
                  <div>
                    <div style={{ fontSize: 18, fontWeight: 800, color: COLORS.ink }}>
                      {city.name}
                    </div>
                    <div style={{ fontSize: 13, color: COLORS.muted, marginTop: 2 }}>
                      {city.region}
                    </div>
                  </div>
                  <span
                    style={{
                      padding: "5px 12px",
                      borderRadius: 999,
                      backgroundColor: COLORS.primaryLight,
                      color: COLORS.primaryDark,
                      fontSize: 13,
                      fontWeight: 800,
                    }}
                  >
                    {city.count} de garde
                  </span>
                </div>
              );
            })}
          </div>

          <div
            style={{
              marginTop: 18,
              padding: "12px 18px",
              borderRadius: 12,
              backgroundColor: "#ffffff",
              border: `1px solid ${COLORS.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontSize: 13,
              fontWeight: 600,
              color: COLORS.muted,
            }}
          >
            <span>+ El Jadida · Safi · Meknès · Oujda · Quartiers et zones couverts</span>
            <span style={{ color: COLORS.primaryDark, fontWeight: 700 }}>
              ● Données officielles vérifiées quotidiennement
            </span>
          </div>
        </div>
      </div>

      {/* Animated Cursor + Click Ripple */}
      <div
        style={{
          position: "absolute",
          left: cursorX,
          top: cursorY,
          pointerEvents: "none",
          zIndex: 50,
        }}
      >
        {clickRipple > 0 && clickRipple < 1 && (
          <div
            style={{
              position: "absolute",
              left: -18,
              top: -18,
              width: 44,
              height: 44,
              borderRadius: 999,
              border: `3px solid ${COLORS.primary}`,
              transform: `scale(${0.4 + clickRipple * 1.6})`,
              opacity: 1 - clickRipple,
            }}
          />
        )}
        <CursorArrow clicking={isClicking} />
      </div>
    </AbsoluteFill>
  );
};
