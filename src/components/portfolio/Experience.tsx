import SectionHeader from "./SectionHeader";

interface ExperienceItem {
  company: string;
  program: string;
  role: string;
  period: string;
  location: string;
  description: string;
  technologies: string[];
  contributions: string[];
}

const EXPERIENCES: ExperienceItem[] = [
  {
    company: "SmartX Technologies",
    program: "Aptpath Internship Program",
    role: "Java Intern",
    period: "June 2026 – August 2026",
    location: "Chennai, India",
    description:
      "Core backend engineering contributor on DineIQ, an AI-assisted restaurant and hospitality management system engineered to orchestrate real-time reservations and inventory allocation.",
    technologies: ["Java", "Spring Boot", "RESTful APIs", "MySQL", "OOP", "AI Integration"],
    contributions: [
      "Engineered backend REST endpoints for table reservations, guest queue management, and dynamic seating assignments.",
      "Architected relational schemas in MySQL enforcing transaction atomicity across simultaneous guest check-ins and billing orders.",
      "Collaborated on integrating backend order processing pipelines with AI demand forecasting models to optimize supply procurement.",
      "Adhered to enterprise Java standards through code reviews, unit testing, and agile sprint deliveries.",
    ],
  },
  {
    company: "ServiceNow",
    program: "Certified System Administrator (CSA) Track",
    role: "CSA-Track Intern",
    period: "September 2025 – October 2025",
    location: "Remote / Hybrid",
    description:
      "Enterprise platform administration internship focused on IT Service Management (ITSM) lifecycles, security architecture, and automated workflow orchestration.",
    technologies: ["ServiceNow Platform", "ITSM", "ACLs", "Business Rules", "Flow Designer", "JavaScript"],
    contributions: [
      "Configured IT Service Management (ITSM) modules including Incident, Problem, and Change Management lifecycles.",
      "Implemented Access Control Lists (ACLs) and role-based policies to protect enterprise data and record security.",
      "Authored server-side Business Rules and client scripts to automate routine record validations and field calculations.",
      "Orchestrated automated workflows using ServiceNow Flow Designer to eliminate manual handoffs.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section-pad bg-transparent">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="EXPERIENCE"
          title="PROFESSIONAL EXPERIENCE."
          subtitle="Internship roles in backend development and enterprise platform administration."
        />

        <div className="space-y-8">
          {EXPERIENCES.map((exp) => (
            <div
              key={exp.company}
              className="border border-[#171717] bg-white p-6 sm:p-8 shadow-brutal space-y-5"
            >
              {/* Header */}
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 border-b border-[#D4D1CA] pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-white bg-[#171717] px-2 py-0.5 uppercase">
                      {exp.company}
                    </span>
                    <span className="font-mono text-xs text-[#777777]">
                      / {exp.program}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#171717] mt-1">
                    {exp.role}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#777777]">
                  <span className="bg-[#FAF9F5] px-2.5 py-1 border border-[#D4D1CA] text-[#171717] font-semibold">
                    {exp.period}
                  </span>
                  <span>{exp.location}</span>
                </div>
              </div>

              {/* Context Summary */}
              <p className="text-xs sm:text-sm text-[#262626] leading-relaxed">
                {exp.description}
              </p>

              {/* Tech Badges */}
              <div className="flex flex-wrap gap-1.5">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[11px] px-2 py-0.5 bg-[#FAF9F5] border border-[#D4D1CA] text-[#171717]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Contributions */}
              <div className="pt-2 font-mono text-xs">
                <span className="text-[10px] uppercase font-bold text-[#777777] block mb-2">
                  KEY RESPONSIBILITIES & CONTRIBUTIONS:
                </span>
                <ul className="space-y-1.5">
                  {exp.contributions.map((c, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-[#262626] font-sans">
                      <span className="font-mono text-[#3157D5] font-bold mt-0.5">&gt;</span>
                      <span className="leading-relaxed">{c}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
