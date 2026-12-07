import { ArrowRight, FileText, Github, Linkedin, Mail, ArrowDownRight, Terminal } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 border-b border-[#D4D1CA] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Metadata Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D4D1CA] pb-4 mb-10 font-mono text-xs uppercase tracking-wider text-[#777777]">
          <div className="flex items-center gap-2 text-[#171717] font-semibold">
            <span className="w-2 h-2 bg-[#171717]" />
            <span>PANIMALAR ENGINEERING COLLEGE · 2027</span>
          </div>

          <div className="inline-flex items-center gap-1.5 text-[#171717] font-semibold bg-white px-2 py-0.5 border border-[#D4D1CA]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
            <span>STATUS: AVAILABLE FOR ROLES</span>
          </div>
        </div>

        {/* Hero Headline & Editorial Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

          {/* Left Column (8 cols): Headline & Core Narrative */}
          <div className="lg:col-span-8 space-y-6">

            {/* Supporting Subheading */}
            <p className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#3157D5]">
              AI & Software Engineering | Backend Development | Computer Vision
            </p>

            {/* Oversized Headline */}
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#171717] uppercase leading-[0.98]">
              ENGINEERING
              <br />
              INTELLIGENT
              <br />
              SYSTEMS.
            </h1>

            {/* Short Introduction */}
            <p className="text-base sm:text-lg text-[#262626] max-w-2xl leading-relaxed pt-2">
              I build practical software systems at the intersection of backend engineering,
              artificial intelligence and computer vision.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 font-mono text-xs font-bold text-white bg-[#171717] hover:bg-[#3157D5] transition-colors border border-[#171717]"
              >
                <span>VIEW SELECTED WORK</span>
                <ArrowRight size={14} />
              </a>

              <a
                href="https://drive.google.com/file/d/1OIHw3_2D-dpA06Yczcyurc7hROrxm5Dc/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 font-mono text-xs font-bold text-[#171717] bg-white hover:bg-[#FAF9F5] border border-[#171717] transition-colors"
              >
                <FileText size={14} />
                <span>DOWNLOAD RESUME</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-4 py-3 font-mono text-xs font-semibold text-[#171717] hover:text-[#3157D5] transition-colors"
              >
                <span>CONTACT</span>
                <ArrowDownRight size={14} />
              </a>
            </div>

            {/* Direct Verified Social Profiles */}
            <div className="pt-6 border-t border-[#D4D1CA] flex flex-wrap items-center gap-6 font-mono text-xs text-[#777777]">
              <span>CONNECT:</span>
              <a
                href="https://github.com/ManikandanSenthil2005"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#171717] hover:text-[#3157D5] font-semibold transition-colors"
              >
                <Github size={14} />
                <span>GITHUB</span>
              </a>
              <a
                href="https://www.linkedin.com/in/manikandansenthil2005/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#171717] hover:text-[#3157D5] font-semibold transition-colors"
              >
                <Linkedin size={14} />
                <span>LINKEDIN</span>
              </a>
              <a
                href="mailto:2023pecai442@gmail.com"
                className="inline-flex items-center gap-1 text-[#171717] hover:text-[#3157D5] font-semibold transition-colors"
              >
                <Mail size={14} />
                <span>2023PECAI442@GMAIL.COM</span>
              </a>
            </div>

          </div>

          {/* Right Column (4 cols): System Overview Panel */}
          <div className="lg:col-span-4 bg-white border border-[#171717] p-5 shadow-brutal space-y-4">

            <div className="flex items-center justify-between border-b border-[#171717] pb-3">
              <span className="font-mono text-xs font-bold uppercase text-[#171717] flex items-center gap-2">
                <Terminal size={14} className="text-[#3157D5]" />
                TECHNICAL SPECIFICATION
              </span>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="border-b border-[#D4D1CA] pb-2">
                <span className="text-[#777777] text-[10px] block uppercase">ENGINEERING FOCUS</span>
                <span className="font-bold text-[#171717]">Backend + Computer Vision</span>
              </div>

              <div className="border-b border-[#D4D1CA] pb-2">
                <span className="text-[#777777] text-[10px] block uppercase">FLAGSHIP PROJECT</span>
                <span className="font-bold text-[#3157D5]">LandSense Geo-Arch System</span>
              </div>

              <div className="border-b border-[#D4D1CA] pb-2">
                <span className="text-[#777777] text-[10px] block uppercase">COMPUTER VISION</span>
                <span className="font-bold text-[#171717]">YOLO / ~33ms Inference Latency</span>
              </div>

              <div className="border-b border-[#D4D1CA] pb-2">
                <span className="text-[#777777] text-[10px] block uppercase">LANGUAGES</span>
                <span className="font-bold text-[#171717]">Java · Python · SQL</span>
              </div>

              <div>
                <span className="text-[#777777] text-[10px] block uppercase">LANGUAGES CERTIFIED</span>
                <span className="font-bold text-[#171717]">English (B2) · Japanese (N5)</span>
              </div>
            </div>

            <div className="pt-3 border-t border-[#171717] bg-[#FAF9F5] p-3 text-[11px] font-mono text-[#777777] leading-relaxed">
              B.Tech in Artificial Intelligence & Data Science, Panimalar Engineering College (Expected 2027).
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
