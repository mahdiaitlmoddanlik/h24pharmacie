import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONT_ARABIC, FONT_SANS } from "../theme";
import {
  ClockIcon,
  GlobeIcon,
  MapPinIcon,
  NavigationIcon,
  PhoneIcon,
  ShieldCheckIcon,
  WhatsAppIcon,
} from "../components/Icons";

export const Scene4ActionsBilingual: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 18, stiffness: 105 } });
  const cardIn = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 16, stiffness: 100 },
  });
  const arCardIn = spring({
    frame: Math.max(0, frame - 115),
    fps,
    config: { damping: 16, stiffness: 105 },
  });
  const exit = interpolate(frame, [255, 270], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Highlight sequence for action buttons: Call -> Google Maps -> Waze -> WhatsApp
  const activeActionIndex =
    frame < 40 ? -1 : Math.min(3, Math.floor((frame - 40) / 36));

  // Language switcher highlight
  const langStep = frame < 115 ? 0 : frame < 175 ? 1 : frame < 220 ? 2 : 3;
  const langs = ["FR", "العربية", "EN", "ES"];

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(850px 520px at 80% 25%, rgba(14, 159, 110, 0.12), transparent 60%),
                     radial-gradient(750px 480px at 20% 80%, rgba(79, 70, 229, 0.08), transparent 60%),
                     ${COLORS.bgLight}`,
        fontFamily: FONT_SANS,
        color: COLORS.ink,
        padding: "70px 104px",
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 72,
        opacity: exit,
      }}
    >
      {/* Left Narrative Column */}
      <div
        style={{
          flex: "0 0 650px",
          opacity: enter,
          transform: `translateY(${(1 - enter) * 20}px)`,
        }}
      >
        <span
          style={{
            display: "inline-block",
            padding: "8px 18px",
            borderRadius: 999,
            backgroundColor: COLORS.primaryLight,
            color: COLORS.primaryDark,
            fontSize: 16,
            fontWeight: 800,
            letterSpacing: "0.05em",
            marginBottom: 24,
          }}
        >
          03 · ACTION EN 1 CLIC & BILINGUE
        </span>

        <h2
          style={{
            margin: 0,
            fontSize: 56,
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
            color: COLORS.ink,
          }}
        >
          Appelez ou lancez l&apos;itinéraire{" "}
          <span style={{ color: COLORS.primary }}>sans perdre une seconde</span>
        </h2>

        <p
          style={{
            marginTop: 22,
            fontSize: 24,
            lineHeight: 1.5,
            color: COLORS.muted,
            fontWeight: 500,
          }}
        >
          Numéro direct, guidage GPS et interface disponible en 4 langues pour
          tous les citoyens et voyageurs.
        </p>

        {/* Feature checklist */}
        <div style={{ marginTop: 36, display: "flex", flexDirection: "column", gap: 16 }}>
          {[
            { label: <>Appel téléphonique direct avant de vous déplacer</>, color: COLORS.primary },
            { label: <>Itinéraire instantané via Google Maps &amp; Waze</>, color: "#2563eb" },
            { label: <>Partage rapide sur WhatsApp avec vos proches</>, color: "#16a34a" },
            {
              label: (
                <>
                  Multilingue : Français,{" "}
                  <span style={{ fontFamily: FONT_ARABIC, fontWeight: 700 }}>العربية</span> (RTL),
                  English, Español
                </>
              ),
              color: COLORS.night,
            },
          ].map((item, idx) => {
            const itemIn = spring({
              frame: Math.max(0, frame - 18 - idx * 10),
              fps,
              config: { damping: 18, stiffness: 120 },
            });
            return (
              <div
                key={idx}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  fontSize: 21,
                  fontWeight: 700,
                  color: COLORS.ink,
                  opacity: itemIn,
                  transform: `translateX(${(1 - itemIn) * -16}px)`,
                }}
              >
                <span
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: 999,
                    backgroundColor: item.color,
                    flexShrink: 0,
                  }}
                />
                <span>{item.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Visual Showcase: Primary Pharmacy Card + Arabic RTL Card */}
      <div
        style={{
          flex: 1,
          position: "relative",
          height: 760,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        {/* Floating Language Switcher Pill */}
        <div
          style={{
            alignSelf: "flex-end",
            marginBottom: 18,
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "8px 10px",
            borderRadius: 16,
            backgroundColor: "#ffffff",
            border: `1px solid ${COLORS.border}`,
            boxShadow: "0 12px 30px rgba(15,23,42,0.08)",
            opacity: cardIn,
          }}
        >
          <span style={{ color: COLORS.muted, fontSize: 20, padding: "0 6px", display: "flex" }}>
            <GlobeIcon />
          </span>
          {langs.map((l, idx) => {
            const active = langStep === idx;
            return (
              <span
                key={l}
                style={{
                  padding: "7px 14px",
                  borderRadius: 10,
                  fontSize: 15,
                  fontWeight: 800,
                  fontFamily: l === "العربية" ? FONT_ARABIC : FONT_SANS,
                  backgroundColor: active ? COLORS.primary : "transparent",
                  color: active ? "#ffffff" : COLORS.muted,
                }}
              >
                {l}
              </span>
            );
          })}
        </div>

        {/* Main French Pharmacy Card */}
        <div
          style={{
            backgroundColor: "#ffffff",
            borderRadius: 24,
            border: `1px solid ${COLORS.border}`,
            padding: 32,
            boxShadow: "0 28px 64px rgba(15, 23, 42, 0.11)",
            opacity: cardIn,
            transform: `translateY(${(1 - cardIn) * 26}px)`,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <span
                style={{
                  padding: "6px 14px",
                  borderRadius: 999,
                  backgroundColor: COLORS.primaryLight,
                  color: COLORS.primaryDark,
                  fontSize: 14,
                  fontWeight: 800,
                }}
              >
                24h/24
              </span>
              <span
                style={{
                  padding: "6px 14px",
                  borderRadius: 999,
                  backgroundColor: COLORS.surfaceMuted,
                  color: COLORS.ink,
                  fontSize: 14,
                  fontWeight: 700,
                }}
              >
                Centre-ville
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                  padding: "6px 14px",
                  borderRadius: 999,
                  backgroundColor: "#ecfdf5",
                  border: "1px solid #a7f3d0",
                  color: COLORS.primaryDark,
                  fontSize: 14,
                  fontWeight: 700,
                }}
              >
                <ShieldCheckIcon /> Vérifiée
              </span>
            </div>
            <span
              style={{
                padding: "8px 14px",
                borderRadius: 12,
                backgroundColor: COLORS.surfaceMuted,
                fontSize: 16,
                fontWeight: 800,
              }}
            >
              0.6 km
            </span>
          </div>

          <div style={{ marginTop: 18, fontSize: 32, fontWeight: 800, letterSpacing: "-0.02em" }}>
            Pharmacie Al Amal
          </div>

          <div
            style={{
              marginTop: 8,
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontSize: 18,
              color: COLORS.muted,
              fontWeight: 500,
            }}
          >
            <MapPinIcon />
            <span>12 Boulevard Mohammed V, Casablanca</span>
          </div>

          <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 14 }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "7px 14px",
                borderRadius: 10,
                backgroundColor: "rgba(16,185,129,0.12)",
                color: COLORS.primaryDark,
                fontSize: 15,
                fontWeight: 800,
              }}
            >
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: 999,
                  backgroundColor: COLORS.primary,
                }}
              />
              Ouverte maintenant
            </span>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontSize: 15,
                color: COLORS.muted,
                fontWeight: 600,
              }}
            >
              <ClockIcon /> 24h/24 · +212 522 20 10 20
            </span>
          </div>

          {/* 4 Action Buttons */}
          <div
            style={{
              marginTop: 26,
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 12,
            }}
          >
            {[
              { label: "Appeler", icon: <PhoneIcon />, bg: COLORS.primary, color: "#ffffff", ring: COLORS.primary },
              { label: "Google Maps", icon: <NavigationIcon />, bg: "#eff6ff", color: "#1d4ed8", ring: "#3b82f6" },
              { label: "Waze", icon: <MapPinIcon />, bg: "#ecfeff", color: "#0369a1", ring: "#0ea5e9" },
              { label: "WhatsApp", icon: <WhatsAppIcon />, bg: "#f0fdf4", color: "#15803d", ring: "#22c55e" },
            ].map((btn, idx) => {
              const highlighted = activeActionIndex === idx;
              return (
                <div
                  key={btn.label}
                  style={{
                    padding: "16px 10px",
                    borderRadius: 16,
                    backgroundColor: btn.bg,
                    color: btn.color,
                    fontSize: 16,
                    fontWeight: 800,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    transform: highlighted ? "scale(1.06) translateY(-3px)" : "scale(1)",
                    boxShadow: highlighted
                      ? `0 14px 28px rgba(15,23,42,0.16), 0 0 0 3px ${btn.ring}`
                      : "0 2px 8px rgba(15,23,42,0.04)",
                  }}
                >
                  <span style={{ fontSize: 22, display: "flex" }}>{btn.icon}</span>
                  <span>{btn.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Arabic RTL Companion Card */}
        {frame >= 115 && (
          <div
            dir="rtl"
            style={{
              marginTop: 20,
              backgroundColor: "#ffffff",
              borderRadius: 20,
              border: "1px solid #a7f3d0",
              padding: "20px 28px",
              boxShadow: "0 18px 44px rgba(4, 120, 87, 0.14)",
              fontFamily: FONT_ARABIC,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: arCardIn,
              transform: `translateY(${(1 - arCardIn) * 22}px)`,
            }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span
                  style={{
                    padding: "4px 12px",
                    borderRadius: 999,
                    backgroundColor: COLORS.primaryLight,
                    color: COLORS.primaryDark,
                    fontSize: 13,
                    fontWeight: 800,
                  }}
                >
                  24/24 ساعة
                </span>
                <span style={{ fontSize: 14, fontWeight: 700, color: COLORS.primaryDark }}>
                  ● مفتوحة الآن · مؤكدة
                </span>
              </div>
              <div style={{ marginTop: 6, fontSize: 24, fontWeight: 800, color: COLORS.ink }}>
                صيدلية الأمل — الدار البيضاء
              </div>
              <div style={{ fontSize: 15, color: COLORS.muted, fontWeight: 600 }}>
                12 شارع محمد الخامس · 0.6 كم
              </div>
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              <div
                style={{
                  padding: "12px 18px",
                  borderRadius: 12,
                  backgroundColor: COLORS.primary,
                  color: "#ffffff",
                  fontSize: 16,
                  fontWeight: 800,
                }}
              >
                اتصال
              </div>
              <div
                style={{
                  padding: "12px 18px",
                  borderRadius: 12,
                  backgroundColor: "#eff6ff",
                  color: "#1d4ed8",
                  fontSize: 16,
                  fontWeight: 800,
                }}
              >
                خرائط جوجل
              </div>
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
