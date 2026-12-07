import { Download, Briefcase, GraduationCap } from "lucide-react";
import SectionHeader from "./SectionHeader";

const EXPERIENCE = [
  {
    role: "Data Analyst Intern",
    company: "Oasis Infobyte Pvt Ltd",
    period: "Dec 2024 – Jan 2025",
    highlights: [
      "Worked with Python, SQL, Power BI, and MS Excel to analyze business datasets.",
      "Performed data cleaning, exploratory data analysis (EDA), and basic visualizations.",
      "Built interactive dashboards and reports to present insights clearly.",
    ],
  },
  {
    role: "Data Analytics & Visualization Job Simulation",
    company: "Tata (Forage)",
    period: "May 2024",
    highlights: [
      "Completed a virtual job simulation focused on data analysis and business insights.",
      "Practiced data interpretation, visualization techniques, and stakeholder-style reporting.",
      "Gained exposure to real-world analytics tasks used in consulting environments.",
    ],
  },
  {
    role: "Data Analytics Job Simulation",
    company: "Deloitte (Forage)",
    period: "2024",
    highlights: [
      "Worked on simulated business and financial datasets to solve analytical problems.",
      "Applied structured analytical thinking to derive insights from raw data.",
      "Presented findings using clear explanations and visual summaries.",
    ],
  },
];

const EDUCATION = [
  {
    degree: "B.Tech Artificial Intelligence & Data Science",
    institution: "Panimalar Engineering College,Chennai",
    period: "2023 – 2027",
    note: "Graduated with Honors – GPA 8.0/10.0",
  },
];

export default function Resume() {
  return (
    <section id="resume" className="section-pad" style={{ background: "hsl(var(--background))" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <SectionHeader
            eyebrow="Resume"
            title="Experience & Education"
            subtitle="Career trajectory and academic background."
          />
          <a
            href="https://drive.google.com/file/d/1OIHw3_2D-dpA06Yczcyurc7hROrxm5Dc/view?usp=sharing"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold flex-shrink-0 transition-all hover:opacity-90"
            style={{
              background: "var(--gradient-accent)",
              color: "hsl(var(--primary-foreground))",
              boxShadow: "0 4px 14px hsl(var(--primary)/0.2)",
            }}
          >
            <Download size={14} />
            Download PDF
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Experience timeline */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-7">
              <Briefcase size={16} style={{ color: "hsl(var(--text-accent))" }} />
              <p className="text-sm font-semibold uppercase tracking-widest" style={{ color: "hsl(var(--text-accent))" }}>
                Internship Experience
              </p>
            </div>
            <ol className="relative border-l" style={{ borderColor: "hsl(var(--border))" }}>
              {EXPERIENCE.map((job, i) => (
                <li key={i} className="mb-9 ml-5">
                  <span
                    className="absolute -left-2.5 w-5 h-5 rounded-full border-2 flex items-center justify-center"
                    style={{
                      background: "hsl(var(--surface))",
                      borderColor: "hsl(var(--primary))",
                    }}
                  >
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ background: "hsl(var(--primary))" }}
                    />
                  </span>
                  <div className="ml-2">
                    <p className="text-xs font-medium mb-1" style={{ color: "hsl(var(--text-muted))" }}>
                      {job.period}
                    </p>
                    <h3 className="heading-md" style={{ color: "hsl(var(--text-heading))" }}>
                      {job.role}
                    </h3>
                    <p className="text-sm font-medium mb-3" style={{ color: "hsl(var(--text-accent))" }}>
                      {job.company}
                    </p>
                    <ul className="space-y-1.5">
                      {job.highlights.map((h, j) => (
                        <li key={j} className="flex gap-2 text-sm" style={{ color: "hsl(var(--text-body))" }}>
                          <span className="flex-shrink-0 mt-2 w-1 h-1 rounded-full" style={{ background: "hsl(var(--primary))" }} />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Education */}
          <div>
            <div className="flex items-center gap-2 mb-7">
              <GraduationCap size={16} style={{ color: "hsl(var(--text-accent))" }} />
              <p className="text-sm font-semibold uppercase tracking-widest" style={{ color: "hsl(var(--text-accent))" }}>
                Education
              </p>
            </div>
            {EDUCATION.map((edu, i) => (
              <div
                key={i}
                className="rounded-xl p-5"
                style={{
                  background: "hsl(var(--surface))",
                  border: "1px solid hsl(var(--border))",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                <p className="text-xs font-medium mb-1" style={{ color: "hsl(var(--text-muted))" }}>
                  {edu.period}
                </p>
                <h3 className="heading-md mb-1" style={{ color: "hsl(var(--text-heading))" }}>
                  {edu.degree}
                </h3>
                <p className="text-sm font-medium mb-2" style={{ color: "hsl(var(--text-accent))" }}>
                  {edu.institution}
                </p>
                <p className="text-sm" style={{ color: "hsl(var(--text-body))" }}>
                  {edu.note}
                </p>
              </div>
            ))}

            {/* Key achievements */}
            <div className="mt-6 rounded-xl p-5" style={{ background: "hsl(var(--primary-light))", border: "1px solid hsl(var(--primary)/0.15)" }}>
              <p className="text-sm font-semibold uppercase tracking-widest mb-4" style={{ color: "hsl(var(--primary))" }}>
                Key Achievements
              </p>
              <ul className="space-y-2.5">
                {[
                  "Ideathon participant & idea presenter",
                  "Video Editor for an International Conference",
                  "Produced professional conference video content"
                ].map((a) => (
                  <li key={a} className="flex gap-2 text-sm font-medium" style={{ color: "hsl(var(--primary))" }}>
                    <span className="flex-shrink-0 mt-2 w-1.5 h-1.5 rounded-full" style={{ background: "hsl(var(--primary))" }} />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
