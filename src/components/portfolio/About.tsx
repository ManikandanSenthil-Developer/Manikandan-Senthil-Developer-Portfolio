import SectionHeader from "./SectionHeader";

export default function About() {
  const principles = [
    {
      title: "Backend & Systems",
      text: "Multi-tier services with Java and Spring Boot, normalized relational schemas with MySQL, and explicit transaction management.",
    },
    {
      title: "Computer Vision & Edge ML",
      text: "Real-time object detection with YOLO and OpenCV; model evaluation on 3,000+ custom annotated frames with latency optimization.",
    },
    {
      title: "Spatial & Geospatial AI",
      text: "Satellite imagery parcel boundary extraction, topological analysis, and procedural layout generation with geometric validation.",
    },
    {
      title: "Enterprise Workflows",
      text: "ServiceNow platform administration, Access Control Lists (ACLs), Business Rules, and automated Flow Designer orchestrations.",
    },
  ];

  return (
    <section id="about" className="section-pad bg-transparent">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="ABOUT"
          title="ENGINEERING BACKGROUND & TECHNICAL FOCUS."
          subtitle="Focused on backend engineering, applied artificial intelligence, and computer vision."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

          {/* Left Column (6 cols): Narrative & Languages */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-4 text-base text-[#262626] leading-relaxed font-normal">
              <p>
                I am an <strong className="font-semibold text-[#171717]">Artificial Intelligence & Data Science student</strong> at Panimalar Engineering College, Chennai, expected to graduate in 2027. My technical foundation centers on backend architecture, applied AI, and computer vision.
              </p>
              <p>
                In backend engineering, I work with <strong className="font-semibold text-[#171717]">Java, Spring Boot, REST APIs, and MySQL</strong> to design normalized schemas, robust services, and structured data pipelines. In computer vision, I build and evaluate detection models using <strong className="font-semibold text-[#171717]">YOLO, OpenCV, and PyTorch</strong>, focusing on real-time inference and deterministic spatial geometry.
              </p>
              <p>
                My practical experience includes contributing to the DineIQ platform during my Java internship at <strong className="font-semibold text-[#171717]">SmartX Technologies</strong> (Aptpath Program) and completing the <strong className="font-semibold text-[#171717]">ServiceNow</strong> CSA track covering ITSM administration and automated workflows.
              </p>
            </div>

            <div className="pt-4 border-t border-[#D4D1CA] flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
              <span className="font-bold text-[#171717] uppercase">LANGUAGES:</span>
              <span className="text-[#777777]">
                English (EF SET B2 Certified) · Japanese (JLPT N5 Qualified)
              </span>
            </div>
          </div>

          {/* Right Column (6 cols): Core Technical Pillars */}
          <div className="lg:col-span-6">
            <h3 className="font-mono text-xs uppercase font-bold text-[#171717] tracking-wider mb-4">
              CORE TECHNICAL PILLARS
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {principles.map((p) => (
                <div
                  key={p.title}
                  className="p-4 bg-white border border-[#D4D1CA] hover:border-[#171717] transition-colors space-y-1.5"
                >
                  <h4 className="font-display font-bold text-sm text-[#171717]">
                    {p.title}
                  </h4>
                  <p className="text-xs text-[#777777] leading-relaxed">
                    {p.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
