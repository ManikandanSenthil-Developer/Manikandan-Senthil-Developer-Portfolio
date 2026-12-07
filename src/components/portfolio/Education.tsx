import SectionHeader from "./SectionHeader";

export default function Education() {
  const coursework = [
    "Data Structures & Algorithms",
    "Object-Oriented Programming (Java)",
    "Database Management Systems & SQL",
    "Machine Learning & Statistical Modeling",
    "Computer Vision & Image Processing",
    "Operating Systems & Process Scheduling",
    "Computer Networks & Protocols",
    "Software Engineering & System Design",
  ];

  return (
    <section id="education" className="section-pad bg-transparent">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="EDUCATION"
          title="ACADEMIC BACKGROUND."
          subtitle="Undergraduate degree in Artificial Intelligence and Data Science at Panimalar Engineering College."
        />

        <div className="border border-[#171717] bg-white p-6 sm:p-8 shadow-brutal">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            {/* Degree & Institution */}
            <div className="lg:col-span-8 space-y-4">
              <div className="border-b border-[#D4D1CA] pb-3">
                <span className="font-mono text-xs font-bold text-[#3157D5] uppercase block">
                  UNDERGRADUATE DEGREE
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#171717] uppercase mt-1">
                  Panimalar Engineering College
                </h3>
                <p className="font-mono text-xs sm:text-sm font-semibold text-[#171717] mt-1">
                  B.Tech Artificial Intelligence & Data Science · Expected 2027
                </p>
                <p className="font-mono text-xs text-[#777777] mt-0.5">
                  Chennai, Tamil Nadu, India · 2023 – 2027
                </p>
              </div>

              <p className="text-xs sm:text-sm text-[#262626] leading-relaxed">
                Four-year engineering curriculum focused on computational intelligence, probabilistic modeling, distributed backend design, and applied machine learning systems.
              </p>

              {/* Coursework Matrix */}
              <div className="pt-2 font-mono text-xs">
                <span className="text-[10px] uppercase font-bold text-[#777777] block mb-2">
                  KEY ACADEMIC COURSEWORK:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {coursework.map((course) => (
                    <div
                      key={course}
                      className="p-2 bg-[#FAF9F5] border border-[#D4D1CA] text-xs text-[#171717] flex items-center gap-2"
                    >
                      <span className="text-[#3157D5] font-bold">&gt;</span>
                      <span>{course}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Academic Standing */}
            <div className="lg:col-span-4 bg-[#FAF9F5] border border-[#171717] p-5 space-y-4 font-mono text-xs">
              <div className="border-b border-[#171717] pb-3">
                <span className="text-[#777777] text-[10px] uppercase block">
                  ACADEMIC STANDING
                </span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-4xl font-extrabold text-[#171717]">7.80</span>
                  <span className="text-xs text-[#777777]">/ 10.0 CGPA</span>
                </div>
              </div>

              <div className="space-y-2 text-[11px] text-[#777777]">
                <p>
                  <strong className="text-[#171717]">PROGRAM:</strong> B.Tech in Artificial Intelligence & Data Science.
                </p>
                <p>
                  <strong className="text-[#171717]">AFFILIATION:</strong> Anna University Autonomous Engineering Curriculum.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
