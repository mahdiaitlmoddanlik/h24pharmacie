import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONT_SANS } from "../theme";
import {
  ClockIcon,
  CrosshairIcon,
  CursorArrow,
  MapPinIcon,
  MoonIcon,
  NavigationIcon,
  PhoneIcon,
  ShieldCheckIcon,
  SunIcon,
} from "../components/Icons";

interface MapPinItem {
  id: string;
  name: string;
  neighborhood: string;
  /** Percentage coordinates (0-100) matching the 1000x500 SVG map space */
  xPct: number;
  yPct: number;
  period: "24h" | "night" | "day";
  distance: string;
}

const USER_POS = { xPct: 40, yPct: 58 };

const PINS: MapPinItem[] = [
  { id: "p1", name: "Pharmacie Al Amal", neighborhood: "Centre-ville", xPct: 52, yPct: 50, period: "24h", distance: "0.6 km" },
  { id: "p2", name: "Pharmacie Maârif", neighborhood: "Maârif", xPct: 37, yPct: 72, period: "night", distance: "1.1 km" },
  { id: "p3", name: "Pharmacie Anfa", neighborhood: "Anfa", xPct: 24, yPct: 48, period: "24h", distance: "1.5 km" },
  { id: "p4", name: "Pharmacie Gauthier", neighborhood: "Gauthier", xPct: 44, yPct: 36, period: "day", distance: "0.9 km" },
  { id: "p5", name: "Pharmacie Racine", neighborhood: "Racine", xPct: 32, yPct: 33, period: "night", distance: "1.3 km" },
  { id: "p6", name: "Pharmacie Bourgogne", neighborhood: "Bourgogne", xPct: 29, yPct: 21, period: "24h", distance: "1.8 km" },
  { id: "p7", name: "Pharmacie Mers Sultan", neighborhood: "Mers Sultan", xPct: 64, yPct: 68, period: "night", distance: "1.9 km" },
];

