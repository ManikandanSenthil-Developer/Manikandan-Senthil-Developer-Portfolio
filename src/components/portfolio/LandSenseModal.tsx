import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { AlertTriangle } from "lucide-react";

interface LandSenseModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function LandSenseModal({ open, onOpenChange }: LandSenseModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-6 sm:p-10 bg-[#F5F4EF] border border-[#171717] rounded-none shadow-brutal">
        <DialogHeader className="border-b border-[#171717] pb-4 text-left">
          <div className="font-mono text-xs text-[#3157D5] font-bold uppercase tracking-widest mb-1">
            PROJECT ARCHITECTURE & CASE STUDY
          </div>
          <DialogTitle className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#171717] uppercase">
            LANDSENSE: AI-DRIVEN GEO-ARCHITECTURAL DESIGN SYSTEM
          </DialogTitle>
          <DialogDescription className="font-mono text-xs text-[#777777] uppercase">
            Automated spatial floorplan synthesis from boundary contours & natural-language requirements.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-8 py-4 text-sm text-[#171717]">

          {/* Prototype Scope Notice */}
          <div className="p-4 bg-white border border-[#171717] font-mono text-xs space-y-1">
            <span className="font-bold text-[#171717] flex items-center gap-1.5 uppercase">
              <AlertTriangle size={14} className="text-[#3157D5]" />
              PROJECT CLASSIFICATION & SCOPE
            </span>
            <p className="text-[#777777] text-[11px] leading-relaxed">
              LandSense is developed as a <strong>conceptual pre-design decision-support prototype</strong> for spatial feasibility analysis. It is not intended as a certified building approval or structural engineering system.
            </p>
          </div>

          {/* Section 01: Problem Statement & Research Gap */}
          <div className="space-y-3">
            <div className="font-mono text-xs font-bold uppercase text-[#171717] tracking-wider border-b border-[#D4D1CA] pb-1">
              PROBLEM DEFINITION & RESEARCH GAP
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
              <div className="p-4 bg-white border border-[#D4D1CA]">
                <span className="font-bold text-[#171717] block mb-1 uppercase">THE ARCHITECTURAL PROBLEM</span>
                <p className="text-[#777777] text-[11px] leading-relaxed font-sans">
                  Translating client text requirements onto complex site contours requires extensive manual geometric drafting. Iterating on room setbacks, access egress, and solar illumination can take days to weeks per project.
                </p>
              </div>
              <div className="p-4 bg-white border border-[#D4D1CA]">
                <span className="font-bold text-[#3157D5] block mb-1 uppercase">THE RESEARCH GAP</span>
                <p className="text-[#777777] text-[11px] leading-relaxed font-sans">
                  Standard generative image models frequently generate physically invalid walls and impossible layouts. LandSense implements a <strong>hybrid procedural and constraint-satisfaction validation pipeline</strong> with mathematical guarantees.
                </p>
              </div>
            </div>
          </div>

          {/* Section 02: 5-Stage Processing Pipeline */}
          <div className="space-y-3">
            <div className="font-mono text-xs font-bold uppercase text-[#171717] tracking-wider border-b border-[#D4D1CA] pb-1">
              PROCESSING PIPELINE
            </div>

            <div className="border border-[#171717] divide-y divide-[#D4D1CA] bg-white">
              {[
                {
                  step: "STAGE 1",
                  title: "Computer Vision & Geospatial Extraction",
                  tech: "OpenCV · GeoPandas · Shapely",
                  desc: "Extracts plot coordinates, edge angles, road access vectors, and setback thresholds from drone or satellite imagery.",
                },
                {
                  step: "STAGE 2",
                  title: "Natural-Language Requirement Parsing",
                  tech: "NLP Tokenizer · Formal Graph Schema",
                  desc: "Converts natural-language client briefs into structured JSON adjacency matrices, daylight priorities, and room dimension boundaries.",
                },
                {
                  step: "STAGE 3",
                  title: "Hybrid Procedural & Learned Layout Generation",
                  tech: "Recursive Subdivision · Graph Layout",
                  desc: "Dual-pass generator: deep learned macro-zoning models partition functional zones, followed by procedural tree partitioning.",
                },
                {
                  step: "STAGE 4",
                  title: "Deterministic Geometric Validation Layer",
                  tech: "Mathematical Polygon Topology Checks",
                  desc: "Strict automated validation checking non-overlap, minimum 1.2m egress corridors, and solar ingress compliance.",
                },
                {
                  step: "STAGE 5",
                  title: "SVG Visualization & Architectural PDF Export",
                  tech: "Vector Engine · ReportLab Engine",
                  desc: "Generates resolution-independent SVG floorplans with dynamic room metrics and exports architectural documentation PDFs.",
                },
              ].map((s) => (
                <div key={s.step} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-xs">
                  <div className="space-y-1 max-w-xl">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#3157D5]">{s.step}</span>
                      <span className="font-bold text-[#171717]">{s.title}</span>
                    </div>
                    <p className="text-[#777777] text-[11px] font-sans leading-relaxed">{s.desc}</p>
                  </div>
                  <span className="text-[10px] text-[#171717] bg-[#EAE8E1] px-2 py-1 border border-[#D4D1CA] self-start sm:self-center">
                    {s.tech}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Section 03: Verified Technology Stack */}
          <div className="space-y-3">
            <div className="font-mono text-xs font-bold uppercase text-[#171717] tracking-wider border-b border-[#D4D1CA] pb-1">
              SYSTEM ARCHITECTURE & TECHNOLOGY STACK
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
              <div className="p-3 bg-white border border-[#D4D1CA]">
                <span className="text-[10px] text-[#777777] block">CORE LOGIC</span>
                <span className="font-bold text-[#171717]">Python 3.10+</span>
                <p className="text-[10px] text-[#777777] mt-1 font-sans">Algorithms & spatial graphs</p>
              </div>
              <div className="p-3 bg-white border border-[#D4D1CA]">
                <span className="text-[10px] text-[#777777] block">IMAGE PIPELINE</span>
                <span className="font-bold text-[#171717]">OpenCV & Shapely</span>
                <p className="text-[10px] text-[#777777] mt-1 font-sans">Contour & polygon topology</p>
              </div>
              <div className="p-3 bg-white border border-[#D4D1CA]">
                <span className="text-[10px] text-[#777777] block">WEB SERVICE</span>
                <span className="font-bold text-[#171717]">FastAPI / REST</span>
                <p className="text-[10px] text-[#777777] mt-1 font-sans">Stateless geometric endpoints</p>
              </div>
              <div className="p-3 bg-white border border-[#D4D1CA]">
                <span className="text-[10px] text-[#777777] block">EXPORT FORMATS</span>
                <span className="font-bold text-[#171717]">SVG & ReportLab</span>
                <p className="text-[10px] text-[#777777] mt-1 font-sans">Vector blueprints & PDF reports</p>
              </div>
            </div>
          </div>

          {/* Section 04: Limitations & Future Improvements */}
          <div className="space-y-3">
            <div className="font-mono text-xs font-bold uppercase text-[#171717] tracking-wider border-b border-[#D4D1CA] pb-1">
              RESULTS, LIMITATIONS & FUTURE WORK
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
              <div className="p-4 bg-white border border-[#D4D1CA] space-y-2">
                <span className="font-bold text-[#171717] uppercase block">CURRENT LIMITATIONS</span>
                <ul className="space-y-1 text-[#777777] text-[11px] font-sans list-disc pl-4">
                  <li>Single-story residential floorplans currently tested; multi-story layouts under development.</li>
                  <li>Assumes orthogonal room configurations; acute non-orthogonal boundaries are regularized.</li>
                  <li>Municipal zoning setback regulations must be supplied via initial parameters.</li>
                </ul>
              </div>
              <div className="p-4 bg-white border border-[#D4D1CA] space-y-2">
                <span className="font-bold text-[#3157D5] uppercase block">FUTURE IMPROVEMENTS</span>
                <ul className="space-y-1 text-[#777777] text-[11px] font-sans list-disc pl-4">
                  <li>Direct IFC / BIM export compatibility for Revit and ArchiCAD interoperability.</li>
                  <li>Multi-agent optimization for complex multi-zone constraints.</li>
                  <li>WebGL-based 3D volumetric extrusion from generated 2D SVG plans.</li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </DialogContent>
    </Dialog>
  );
}
