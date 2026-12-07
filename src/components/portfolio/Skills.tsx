import SectionHeader from "./SectionHeader";

interface SkillCategory {
  category: string;
  description: string;
  skills: { name: string; context: string }[];
}

const CATEGORIES: SkillCategory[] = [
  {
    category: "PROGRAMMING",
    description: "Languages for backend services, algorithm development, and pipelines.",
    skills: [
      { name: "Java", context: "OOP & Spring Boot" },
      { name: "Python", context: "CV Pipelines & ML" },
      { name: "SQL", context: "Relational Queries & Schemas" },
    ],
  },
  {
    category: "BACKEND",
    description: "RESTful services, multi-tier architecture, and clean design patterns.",
    skills: [
      { name: "Spring Boot", context: "REST APIs & JPA" },
      { name: "REST APIs", context: "HTTP Contracts & Status Codes" },
      { name: "OOP", context: "SOLID Principles & Architecture" },
    ],
  },
  {
    category: "DATABASE",
    description: "Relational data persistence, schema normalization, and ACID properties.",
    skills: [
      { name: "MySQL", context: "Relational Storage" },
      { name: "DBMS", context: "Schema Design & Indexing" },
    ],
  },
  {
    category: "AI / ML & COMPUTER VISION",
    description: "Neural network inference, image processing, and geospatial analysis.",
    skills: [
      { name: "Machine Learning", context: "Model Training & Evaluation" },
      { name: "YOLO", context: "Real-Time Object Detection" },
      { name: "OpenCV", context: "Contour & Image Processing" },
      { name: "TensorFlow", context: "Deep Learning Models" },
      { name: "PyTorch", context: "Inference & Evaluation" },
      { name: "Geospatial Analysis", context: "Vector & Polygon Processing" },
    ],
  },
  {
    category: "ANALYTICS",
    description: "Exploratory data analysis, cleaning, and metric visualization.",
    skills: [
      { name: "Power BI", context: "Telemetry & Dashboards" },
      { name: "EDA", context: "Exploratory Data Analysis" },
      { name: "Data Cleaning", context: "Preprocessing & Filtering" },
      { name: "Statistical Analysis", context: "Quantitative Metrics" },
    ],
  },
  {
    category: "TOOLS & PLATFORMS",
    description: "Enterprise workflow automation, version control, and CAD drafting.",
    skills: [
      { name: "GitHub", context: "Version Control & Review" },
      { name: "ServiceNow", context: "ITSM, ACLs, Flow Designer" },
      { name: "AutoCAD", context: "Technical Drafting & Schematics" },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section-pad bg-transparent">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="EXPERTISE"
          title="TECHNICAL SKILLS & COMPETENCIES."
          subtitle="Technologies applied across backend services, computer vision pipelines, and database systems."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.category}
              className="bg-white border border-[#D4D1CA] p-5 flex flex-col justify-between hover:border-[#171717] transition-colors"
            >
              <div>
                <div className="border-b border-[#D4D1CA] pb-2 mb-3 font-mono text-xs">
                  <span className="font-bold text-[#171717] tracking-wider">{cat.category}</span>
                </div>

                <p className="text-xs text-[#777777] mb-4 leading-relaxed font-sans">
                  {cat.description}
                </p>

                <div className="space-y-2">
                  {cat.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="p-2 bg-[#FAF9F5] border border-[#D4D1CA] flex items-center justify-between font-mono text-xs"
                    >
                      <span className="font-bold text-[#171717]">{skill.name}</span>
                      <span className="text-[10px] text-[#777777]">{skill.context}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