export const Scene3MapFilters: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 18, stiffness: 105 } });
  const exit = interpolate(frame, [285, 300], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Active filter progression:
  // 0..82: "all", 82..152: "night", 152..300: "24h"
  const activeFilter: "all" | "night" | "24h" =
    frame < 82 ? "all" : frame < 152 ? "night" : "24h";

  // Pin selection at frame 215
  const pinSelected = frame >= 215;
  const popupIn = spring({
    frame: Math.max(0, frame - 215),
    fps,
    config: { damping: 16, stiffness: 130 },
  });

  // Subtle map zoom toward selected pin p1 (52%, 50%)
  const mapScale = interpolate(frame, [155, 245], [1, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Screen coordinates:
  // "Nuit" tab center ≈ (432, 174)
  // "24h/24" tab center ≈ (565, 174)
  // Pin p1 (52% of 1676 + 122 = 993, 50% of 760 + 228 = 608)
  const cursorX = interpolate(
    frame,
    [15, 72, 128, 146, 188, 212, 280],
    [1360, 432, 432, 565, 993, 993, 993],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const cursorY = interpolate(
    frame,
    [15, 72, 128, 146, 188, 212, 280],
    [760, 174, 174, 174, 608, 608, 608],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const isClicking =
    (frame >= 76 && frame <= 84) ||
    (frame >= 147 && frame <= 155) ||
    (frame >= 212 && frame <= 220);

  const visiblePins = PINS.filter((p) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "night") return p.period === "night" || p.period === "24h";
    return p.period === "24h";
  });

  const pingProgress = (frame % 75) / 75;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bgLight,
        fontFamily: FONT_SANS,
        color: COLORS.ink,
        padding: "46px 96px",
        opacity: exit,
      }}
    >
      {/* Top step header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 22,
          opacity: enter,
          transform: `translateY(${(1 - enter) * 16}px)`,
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
            02 · CARTE & FILTRES EN DIRECT
          </span>
          <h2
            style={{
              margin: 0,
              fontSize: 38,
              fontWeight: 800,
              letterSpacing: "-0.02em",
            }}
          >
            Filtrez Jour, Nuit ou 24h/24 sur la carte
          </h2>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "8px 16px",
            borderRadius: 999,
            backgroundColor: "#ecfdf5",
            border: "1px solid #a7f3d0",
            color: COLORS.primaryDark,
            fontSize: 16,
            fontWeight: 700,
          }}
        >
          <CrosshairIcon style={{ fontSize: 18 }} />
          <span>Casablanca · Trié par distance</span>
        </div>
      </div>

      {/* Main App Card Container */}
      <div
        style={{
          flex: 1,
          borderRadius: 24,
          backgroundColor: "#ffffff",
          border: `1px solid ${COLORS.border}`,
          boxShadow: "0 28px 65px rgba(15, 23, 42, 0.1)",
          padding: 26,
          display: "flex",
          flexDirection: "column",
          gap: 18,
          opacity: enter,
        }}
      >
        {/* Filter Toolbar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", gap: 10 }}>
            {[
              { id: "all", label: "Toutes", count: 7, icon: null },
              { id: "day", label: "Jour", count: 4, icon: <SunIcon /> },
              { id: "night", label: "Nuit", count: 6, icon: <MoonIcon /> },
              { id: "24h", label: "24h/24", count: 3, icon: <ClockIcon /> },
            ].map((tab) => {
              const active = activeFilter === tab.id;
              return (
                <div
                  key={tab.id}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "10px 18px",
                    borderRadius: 12,
                    fontSize: 16,
                    fontWeight: 800,
                    backgroundColor: active
                      ? tab.id === "night"
                        ? COLORS.night
                        : COLORS.primary
                      : COLORS.surfaceMuted,
                    color: active ? "#ffffff" : COLORS.ink,
                    boxShadow: active ? "0 8px 18px rgba(14,159,110,0.25)" : "none",
                  }}
                >
                  {tab.icon && <span style={{ display: "flex", fontSize: 17 }}>{tab.icon}</span>}
                  <span>{tab.label}</span>
                  <span
                    style={{
                      padding: "2px 8px",
                      borderRadius: 999,
                      fontSize: 13,
                      backgroundColor: active ? "rgba(255,255,255,0.22)" : "#ffffff",
                      color: active ? "#ffffff" : COLORS.muted,
                    }}
                  >
                    {tab.count}
                  </span>
                </div>
              );
            })}
          </div>

          <div
            style={{
              display: "flex",
              gap: 8,
              backgroundColor: COLORS.surfaceMuted,
              padding: 4,
              borderRadius: 12,
            }}
          >
            <div
              style={{
                padding: "8px 16px",
                borderRadius: 9,
                backgroundColor: "#ffffff",
                color: COLORS.ink,
                fontWeight: 800,
                fontSize: 14,
                boxShadow: "0 2px 6px rgba(15,23,42,0.08)",
              }}
            >
              Carte satellite
            </div>
            <div
              style={{
                padding: "8px 16px",
                borderRadius: 9,
                color: COLORS.muted,
                fontWeight: 700,
                fontSize: 14,
              }}
            >
              Liste
            </div>
          </div>
        </div>

        {/* Dark Satellite Map Canvas */}
        <div
          style={{
            flex: 1,
            position: "relative",
            borderRadius: 18,
            overflow: "hidden",
            background:
              "radial-gradient(circle at 48% 48%, #122827 0%, #0b1822 55%, #060e16 100%)",
            border: "1px solid #1e293b",
          }}
        >
          {/* Zoomable Map Layer (SVG + Markers share identical 100% coordinate space) */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              transform: `scale(${mapScale})`,
              transformOrigin: "52% 50%",
            }}
          >
            <svg
              width="100%"
              height="100%"
              viewBox="0 0 1000 500"
              preserveAspectRatio="none"
            >
              {/* Atlantic coastline water */}
              <path
                d="M0,0 L390,0 C335,58 220,90 125,145 C60,182 25,235 0,285 Z"
                fill="#071b2e"
                opacity="0.95"
              />
              <path
                d="M0,285 C25,235 60,182 125,145 C220,90 335,58 390,0"
                fill="none"
                stroke="#0ea5e9"
                strokeWidth="2.5"
                opacity="0.35"
              />

              {/* Urban blocks */}
              <g fill="#112230" opacity="0.8">
                <rect x="210" y="120" width="90" height="60" rx="6" />
                <rect x="320" y="105" width="105" height="70" rx="6" />
                <rect x="445" y="95" width="120" height="75" rx="6" />
                <rect x="220" y="200" width="100" height="80" rx="6" />
                <rect x="345" y="195" width="115" height="85" rx="6" />
                <rect x="480" y="190" width="125" height="88" rx="6" />
                <rect x="625" y="175" width="130" height="95" rx="6" />
                <rect x="335" y="300" width="125" height="90" rx="6" />
                <rect x="480" y="305" width="140" height="85" rx="6" />
                <rect x="640" y="295" width="135" height="90" rx="6" />
              </g>

              {/* Arterial boulevards */}
              <g fill="none" stroke="#1f3a4d" strokeLinecap="round">
                <path d="M110,240 Q360,210 770,140" strokeWidth="5.5" />
                <path d="M190,375 Q460,300 840,250" strokeWidth="6.5" />
                <path d="M315,60 Q375,260 445,460" strokeWidth="4.5" />
                <path d="M490,50 Q520,245 555,470" strokeWidth="5.5" />
                <path d="M625,85 Q640,260 690,465" strokeWidth="4.5" />
                <path d="M165,140 L830,395" strokeWidth="3" />
              </g>

              {/* Route highlight from User (400, 290) to Pharmacy Al Amal (520, 250) */}
              {pinSelected && (
                <path
                  d="M400,290 L468,290 L520,250"
                  fill="none"
                  stroke="#34d399"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="10 8"
                  opacity={popupIn}
                />
              )}

              {/* Neighborhood labels */}
              <g fill="#64748b" fontSize="12" fontWeight="700" letterSpacing="1.5">
                <text x="165" y="275">ANFA</text>
                <text x="360" y="348">MAÂRIF</text>
                <text x="500" y="218">CENTRE-VILLE</text>
                <text x="630" y="330">MERS SULTAN</text>
              </g>
            </svg>

            {/* User GPS Pulse Marker */}
            <div
              style={{
                position: "absolute",
                left: `${USER_POS.xPct}%`,
                top: `${USER_POS.yPct}%`,
                transform: "translate(-50%, -50%)",
                width: 28,
                height: 28,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  width: 68,
                  height: 68,
                  borderRadius: 999,
                  backgroundColor: "rgba(14, 165, 233, 0.25)",
                  transform: `scale(${0.5 + pingProgress * 1.1})`,
                  opacity: 1 - pingProgress,
                }}
              />
              <div
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: 999,
                  backgroundColor: "#0ea5e9",
                  border: "3px solid #ffffff",
                  boxShadow: "0 0 18px rgba(14,165,233,0.9)",
                }}
              />
            </div>

            {/* Pharmacy "24" Markers */}
            {visiblePins.map((pin) => {
              const isFocus = pin.id === "p1";
              return (
                <div
                  key={pin.id}
                  style={{
                    position: "absolute",
                    left: `${pin.xPct}%`,
                    top: `${pin.yPct}%`,
                    transform: `translate(-50%, -50%) scale(${isFocus && pinSelected ? 1.18 : 1})`,
                    width: 44,
                    height: 44,
                    borderRadius: 999,
                    backgroundColor:
                      pin.period === "night" && activeFilter === "night"
                        ? COLORS.night
                        : COLORS.primary,
                    border: isFocus && pinSelected ? "3px solid #ffffff" : "2.5px solid #ffffff",
                    boxShadow:
                      isFocus && pinSelected
                        ? "0 0 0 8px rgba(16, 185, 129, 0.35), 0 12px 28px rgba(0,0,0,0.45)"
                        : "0 8px 20px rgba(0,0,0,0.4)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#ffffff",
                    fontSize: 14,
                    fontWeight: 900,
                  }}
                >
                  24
                  <span
                    style={{
                      position: "absolute",
                      top: -3,
                      right: -3,
                      width: 12,
                      height: 12,
                      borderRadius: 999,
                      backgroundColor: "#34d399",
                      border: "2px solid #064e3b",
                    }}
                  />
                </div>
              );
            })}
          </div>

          {/* Selected Pharmacy Popup Card */}
          {pinSelected && (
            <div
              style={{
                position: "absolute",
                right: 28,
                bottom: 28,
                width: 470,
                backgroundColor: "#ffffff",
                borderRadius: 20,
                padding: 22,
                boxShadow: "0 24px 60px rgba(0,0,0,0.45)",
                border: `1px solid ${COLORS.border}`,
                opacity: popupIn,
                transform: `translateY(${(1 - popupIn) * 24}px)`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <span
                    style={{
                      padding: "4px 10px",
                      borderRadius: 999,
                      backgroundColor: COLORS.primaryLight,
                      color: COLORS.primaryDark,
                      fontSize: 12,
                      fontWeight: 800,
                    }}
                  >
                    24h/24
                  </span>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 4,
                      padding: "4px 10px",
                      borderRadius: 999,
                      backgroundColor: "#ecfdf5",
                      color: COLORS.primaryDark,
                      fontSize: 12,
                      fontWeight: 700,
                    }}
                  >
                    <ShieldCheckIcon /> Vérifiée
                  </span>
                </div>
                <span
                  style={{
                    padding: "4px 10px",
                    borderRadius: 10,
                    backgroundColor: COLORS.surfaceMuted,
                    fontSize: 13,
                    fontWeight: 800,
                    color: COLORS.ink,
                  }}
                >
                  0.6 km
                </span>
              </div>

              <div style={{ marginTop: 12, fontSize: 22, fontWeight: 800, color: COLORS.ink }}>
                Pharmacie Al Amal
              </div>
              <div
                style={{
                  marginTop: 4,
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 14,
                  color: COLORS.muted,
                }}
              >
                <MapPinIcon />
                <span>12 Boulevard Mohammed V, Casablanca</span>
              </div>

              <div style={{ marginTop: 16, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <div
                  style={{
                    padding: "11px 14px",
                    borderRadius: 12,
                    backgroundColor: COLORS.primary,
                    color: "#ffffff",
                    fontSize: 14,
                    fontWeight: 800,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                  }}
                >
                  <PhoneIcon /> Appeler
                </div>
                <div
                  style={{
                    padding: "11px 14px",
                    borderRadius: 12,
                    backgroundColor: "#eff6ff",
                    color: "#1d4ed8",
                    fontSize: 14,
                    fontWeight: 800,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                  }}
                >
                  <NavigationIcon /> Itinéraire
                </div>
              </div>
            </div>
          )}

          {/* Map overlay legend pill */}
          <div
            style={{
              position: "absolute",
              left: 24,
              bottom: 24,
              padding: "10px 16px",
              borderRadius: 12,
              backgroundColor: "rgba(15, 23, 42, 0.84)",
              border: "1px solid rgba(255,255,255,0.14)",
              color: "#e2e8f0",
              fontSize: 14,
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              gap: 14,
              backdropFilter: "blur(8px)",
            }}
          >
            <span style={{ display: "inline-flex", alignItems: "center", gap: 7 }}>
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 999,
                  backgroundColor: COLORS.primary,
                }}
              />
              De garde ({visiblePins.length})
            </span>
            <span style={{ color: "rgba(255,255,255,0.3)" }}>|</span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 7 }}>
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 999,
                  backgroundColor: COLORS.accent,
                }}
              />
              Votre position
            </span>
          </div>
        </div>
      </div>

      {/* Animated Cursor */}
      <div
        style={{
          position: "absolute",
          left: cursorX,
          top: cursorY,
          pointerEvents: "none",
          zIndex: 50,
        }}
      >
        <CursorArrow clicking={isClicking} />
      </div>
    </AbsoluteFill>
  );
};
