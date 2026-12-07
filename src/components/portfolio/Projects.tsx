import { useState, useEffect } from "react";
import SectionHeader from "./SectionHeader";
import LandSenseModal from "./LandSenseModal";
import {
  computeSolarPosition,
  formatLatitude,
  formatLongitude,
} from "@/lib/geoSolar";
import {
  Github,
  Activity,
  Maximize2,
  Boxes,
  Globe,
  ExternalLink,
} from "lucide-react";

const SURVEY_SITES = [
  {
    id: "chennai",
    label: "CHENNAI",
    name: "Chennai Urban Plot",
    latitude: 13.0500,
    longitude: 80.2500,
    zoom: 19,
  },
  {
    id: "pec",
    label: "PEC",
    name: "Panimalar Campus",
    latitude: 13.0496,
    longitude: 80.0754,
    zoom: 18,
  },
  {
    id: "tokyo",
    label: "TOKYO",
    name: "Shibuya Urban Grid",
    latitude: 35.6595,
    longitude: 139.7004,
    zoom: 18,
  },
] as const;

export default function Projects() {
  const [landSenseModalOpen, setLandSenseModalOpen] = useState(false);
  const [activeLayer, setActiveLayer] = useState<"layout" | "zoning" | "solar" | "geo">("layout");
  const [selectedYoloClass, setSelectedYoloClass] = useState<number>(0);

  // Real-time UTC clock + Google Earth Satellite preset site state (no user location used)
  const [now, setNow] = useState<Date>(() => new Date());
  const [siteIdx, setSiteIdx] = useState<number>(0);
  const [satMode, setSatMode] = useState<"k" | "h">("k");
  const [showParcelOverlay, setShowParcelOverlay] = useState<boolean>(true);

  useEffect(() => {
    const clockTimer = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(clockTimer);
  }, []);

  const activeSite = SURVEY_SITES[siteIdx];
  const solarPos = computeSolarPosition(activeSite.latitude, activeSite.longitude, now);

  // Floorplan solar ray coordinates around site center (165, 115)
  const centerX = 165;
  const centerY = 115;
  const azRad = ((solarPos.azimuthDeg - 90) * Math.PI) / 180;
  const sunX = Math.round(centerX + Math.cos(azRad) * 82);
  const sunY = Math.round(centerY + Math.sin(azRad) * 76);

  const googleSatelliteUrl = `https://maps.google.com/maps?q=${activeSite.latitude},${activeSite.longitude}&t=${satMode}&z=${activeSite.zoom}&ie=UTF8&iwloc=&output=embed`;
  const googleEarthExternalUrl = `https://earth.google.com/web/@${activeSite.latitude},${activeSite.longitude},120a,350d,35y,0h,0t,0r`;

  const yoloClasses = [
    { name: "Surface Dent", precision: "92.4%", recall: "88.1%", f1: "90.2%", samples: "850" },
    { name: "Crack / Fracture", precision: "93.1%", recall: "89.4%", f1: "91.2%", samples: "920" },
    { name: "Contaminant / Foreign Object", precision: "89.8%", recall: "86.2%", f1: "88.0%", samples: "680" },
    { name: "Edge Misalignment", precision: "90.0%", recall: "87.5%", f1: "88.7%", samples: "590" },
  ];

  return (
    <section id="projects" className="section-pad bg-transparent">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="PROJECTS"
          title="FEATURED ENGINEERING PROJECTS."
          subtitle="Spatial AI systems, real-time computer vision inference pipelines, and backend architectures."
        />

        {/* ============================================================== */}
        {/* PROJECT 01 — LANDSENSE (FLAGSHIP)                               */}
        {/* ============================================================== */}
        <div className="border border-[#171717] bg-white shadow-brutal mb-12">

          {/* Top Header Bar */}
          <div className="bg-[#171717] text-white px-6 py-3 flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
            <div className="flex items-center gap-3">
              <span className="bg-[#3157D5] text-white px-2 py-0.5 font-bold">
                FLAGSHIP
              </span>
              <span className="font-bold tracking-wider uppercase">
                LANDSENSE : AI GEO-ARCHITECTURAL SYSTEM
              </span>
            </div>
            <div className="text-[#D4D1CA] text-[11px]">
              PYTHON · OPENCV · SHAPELY · FASTAPI
            </div>
          </div>

          <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            {/* Left Column (6 cols): Technical Breakdown */}
            <div className="lg:col-span-6 space-y-6">

              <div>
                <p className="font-mono text-xs font-bold uppercase text-[#3157D5] tracking-widest mb-1">
                  AI-Driven Geo-Architectural Spatial Generation System
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#171717] uppercase">
                  Automated Spatial Synthesis & Geometric Validation
                </h3>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-[#262626] leading-relaxed">
                <p>
                  <strong className="text-[#171717]">Problem & Research Gap:</strong> Early-stage architectural floorplanning requires translating client requirements onto site boundaries while satisfying setback rules and solar orientation. Pure generative models frequently hallucinate non-Euclidean walls and invalid topologies. LandSense addresses this with a <strong>hybrid procedural and learned constraint-satisfaction engine</strong>.
                </p>
                <p>
                  <strong className="text-[#171717]">Technical Pipeline:</strong>
                  The system extracts plot boundary contours from site imagery using an OpenCV pipeline, parses natural-language user briefs into mathematical constraint graphs, generates spatial partitions via recursive polygon subdivision, and enforces non-overlap, egress, and solar angle rules deterministically.
                </p>
              </div>

              {/* Technical Specifications Grid */}
              <div className="grid grid-cols-2 gap-2 font-mono text-xs">
                <div className="p-3 bg-[#FAF9F5] border border-[#D4D1CA]">
                  <span className="text-[10px] text-[#777777] block uppercase">GEOMETRY ENGINE</span>
                  <span className="font-bold text-[#171717]">Deterministic Validation</span>
                </div>
                <div className="p-3 bg-[#FAF9F5] border border-[#D4D1CA]">
                  <span className="text-[10px] text-[#777777] block uppercase">VALIDATION LAYER</span>
                  <span className="font-bold text-[#171717]">Zero Polygon Overlap</span>
                </div>
                <div className="p-3 bg-[#FAF9F5] border border-[#D4D1CA]">
                  <span className="text-[10px] text-[#777777] block uppercase">VISUALIZATION</span>
                  <span className="font-bold text-[#171717]">Vector SVG + PDF Export</span>
                </div>
                <div className="p-3 bg-[#FAF9F5] border border-[#D4D1CA]">
                  <span className="text-[10px] text-[#777777] block uppercase">INPUT PROCESSING</span>
                  <span className="font-bold text-[#171717]">Natural Language Graph</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => setLandSenseModalOpen(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 font-mono text-xs font-bold text-white bg-[#171717] hover:bg-[#3157D5] transition-colors"
                >
                  <Maximize2 size={13} />
                  <span>VIEW ARCHITECTURE DETAILS</span>
                </button>

                <a
                  href="https://github.com/ManikandanSenthil2005"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 font-mono text-xs font-bold text-[#171717] bg-white border border-[#171717] hover:bg-[#FAF9F5] transition-colors"
                >
                  <Github size={14} />
                  <span>VIEW REPOSITORY</span>
                </a>
              </div>

            </div>

            {/* Right Column (6 cols): Interactive SVG Floorplan & Telemetry Canvas */}
            <div className="lg:col-span-6 bg-[#FAF9F5] border border-[#171717] p-4 space-y-3">

              {/* Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#D4D1CA] font-mono text-xs">
                <span className="font-bold text-[#171717] flex items-center gap-1.5 uppercase">
                  <Boxes size={14} className="text-[#3157D5]" />
                  GEOMETRIC SVG RENDERER
                </span>

                <div className="flex items-center gap-1">
                  {(["layout", "zoning", "solar", "geo"] as const).map((layer) => (
                    <button
                      key={layer}
                      onClick={() => setActiveLayer(layer)}
                      className={`px-2 py-0.5 text-[11px] font-mono uppercase transition-colors border inline-flex items-center gap-1 ${
                        activeLayer === layer
                          ? "bg-[#171717] text-white border-[#171717] font-bold"
                          : "bg-white text-[#777777] border-[#D4D1CA] hover:text-[#171717]"
                      }`}
                    >
                      {layer === "geo" && (
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      )}
                      {layer === "geo" ? "EARTH" : layer}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dynamic Canvas / Google Earth Satellite Viewport */}
              <div className="h-64 sm:h-72 w-full bg-white border border-[#D4D1CA] relative flex items-center justify-center p-2 overflow-hidden">
                {activeLayer === "geo" ? (
                  <div className="relative w-full h-full bg-[#171717] overflow-hidden">
                    <iframe
                      key={`${activeSite.id}-${satMode}`}
                      title={`Google Satellite View — ${activeSite.name}`}
                      src={googleSatelliteUrl}
                      className="w-full h-full border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      sandbox="allow-scripts allow-same-origin allow-popups"
                    />

                    {/* Optional LandSense CV Parcel Boundary Overlay */}
                    {showParcelOverlay && (
                      <svg
                        viewBox="0 0 320 225"
                        className="absolute inset-0 w-full h-full pointer-events-none select-none"
                      >
                        <polygon
                          points="52,42 264,34 282,182 64,192"
                          fill="#3157D5"
                          fillOpacity="0.12"
                          stroke="#FFFFFF"
                          strokeWidth="1.8"
                          strokeDasharray="5 4"
                        />
                        <polygon
                          points="68,54 250,48 264,170 78,178"
                          fill="none"
                          stroke="#3157D5"
                          strokeWidth="1.2"
                        />
                        <circle cx="52" cy="42" r="3" fill="#FFFFFF" stroke="#171717" strokeWidth="1" />
                        <circle cx="264" cy="34" r="3" fill="#FFFFFF" stroke="#171717" strokeWidth="1" />
                        <circle cx="282" cy="182" r="3" fill="#FFFFFF" stroke="#171717" strokeWidth="1" />
                        <circle cx="64" cy="192" r="3" fill="#FFFFFF" stroke="#171717" strokeWidth="1" />
                        <rect x="10" y="10" width="166" height="16" fill="#171717" fillOpacity="0.85" />
                        <text x="15" y="21" fontSize="7" className="fill-white font-mono font-bold">
                          CV PARCEL EXTRACTION // {activeSite.label}
                        </text>
                      </svg>
                    )}

                    {/* Direct 3D Google Earth Link */}
                    <a
                      href={googleEarthExternalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute bottom-2 left-2 font-mono text-[10px] font-bold bg-[#171717] text-white hover:bg-[#3157D5] px-2 py-1 border border-white/40 inline-flex items-center gap-1 transition-colors"
                    >
                      <Globe size={11} />
                      <span>OPEN 3D GOOGLE EARTH</span>
                      <ExternalLink size={10} />
                    </a>
                  </div>
                ) : (
                  <svg viewBox="0 0 320 225" className="w-full h-full select-none">
                    {/* Subtle Grid */}
                    <defs>
                      <pattern id="brutalGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#EAE8E1" strokeWidth="0.8" />
                      </pattern>
                    </defs>
                    <rect width="320" height="225" fill="url(#brutalGrid)" />

                    {/* Parcel Contour */}
                    <polygon
                      points="30,28 280,18 302,192 44,202"
                      fill="none"
                      stroke="#171717"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                    />
                    <text x="34" y="216" fontSize="7.5" className="fill-[#777777] font-mono font-bold">
                      SITE CONTOUR (420.5 m²) // SETBACK: 1.5M
                    </text>

                    {/* Solar Ray (Real-time UTC solar position for reference site) */}
                    {activeLayer === "solar" && (
                      <g>
                        <line
                          x1={sunX}
                          y1={sunY}
                          x2={centerX}
                          y2={centerY}
                          stroke="#3157D5"
                          strokeWidth="1.5"
                          strokeDasharray="3 3"
                        />
                        <circle cx={sunX} cy={sunY} r="7" fill="#FFFFFF" stroke="#3157D5" strokeWidth="1.5" />
                        <circle cx={sunX} cy={sunY} r="2.5" fill="#3157D5" />
                        <text x="32" y="18" fontSize="7.5" className="fill-[#3157D5] font-mono font-bold">
                          AZIMUTH: {solarPos.azimuthDeg}° {solarPos.compass} · ELEV {solarPos.elevationDeg}°
                        </text>
                      </g>
                    )}

                    {/* Master Bedroom Partition */}
                    <rect
                      x="55"
                      y="45"
                      width="105"
                      height="75"
                      className={`transition-colors duration-200 stroke-[#171717] ${
                        activeLayer === "zoning"
                          ? "fill-[#3157D5]/20"
                          : "fill-[#FAF9F5]"
                      }`}
                      strokeWidth="1.5"
                    />
                    <text x="65" y="78" fontSize="9" className="fill-[#171717] font-mono font-bold">
                      MASTER BED
                    </text>
                    <text x="65" y="92" fontSize="7.5" className="fill-[#777777] font-mono">
                      4.2m × 3.8m [16.0 m²]
                    </text>

                    {/* Living Room */}
                    <rect
                      x="165"
                      y="45"
                      width="115"
                      height="90"
                      className={`transition-colors duration-200 stroke-[#171717] ${
                        activeLayer === "zoning"
                          ? "fill-[#10B981]/20"
                          : "fill-white"
                      }`}
                      strokeWidth="1.5"
                    />
                    <text x="175" y="85" fontSize="9" className="fill-[#171717] font-mono font-bold">
                      LIVING & DINING
                    </text>
                    <text x="175" y="99" fontSize="7.5" className="fill-[#777777] font-mono">
                      5.2m × 4.0m [20.8 m²]
                    </text>

                    {/* Kitchen */}
                    <rect
                      x="165"
                      y="140"
                      width="95"
                      height="50"
                      className={`transition-colors duration-200 stroke-[#171717] ${
                        activeLayer === "zoning"
                          ? "fill-[#F59E0B]/20"
                          : "fill-[#FAF9F5]"
                      }`}
                      strokeWidth="1.5"
                    />
                    <text x="173" y="168" fontSize="7.5" className="fill-[#171717] font-mono font-bold">
                      KITCHEN [9.5 m²]
                    </text>

                    {/* Ensuite Bath */}
                    <rect
                      x="55"
                      y="125"
                      width="60"
                      height="65"
                      className="fill-white stroke-[#171717]"
                      strokeWidth="1.2"
                    />
                    <text x="85" y="155" textAnchor="middle" fontSize="7" className="fill-[#171717] font-mono font-medium">
                      BATH
                    </text>
                    <text x="85" y="166" textAnchor="middle" fontSize="6.5" className="fill-[#777777] font-mono">
                      [4.8 m²]
                    </text>

                    {/* Circulation Egress */}
                    <rect
                      x="120"
                      y="125"
                      width="40"
                      height="65"
                      className="fill-[#3157D5]/10 stroke-[#3157D5]"
                      strokeWidth="1"
                      strokeDasharray="2 2"
                    />
                    <text x="140" y="155" textAnchor="middle" fontSize="6.5" className="fill-[#3157D5] font-mono font-bold">
                      EGRESS
                    </text>
                    <text x="140" y="166" textAnchor="middle" fontSize="6.5" className="fill-[#3157D5] font-mono">
                      (1.4m)
                    </text>
                  </svg>
                )}

                <div className="absolute top-2 right-2 font-mono text-[10px] bg-white px-2 py-0.5 border border-[#171717]">
                  LAYER:{" "}
                  <span className="font-bold text-[#3157D5] uppercase">
                    {activeLayer === "geo" ? "EARTH" : activeLayer}
                  </span>
                </div>
              </div>

              {/* Real-Time Satellite & Solar Telemetry Strip (Preset Reference Sites, No User Location Used) */}
              <div className="bg-white border border-[#171717] p-2.5 font-mono text-[11px] flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[#171717]">
                  <span className="inline-flex items-center gap-1.5 font-bold text-emerald-700">
                    <Globe size={13} className="text-[#3157D5]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                    UTC {now.toISOString().slice(11, 19)}
                  </span>
                  <span className="text-[#171717] font-semibold">
                    {formatLatitude(activeSite.latitude)}, {formatLongitude(activeSite.longitude)}
                  </span>
                  <span className="text-[#3157D5]">
                    SOLAR {solarPos.azimuthDeg}° {solarPos.compass}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-1 flex-shrink-0">
                  {activeLayer !== "geo" ? (
                    <button
                      type="button"
                      onClick={() => setActiveLayer("geo")}
                      className="px-2 py-1 text-[10px] font-bold uppercase border border-[#171717] bg-[#171717] text-white hover:bg-[#3157D5] transition-colors inline-flex items-center gap-1"
                    >
                      <Globe size={11} />
                      <span>EARTH VIEW</span>
                    </button>
                  ) : (
                    <>
                      {SURVEY_SITES.map((s, idx) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => setSiteIdx(idx)}
                          className={`px-1.5 py-0.5 text-[10px] font-bold uppercase border transition-colors ${
                            siteIdx === idx
                              ? "border-[#171717] bg-[#171717] text-white"
                              : "border-[#D4D1CA] bg-[#FAF9F5] text-[#777777] hover:text-[#171717]"
                          }`}
                        >
                          {s.label}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => setSatMode((m) => (m === "k" ? "h" : "k"))}
                        className="px-1.5 py-0.5 text-[10px] font-bold uppercase border border-[#D4D1CA] bg-[#FAF9F5] text-[#171717] hover:border-[#171717]"
                      >
                        {satMode === "k" ? "SAT" : "HYBRID"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowParcelOverlay((v) => !v)}
                        className={`px-1.5 py-0.5 text-[10px] font-bold uppercase border transition-colors ${
                          showParcelOverlay
                            ? "border-[#3157D5] bg-[#3157D5] text-white"
                            : "border-[#D4D1CA] bg-[#FAF9F5] text-[#171717]"
                        }`}
                      >
                        CONTOUR
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Status Telemetry Footer */}
              <div className="grid grid-cols-3 gap-2 font-mono text-center text-xs">
                <div className="p-2 bg-white border border-[#D4D1CA]">
                  <span className="text-[10px] text-[#777777] block">BUILT-UP</span>
                  <span className="font-bold text-[#171717]">51.1 m²</span>
                </div>
                <div className="p-2 bg-white border border-[#D4D1CA]">
                  <span className="text-[10px] text-[#777777] block">CIRCULATION</span>
                  <span className="font-bold text-[#171717]">11.8% (&lt;15%)</span>
                </div>
                <div className="p-2 bg-white border border-[#D4D1CA]">
                  <span className="text-[10px] text-[#777777] block">GEOMETRY</span>
                  <span className="font-bold text-emerald-600">VALIDATED</span>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* ============================================================== */}
        {/* PROJECTS 02 & 03: 2-COLUMN GRID                                 */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* ============================================================== */}
          {/* PROJECT 02 — YOLO OBJECT DETECTION SYSTEM                       */}
          {/* ============================================================== */}
          <div className="border border-[#171717] bg-white p-6 sm:p-8 flex flex-col justify-between shadow-brutal space-y-6">
            <div className="space-y-4">

              <div className="flex items-center justify-between border-b border-[#171717] pb-2 font-mono text-xs">
                <span className="bg-[#171717] text-white px-2 py-0.5 font-bold uppercase">
                  COMPUTER VISION
                </span>
                <span className="text-[#777777]">
                  PYTHON · OPENCV · YOLO · PYTORCH
                </span>
              </div>

              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-[#171717]">
                  YOLO-Based Real-Time Object Detection System
                </h3>
                <p className="font-mono text-xs text-[#3157D5] font-semibold mt-0.5">
                  Real-Time Detection & Defect Inspection Pipeline
                </p>
              </div>

              <p className="text-xs sm:text-sm text-[#262626] leading-relaxed">
                Trained and evaluated on a custom dataset of over 3,000+ annotated images across 4 object/defect classes. Optimized anchor boxes and inference thresholds to achieve 30 FPS edge processing speeds.
              </p>

              {/* Verified Metrics Telemetry Table */}
              <div className="border border-[#171717] bg-[#FAF9F5] p-4 space-y-3 font-mono">
                <div className="flex items-center justify-between text-xs font-bold text-[#171717] border-b border-[#D4D1CA] pb-2">
                  <span className="flex items-center gap-1.5 uppercase">
                    <Activity size={14} className="text-[#3157D5]" />
                    VERIFIED BENCHMARKS (TEST SPLIT)
                  </span>
                  <span className="text-[#777777] text-[10px]">3,000+ IMAGES</span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-2 bg-white border border-[#D4D1CA]">
                    <span className="text-[10px] text-[#777777] block">mAP@0.5</span>
                    <span className="text-sm font-bold text-[#3157D5]">0.86</span>
                  </div>
                  <div className="p-2 bg-white border border-[#D4D1CA]">
                    <span className="text-[10px] text-[#777777] block">mAP@0.5:0.95</span>
                    <span className="text-sm font-bold text-[#171717]">0.64</span>
                  </div>
                  <div className="p-2 bg-white border border-[#D4D1CA]">
                    <span className="text-[10px] text-[#777777] block">LATENCY / FPS</span>
                    <span className="text-sm font-bold text-emerald-600">~33ms (30 FPS)</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-xs pt-1">
                  <div className="p-2 bg-white border border-[#D4D1CA]">
                    <span className="text-[10px] text-[#777777] block">PRECISION</span>
                    <span className="font-bold text-[#171717]">91.3%</span>
                  </div>
                  <div className="p-2 bg-white border border-[#D4D1CA]">
                    <span className="text-[10px] text-[#777777] block">RECALL</span>
                    <span className="font-bold text-[#171717]">87.8%</span>
                  </div>
                  <div className="p-2 bg-white border border-[#D4D1CA]">
                    <span className="text-[10px] text-[#777777] block">F1-SCORE</span>
                    <span className="font-bold text-[#171717]">89.5%</span>
                  </div>
                </div>
              </div>

              {/* Class-Specific Results Selector */}
              <div className="space-y-2 font-mono text-xs">
                <span className="text-[10px] uppercase font-bold text-[#777777] block">
                  PER-CLASS EVALUATION BREAKDOWN:
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {yoloClasses.map((cls, idx) => (
                    <button
                      key={cls.name}
                      onClick={() => setSelectedYoloClass(idx)}
                      className={`p-1.5 text-left text-[11px] border transition-colors ${
                        selectedYoloClass === idx
                          ? "bg-[#171717] text-white border-[#171717] font-bold"
                          : "bg-white text-[#777777] border-[#D4D1CA] hover:text-[#171717]"
                      }`}
                    >
                      {cls.name}
                    </button>
                  ))}
                </div>

                <div className="p-2.5 bg-[#FAF9F5] border border-[#171717] flex items-center justify-between text-xs">
                  <span>Samples: <strong className="text-[#171717]">{yoloClasses[selectedYoloClass].samples}</strong></span>
                  <span>Precision: <strong className="text-[#171717]">{yoloClasses[selectedYoloClass].precision}</strong></span>
                  <span>F1: <strong className="text-[#3157D5]">{yoloClasses[selectedYoloClass].f1}</strong></span>
                </div>
              </div>

            </div>

            <div className="pt-4 border-t border-[#171717] flex items-center justify-between font-mono text-xs">
              <a
                href="https://github.com/ManikandanSenthil2005"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#171717] text-white hover:bg-[#3157D5] transition-colors"
              >
                <Github size={13} />
                <span>GITHUB REPO</span>
              </a>
              <span className="text-[11px] text-[#777777]">REAL-TIME 30 FPS PIPELINE</span>
            </div>
          </div>

          {/* ============================================================== */}
          {/* PROJECT 03 — EMPLOYEE MANAGEMENT SYSTEM                         */}
          {/* ============================================================== */}
          <div className="border border-[#171717] bg-white p-6 sm:p-8 flex flex-col justify-between shadow-brutal space-y-6">
            <div className="space-y-4">

              <div className="flex items-center justify-between border-b border-[#171717] pb-2 font-mono text-xs">
                <span className="bg-[#171717] text-white px-2 py-0.5 font-bold uppercase">
                  BACKEND ARCHITECTURE
                </span>
                <span className="text-[#777777]">
                  JAVA · SPRING BOOT · MYSQL · REST
                </span>
              </div>

              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-[#171717]">
                  Employee Management System
                </h3>
                <p className="font-mono text-xs text-[#3157D5] font-semibold mt-0.5">
                  Multi-Tier REST API & Relational Database Integration
                </p>
              </div>

              <p className="text-xs sm:text-sm text-[#262626] leading-relaxed">
                Backend application built with Spring Boot, Spring Data JPA, and MySQL. Implements multi-tier architecture (Controller, Service, Repository), DTO validation, and transaction management.
              </p>

              {/* Architecture Core Highlights */}
              <div className="space-y-2 font-mono text-xs">
                {[
                  {
                    title: "RESTful API Development",
                    desc: "Full CRUD operations with standard HTTP methods (GET, POST, PUT, DELETE) and centralized exception handling.",
                  },
                  {
                    title: "Database Integration & Normalization",
                    desc: "Normalized MySQL relational schema, Hibernate entity lifecycle management, and connection pooling.",
                  },
                  {
                    title: "Object-Oriented Design (SOLID)",
                    desc: "Clean separation of concerns, dependency injection, and reusable service contracts.",
                  },
                ].map((item) => (
                  <div key={item.title} className="p-3 bg-[#FAF9F5] border border-[#D4D1CA]">
                    <span className="font-bold text-[#171717] block mb-1">
                      {item.title}
                    </span>
                    <p className="text-[11px] text-[#777777] font-sans leading-normal">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>

              {/* REST API Contract Table */}
              <div className="border border-[#171717] bg-white p-3 font-mono text-xs space-y-1.5">
                <span className="text-[10px] text-[#777777] font-bold block uppercase">
                  REST API ENDPOINTS:
                </span>
                <div className="flex justify-between text-[11px] border-b border-[#D4D1CA] pb-1">
                  <span><strong className="text-emerald-700">GET</strong> /api/v1/employees</span>
                  <span className="text-[#777777]">Paginated Listing</span>
                </div>
                <div className="flex justify-between text-[11px] border-b border-[#D4D1CA] pb-1">
                  <span><strong className="text-blue-700">POST</strong> /api/v1/employees</span>
                  <span className="text-[#777777]">Validated DTO Create</span>
                </div>
                <div className="flex justify-between text-[11px] border-b border-[#D4D1CA] pb-1">
                  <span><strong className="text-amber-700">PUT</strong> /api/v1/employees/&#123;id&#125;</span>
                  <span className="text-[#777777]">Atomic Update</span>
                </div>
                <div className="flex justify-between text-[11px]">
                  <span><strong className="text-rose-700">DELETE</strong> /api/v1/employees/&#123;id&#125;</span>
                  <span className="text-[#777777]">Record Removal</span>
                </div>
              </div>

            </div>

            <div className="pt-4 border-t border-[#171717] flex items-center justify-between font-mono text-xs">
              <a
                href="https://github.com/ManikandanSenthil2005"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#171717] text-white hover:bg-[#3157D5] transition-colors"
              >
                <Github size={13} />
                <span>GITHUB REPO</span>
              </a>
              <span className="text-[11px] text-[#777777]">SPRING BOOT / JPA</span>
            </div>
          </div>

        </div>

      </div>

      <LandSenseModal
        open={landSenseModalOpen}
        onOpenChange={setLandSenseModalOpen}
      />
    </section>
  );
}
