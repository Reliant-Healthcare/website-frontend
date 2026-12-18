"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { useI18n, localizeRegionName } from "@/lib/i18n";

interface PaRegionsMapProps {
  selectedRegion: string;
  onSelectRegion: (region: string) => void;
  regionCounts: Record<string, number>;
}

interface RegionShape {
  id: string;
  shortLabel: string;
  path: string;
  labelX: number;
  labelY: number;
  fillIdle: string;
  fillActive: string;
  stroke: string;
  highlights: string;
}

const REGIONS: RegionShape[] = [
  {
    id: "Western PA",
    shortLabel: "Western PA",
    // Includes iconic NW Erie chimney down to SW corner
    path: "M 38 68 L 106 24 L 114 68 L 185 68 L 194 176 L 210 250 L 182 320 L 38 320 Z",
    labelX: 112,
    labelY: 195,
    fillIdle: "rgba(99, 102, 241, 0.22)",
    fillActive: "#4f46e5",
    stroke: "#6366f1",
    highlights: "Allegheny · Beaver · Westmoreland · Washington",
  },
  {
    id: "Central PA",
    shortLabel: "Central PA",
    path: "M 185 68 L 410 68 L 418 158 L 368 214 L 288 228 L 194 176 Z",
    labelX: 298,
    labelY: 142,
    fillIdle: "rgba(245, 158, 11, 0.22)",
    fillActive: "#d97706",
    stroke: "#f59e0b",
    highlights: "Centre · Blair · Lycoming · Cambria",
  },
  {
    id: "South Central PA",
    shortLabel: "South Central",
    path: "M 194 176 L 288 228 L 368 214 L 444 214 L 478 270 L 460 320 L 182 320 L 210 250 Z",
    labelX: 332,
    labelY: 274,
    fillIdle: "rgba(20, 184, 166, 0.22)",
    fillActive: "#0d9488",
    stroke: "#14b8a6",
    highlights: "Lancaster · York · Cumberland · Berks",
  },
  {
    id: "Northeastern PA",
    shortLabel: "Northeastern PA",
    path: "M 410 68 L 556 68 L 592 126 L 574 172 L 598 216 L 548 232 L 478 228 L 444 214 L 368 214 L 418 158 Z",
    labelX: 496,
    labelY: 146,
    fillIdle: "rgba(37, 99, 235, 0.22)",
    fillActive: "#1d4ed8",
    stroke: "#3b82f6",
    highlights: "Lehigh · Luzerne · Lackawanna · Monroe",
  },
  {
    id: "Southeastern PA",
    shortLabel: "Southeast PA",
    path: "M 444 214 L 478 228 L 548 232 L 598 216 L 604 236 L 576 280 L 546 320 L 460 320 L 478 270 Z",
    labelX: 528,
    labelY: 274,
    fillIdle: "rgba(220, 38, 38, 0.25)",
    fillActive: "#c21825",
    stroke: "#ef4444",
    highlights: "Delaware (HQ) · Bucks · Montgomery · Chester",
  },
];

