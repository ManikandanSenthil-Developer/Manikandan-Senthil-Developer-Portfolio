import { Github, Linkedin, Mail, ArrowUp, FileText } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 bg-[#F5F4EF]/85 backdrop-blur-[1px] border-t border-[#171717] py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-[#D4D1CA]">
          
          {/* Identity */}
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-[#171717]" />
              <span className="font-display font-bold text-base tracking-tight text-[#171717] uppercase">
                Manikandan Senthil
              </span>
            </div>
            <p className="font-mono text-xs text-[#777777] uppercase">
              AI & Software Engineer · Backend Development · Computer Vision
            </p>
          </div>

          {/* Direct Links */}
          <div className="flex flex-wrap items-center gap-5 font-mono text-xs">
            <a
              href="https://github.com/ManikandanSenthil2005"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#171717] hover:text-[#3157D5] font-bold transition-colors inline-flex items-center gap-1"
            >
              <Github size={13} />
              <span>GITHUB</span>
            </a>
            <a
              href="https://www.linkedin.com/in/manikandansenthil2005/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#171717] hover:text-[#3157D5] font-bold transition-colors inline-flex items-center gap-1"
            >
              <Linkedin size={13} />
              <span>LINKEDIN</span>
            </a>
            <a
              href="mailto:2023pecai442@gmail.com"
              className="text-[#171717] hover:text-[#3157D5] font-bold transition-colors inline-flex items-center gap-1"
            >
              <Mail size={13} />
              <span>EMAIL</span>
            </a>
            <a
              href="https://drive.google.com/file/d/1OIHw3_2D-dpA06Yczcyurc7hROrxm5Dc/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#171717] hover:text-[#3157D5] font-bold transition-colors inline-flex items-center gap-1"
            >
              <FileText size={13} />
              <span>RESUME</span>
            </a>

            <div className="h-4 w-[1px] bg-[#D4D1CA] hidden sm:block" />

            <a
              href="#hero"
              className="inline-flex items-center gap-1 px-2.5 py-1 bg-white border border-[#171717] text-[#171717] hover:bg-[#3157D5] hover:text-white transition-colors"
            >
              <span>TOP</span>
              <ArrowUp size={12} />
            </a>
          </div>

        </div>

        {/* Dynamic Legal & Colophon */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] text-[#777777]">
          <span>
            © {currentYear} MANIKANDAN SENTHIL. ALL RIGHTS RESERVED.
          </span>
          <span className="text-[#171717]">
            AI & SOFTWARE ENGINEER
          </span>
        </div>

      </div>
    </footer>
  );
}
