import SectionHeader from "./SectionHeader";
import { ExternalLink, ShieldCheck } from "lucide-react";

interface CertificateItem {
  title: string;
  issuer: string;
  year: string;
  domain: string;
  link?: string;
  desc: string;
}

const CERTS: CertificateItem[] = [
  {
    title: "Oracle Cloud Infrastructure AI Foundations Associate",
    issuer: "Oracle",
    year: "2025",
    domain: "Artificial Intelligence",
    link: "https://drive.google.com/file/d/14LrM9UCbHpvA_VkWfvaguuh1LNai2YEz/view?usp=sharing",
    desc: "Foundations in machine learning lifecycle, deep learning architectures, and Oracle Cloud AI infrastructure.",
  },
  {
    title: "Data Analytics and Visualization Job Simulation",
    issuer: "Accenture",
    year: "2024",
    domain: "Data Analytics",
    link: "https://drive.google.com/file/d/1UR3q2qWFLLlnDF1f6lPfUZXnSNa-jGLA/view?usp=sharing",
    desc: "Data cleaning, exploratory data analysis (EDA), trend modeling, and stakeholder reporting.",
  },
  {
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte",
    year: "2024",
    domain: "Analytics & Systems",
    link: "https://drive.google.com/file/d/1JaHUjjWSEGE0clS2zfhk3p26fAxiaTRC/view?usp=sharing",
    desc: "Structured problem solving, analytical hypothesis testing, and business data analysis.",
  },
  {
    title: "EF SET English Certificate — B2 Level",
    issuer: "EF Standard English Test",
    year: "2024",
    domain: "Language Proficiency",
    desc: "Upper-intermediate CEFR B2 certified technical communication, reading comprehension, and professional discourse.",
  },
  {
    title: "JLPT Level N5 (Japanese Language)",
    issuer: "Japan Foundation / JEES",
    year: "2024 / 2025",
    domain: "Japanese Language",
    desc: "Competence in Japanese grammar, hiragana, katakana, essential kanji, and basic conversational etiquette.",
  },
];

export default function Certificates() {
  return (
    <section id="certifications" className="section-pad bg-transparent">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="CREDENTIALS"
          title="CERTIFICATIONS & QUALIFICATIONS."
          subtitle="Credentials from industry platforms and language proficiency bodies."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTS.map((cert) => (
            <div
              key={cert.title}
              className="bg-white border border-[#D4D1CA] p-5 flex flex-col justify-between hover:border-[#171717] transition-colors font-mono text-xs"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#D4D1CA] pb-2 mb-3">
                  <span className="font-bold text-[#3157D5] uppercase">{cert.domain}</span>
                  <span className="text-[10px] text-[#777777]">{cert.year}</span>
                </div>

                <h3 className="font-display font-bold text-sm text-[#171717] leading-snug mb-1">
                  {cert.title}
                </h3>

                <p className="text-[11px] text-[#777777] font-semibold mb-3">
                  {cert.issuer}
                </p>

                <p className="text-[#777777] text-[11px] font-sans leading-relaxed">
                  {cert.desc}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-[#D4D1CA] flex items-center justify-between text-[11px]">
                <span className="text-[#171717] font-semibold flex items-center gap-1">
                  <ShieldCheck size={12} className="text-emerald-600" />
                  CREDENTIAL
                </span>

                {cert.link ? (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#171717] hover:text-[#3157D5] font-bold"
                  >
                    <span>VIEW DOCUMENT</span>
                    <ExternalLink size={11} />
                  </a>
                ) : (
                  <span className="text-[#777777]">OFFICIAL SCORE</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