export default function PaRegionsMap({
  selectedRegion,
  onSelectRegion,
  regionCounts,
}: PaRegionsMapProps) {
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);
  const { lang, t } = useI18n();

  const activeInfo = REGIONS.find(
    (r) => r.id === (hoveredRegion || (selectedRegion !== "All" ? selectedRegion : "Southeastern PA")),
  );

  return (
    <div className="relative rounded-3xl border border-border bg-card p-5 sm:p-7 shadow-lg overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-primary flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-accent" />
            {t({
              en: "Interactive Pennsylvania Service Map",
              es: "Mapa Interactivo de Servicio en Pensilvania",
              fr: "Carte Interactive de Pennsylvanie",
              de: "Interaktive Pennsylvania-Versorgungskarte",
            })}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            {t({
              en: "Click any region to filter counties · Click again to show all 49 counties",
              es: "Haga clic en una región para filtrar condados · Clic de nuevo para ver los 49",
              fr: "Cliquez sur une région pour filtrer · Cliquez à nouveau pour tout afficher",
              de: "Region anklicken zum Filtern · Erneut klicken für alle 49 Countys",
            })}
          </p>
        </div>
        {selectedRegion !== "All" && (
          <button
            type="button"
            onClick={() => onSelectRegion("All")}
            className="text-xs font-bold px-3 py-1 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground text-foreground transition-colors cursor-pointer"
          >
            {t({ en: "Show All 49", es: "Ver los 49", fr: "Tout voir (49)", de: "Alle 49 anzeigen" })}
          </button>
        )}
      </div>

      {/* Stylized Pennsylvania 5-Region SVG */}
      <div className="relative w-full">
        <svg
          viewBox="0 0 640 356"
          className="w-full h-auto select-none drop-shadow-sm"
          role="img"
          aria-label="Interactive Pennsylvania 5-region home health coverage map"
        >
          <defs>
            <filter id="paGlow" x="-15%" y="-15%" width="130%" height="130%">
              <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#184a99" floodOpacity="0.18" />
            </filter>
          </defs>

          {REGIONS.map((region) => {
            const isSelected = selectedRegion === region.id;
            const isHovered = hoveredRegion === region.id;
            const isActive = isSelected || isHovered;
            const count = regionCounts[region.id] || 0;

            return (
              <g
                key={region.id}
                onClick={() => onSelectRegion(isSelected ? "All" : region.id)}
                onMouseEnter={() => setHoveredRegion(region.id)}
                onMouseLeave={() => setHoveredRegion(null)}
                className="cursor-pointer transition-all duration-200"
                style={{ filter: isActive ? "url(#paGlow)" : undefined }}
                role="button"
                tabIndex={0}
                aria-label={`${region.id}: ${count} counties`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectRegion(isSelected ? "All" : region.id);
                  }
                }}
              >
                <path
                  d={region.path}
                  fill={isActive ? region.fillActive : region.fillIdle}
                  stroke={region.stroke}
                  strokeWidth={isActive ? 2.8 : 1.7}
                  strokeLinejoin="round"
                  className="transition-all duration-200"
                />

                {/* Region Label */}
                <text
                  x={region.labelX}
                  y={region.labelY - 5}
                  textAnchor="middle"
                  className="pointer-events-none font-bold"
                  style={{
                    fontSize: region.id === "Southeastern PA" ? "11.5px" : "13px",
                    fill: isActive ? "#ffffff" : "currentColor",
                  }}
                >
                  {region.shortLabel}
                </text>
                <text
                  x={region.labelX}
                  y={region.labelY + 13}
                  textAnchor="middle"
                  className="pointer-events-none font-semibold"
                  style={{
                    fontSize: "10.5px",
                    fill: isActive ? "rgba(255,255,255,0.92)" : "hsl(var(--muted-foreground))",
                  }}
                >
                  {count} {t({ en: "counties", es: "condados", fr: "comtés", de: "Countys" })}
                </text>
              </g>
            );
          })}

          {/* HQ Pin Marker in Folsom / Delaware County (SE PA) */}
          <g className="pointer-events-none">
            <circle cx="556" cy="300" r="10" fill="#c21825" opacity="0.28">
              <animate attributeName="r" values="6;14;6" dur="2.4s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.5;0;0.5" dur="2.4s" repeatCount="indefinite" />
            </circle>
            <circle cx="556" cy="300" r="5" fill="#ffffff" stroke="#c21825" strokeWidth="2.5" />
            <text
              x="556"
              y="338"
              textAnchor="middle"
              style={{ fontSize: "10.5px", fontWeight: 700, fill: "hsl(var(--accent))" }}
            >
              ★ HQ: Folsom, PA
            </text>
          </g>
        </svg>
      </div>

      {/* Live Region Info Strip */}
      {activeInfo && (
        <div className="mt-4 pt-3.5 border-t border-border flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: activeInfo.fillActive }}
            />
            <span className="font-extrabold text-foreground">
              {localizeRegionName(activeInfo.id, lang)}:
            </span>
            <span className="text-muted-foreground">{activeInfo.highlights}</span>
          </div>
          <span className="font-bold text-primary">
            {regionCounts[activeInfo.id] || 0}{" "}
            {t({ en: "Authorized Counties", es: "Condados Autorizados", fr: "Comtés Autorisés", de: "Zugelassene Countys" })}
          </span>
        </div>
      )}
    </div>
  );
}

