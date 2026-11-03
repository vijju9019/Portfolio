import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Download,
  Printer,
  Copy,
  Check,
  ExternalLink,
  ArrowLeft,
  FileText,
  Eye,
  Briefcase,
  GraduationCap,
  Code2,
  Trophy,
  Award,
  Layers,
  Phone,
  Mail,
  MapPin,
} from 'lucide-react';
import { Github, Linkedin } from '@/components/Icons';
import { resumeData } from '@/data/resume';

type ViewMode = 'paper' | 'interactive' | 'pdf';

export default function ResumePage() {
  const [viewMode, setViewMode] = useState<ViewMode>('paper');
  const [copied, setCopied] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleCopyMarkdown = () => {
    const md = `# ${resumeData.name}
${resumeData.location} - ${resumeData.pincode} | ${resumeData.phone}
${resumeData.email} | LinkedIn: ${resumeData.linkedin} | GitHub: ${resumeData.github}

## SUMMARY
${resumeData.summary}

## EDUCATION
${resumeData.education
  .map(
    (e) =>
      `### ${e.degree}, ${e.institution} (${e.period})${e.grade ? ` | ${e.grade}` : ''}${
        e.coursework ? `\nCoursework: ${e.coursework.join(', ')}` : ''
      }`
  )
  .join('\n\n')}

## TECHNICAL SKILLS
${resumeData.technicalSkills.map((s) => `- **${s.category}**: ${s.skills.join(', ')}`).join('\n')}

## SOFT SKILLS
${resumeData.softSkills.join(' | ')}

## WORK EXPERIENCE
${resumeData.workExperience
  .map(
    (w) =>
      `### ${w.role} | ${w.company} (${w.duration})\n${w.bullets.map((b) => `- ${b}`).join('\n')}`
  )
  .join('\n\n')}

## PROJECTS
${resumeData.projects
  .map(
    (p) =>
      `### ${p.title} [${p.technologies.join(', ')}]\n${
        p.bullets && p.bullets.length > 0
          ? p.bullets.map((b) => `- ${b}`).join('\n')
          : p.description
      }`
  )
  .join('\n\n')}

## ACHIEVEMENTS
${resumeData.achievements.map((a) => `- ${a}`).join('\n')}

## CERTIFICATIONS
${resumeData.certifications.map((c) => `- ${c.name} (${c.issuer})`).join('\n')}
`;

    navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="min-h-screen pt-24 pb-20 print:p-0 print:pt-0 print:bg-white text-[#202321] dark:text-[#F5F4EF]">
      {/* Top Controls Toolbar (Hidden on Print) */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 print:hidden">
        {/* Back Link & Title */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-foreground/60 hover:text-foreground transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to Overview</span>
          </Link>

          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-sm bg-muted/40 text-foreground text-xs font-mono border border-border">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
            <span>OFFICIAL CURRICULUM VITAE · VIJAY PURANDARE</span>
          </div>
        </div>

        {/* Action Bar Header */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 p-4 rounded-sm bg-muted/20 border border-border">
          {/* Mode Switcher */}
          <div className="flex items-center gap-1 p-1 rounded-sm bg-background border border-border">
            <button
              onClick={() => setViewMode('paper')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                viewMode === 'paper'
                  ? 'bg-foreground text-background font-bold'
                  : 'text-foreground/60 hover:text-foreground'
              }`}
            >
              <FileText size={13} />
              <span>ATS Paper View</span>
            </button>
            <button
              onClick={() => setViewMode('interactive')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                viewMode === 'interactive'
                  ? 'bg-foreground text-background font-bold'
                  : 'text-foreground/60 hover:text-foreground'
              }`}
            >
              <Layers size={13} />
              <span>Dossier View</span>
            </button>
            <button
              onClick={() => setViewMode('pdf')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                viewMode === 'pdf'
                  ? 'bg-foreground text-background font-bold'
                  : 'text-foreground/60 hover:text-foreground'
              }`}
            >
              <Eye size={13} />
              <span>PDF Embed</span>
            </button>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleCopyMarkdown}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-background hover:bg-muted text-xs font-mono text-foreground border border-border transition-colors cursor-pointer"
              title="Copy resume text formatted in Markdown"
            >
              {copied ? (
                <>
                  <Check size={13} className="text-[#315DCE]" />
                  <span className="text-[#315DCE] font-bold">Copied MD</span>
                </>
              ) : (
                <>
                  <Copy size={13} />
                  <span>Copy Markdown</span>
                </>
              )}
            </button>

            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-[#F5F4EF] dark:bg-[#202321] hover:bg-[#D8D8D1]/60 dark:hover:bg-[#333735] text-xs font-mono text-[#202321] dark:text-[#F5F4EF] border border-[#D8D8D1] dark:border-[#333735] transition-colors cursor-pointer"
              title="Print resume or Save as PDF"
            >
              <Printer size={13} />
              <span>Print</span>
            </button>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-[#F5F4EF] dark:bg-[#202321] hover:bg-[#D8D8D1]/60 dark:hover:bg-[#333735] text-xs font-mono text-[#202321] dark:text-[#F5F4EF] border border-[#D8D8D1] dark:border-[#333735] transition-colors cursor-pointer"
              title="Open raw PDF file in new browser tab"
            >
              <ExternalLink size={13} />
              <span>Open PDF</span>
            </a>

            <a
              href="/resume.pdf"
              download="Vijay_Purandare_Resume.pdf"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm bg-[#315DCE] hover:bg-[#264BB0] text-white text-xs font-mono uppercase tracking-wider font-semibold transition-colors cursor-pointer"
            >
              <Download size={13} />
              <span>Download PDF</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-5xl mx-auto px-6 lg:px-8 print:max-w-none print:px-0">
        {/* ============================================================== */}
        {/* VIEW 1: ATS PAPER VIEW                                         */}
        {/* ============================================================== */}
        {viewMode === 'paper' && (
          <article
            className="p-8 sm:p-12 md:p-16 rounded-sm bg-white text-stone-900 border border-[#D8D8D1] shadow-sm font-serif print:border-none print:shadow-none print:p-0 print:rounded-none"
            style={{
              fontFamily: '"Times New Roman", Times, Georgia, serif',
            }}
          >
            {/* Header */}
            <header className="text-center pb-4 mb-4 border-b border-stone-400">
              <h1 className="text-3xl sm:text-4xl font-bold tracking-normal uppercase text-stone-900 mb-1">
                {resumeData.name}
              </h1>
              <div className="text-xs sm:text-sm text-stone-700 space-x-2">
                <span>{resumeData.location} - {resumeData.pincode}</span>
                <span>|</span>
                <a href={`tel:${resumeData.phone}`} className="hover:underline">{resumeData.phone}</a>
              </div>
              <div className="text-xs sm:text-sm text-stone-700 space-x-2 mt-1">
                <a href={`mailto:${resumeData.email}`} className="text-[#315DCE] hover:underline">
                  {resumeData.email}
                </a>
                <span>|</span>
                <a
                  href={resumeData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#315DCE] hover:underline"
                >
                  LinkedIn
                </a>
                <span>|</span>
                <a
                  href={resumeData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#315DCE] hover:underline"
                >
                  GitHub
                </a>
              </div>
            </header>

            {/* Summary */}
            <section className="mb-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-stone-900 border-b border-stone-400 pb-0.5 mb-1.5">
                Summary
              </h2>
              <p className="text-xs sm:text-[13px] text-stone-800 leading-relaxed text-justify">
                {resumeData.summary}
              </p>
            </section>

            {/* Education */}
            <section className="mb-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-stone-900 border-b border-stone-400 pb-0.5 mb-1.5">
                Education
              </h2>
              <div className="space-y-2">
                {resumeData.education.map((edu, idx) => (
                  <div key={idx} className="text-xs sm:text-[13px]">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between font-bold text-stone-900">
                      <span>{edu.degree}</span>
                      <span className="font-normal text-stone-700">{edu.period}</span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between text-stone-800 italic">
                      <span>{edu.institution}</span>
                      {edu.grade && <span className="font-normal not-italic">{edu.grade}</span>}
                    </div>
                    {edu.coursework && (
                      <div className="text-[11px] sm:text-xs text-stone-700 mt-0.5">
                        <span className="font-semibold not-italic">Relevant Coursework:</span>{' '}
                        {edu.coursework.join(', ')}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Technical Skills */}
            <section className="mb-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-stone-900 border-b border-stone-400 pb-0.5 mb-1.5">
                Technical Skills
              </h2>
              <div className="space-y-1 text-xs sm:text-[13px]">
                {resumeData.technicalSkills.map((cat, idx) => (
                  <div key={idx} className="text-stone-800">
                    <span className="font-bold text-stone-900">{cat.category}:</span>{' '}
                    <span>{cat.skills.join(', ')}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Soft Skills */}
            <section className="mb-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-stone-900 border-b border-stone-400 pb-0.5 mb-1.5">
                Soft Skills
              </h2>
              <p className="text-xs sm:text-[13px] text-stone-800 leading-relaxed">
                {resumeData.softSkills.join(' | ')}
              </p>
            </section>

            {/* Work Experience */}
            <section className="mb-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-stone-900 border-b border-stone-400 pb-0.5 mb-1.5">
                Work Experience
              </h2>
              <div className="space-y-3">
                {resumeData.workExperience.map((work, idx) => (
                  <div key={idx} className="text-xs sm:text-[13px]">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between font-bold text-stone-900">
                      <span>
                        {work.role} <span className="font-normal">|</span> {work.company}
                      </span>
                      <span className="font-normal text-stone-700">{work.duration}</span>
                    </div>
                    <ul className="list-disc list-outside pl-4 space-y-0.5 mt-1 text-stone-800">
                      {work.bullets.map((b, bIdx) => (
                        <li key={bIdx}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Projects */}
            <section className="mb-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-stone-900 border-b border-stone-400 pb-0.5 mb-1.5">
                Projects
              </h2>
              <div className="space-y-3">
                {resumeData.projects.map((proj, idx) => (
                  <div key={idx} className="text-xs sm:text-[13px]">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                      <span className="font-bold text-stone-900">{proj.title}</span>
                      <span className="text-[11px] sm:text-xs italic text-stone-600">
                        {proj.technologies.join(', ')}
                      </span>
                    </div>
                    {proj.bullets && proj.bullets.length > 0 ? (
                      <ul className="list-disc list-outside pl-4 space-y-0.5 mt-0.5 text-stone-800">
                        {proj.bullets.map((b, bIdx) => (
                          <li key={bIdx}>{b}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-stone-800 mt-0.5 leading-relaxed text-justify">
                        {proj.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Achievements */}
            <section className="mb-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-stone-900 border-b border-stone-400 pb-0.5 mb-1.5">
                Achievements
              </h2>
              <ul className="list-disc list-outside pl-4 space-y-0.5 text-xs sm:text-[13px] text-stone-800">
                {resumeData.achievements.map((ach, idx) => (
                  <li key={idx}>{ach}</li>
                ))}
              </ul>
            </section>

            {/* Certifications */}
            <section className="mb-2">
              <h2 className="text-sm font-bold uppercase tracking-wider text-stone-900 border-b border-stone-400 pb-0.5 mb-1.5">
                Certifications
              </h2>
              <div className="text-xs sm:text-[13px] text-stone-800">
                {resumeData.certifications.map((cert, idx) => (
                  <span key={idx}>
                    {cert.name}
                    {cert.issuer && ` - ${cert.issuer}`}
                    {idx < resumeData.certifications.length - 1 && ' | '}
                  </span>
                ))}
              </div>
            </section>
          </article>
        )}

        {/* ============================================================== */}
        {/* VIEW 2: SWISS DOSSIER VIEW                                     */}
        {/* ============================================================== */}
        {viewMode === 'interactive' && (
          <div className="space-y-6">
            {/* Header Hero Card */}
            <div className="p-6 sm:p-8 rounded-sm bg-[#ECEAE3] dark:bg-[#191B1A] border border-[#D8D8D1] dark:border-[#333735]">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#202321] dark:text-[#F5F4EF] mb-2">
                    {resumeData.name}
                  </h1>
                  <p className="text-[#686B67] dark:text-[#9A9D98] font-mono text-xs sm:text-sm">
                    AI/ML Engineer · Full-Stack Developer · Software Architect
                  </p>
                  <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#686B67] dark:text-[#9A9D98] mt-4">
                    <span className="flex items-center gap-1.5">
                      <MapPin size={13} className="text-[#315DCE]" />
                      {resumeData.location} - {resumeData.pincode}
                    </span>
                    <a
                      href={`tel:${resumeData.phone}`}
                      className="flex items-center gap-1.5 hover:text-[#202321] dark:hover:text-[#F5F4EF] transition-colors"
                    >
                      <Phone size={13} className="text-[#315DCE]" />
                      {resumeData.phone}
                    </a>
                    <a
                      href={`mailto:${resumeData.email}`}
                      className="flex items-center gap-1.5 hover:text-[#202321] dark:hover:text-[#F5F4EF] transition-colors"
                    >
                      <Mail size={13} className="text-[#315DCE]" />
                      {resumeData.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={resumeData.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-sm border border-[#D8D8D1] dark:border-[#333735] bg-[#F5F4EF] dark:bg-[#202321] text-[#202321] dark:text-[#F5F4EF] hover:bg-[#D8D8D1]/60 dark:hover:bg-[#333735] transition-colors"
                  >
                    <Github size={16} />
                  </a>
                  <a
                    href={resumeData.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-sm border border-[#D8D8D1] dark:border-[#333735] bg-[#F5F4EF] dark:bg-[#202321] text-[#202321] dark:text-[#F5F4EF] hover:bg-[#D8D8D1]/60 dark:hover:bg-[#333735] transition-colors"
                  >
                    <Linkedin size={16} />
                  </a>
                </div>
              </div>

              {/* Summary Statement */}
              <div className="mt-6 pt-6 border-t border-[#D8D8D1] dark:border-[#333735]">
                <p className="text-xs sm:text-sm text-[#686B67] dark:text-[#9A9D98] leading-relaxed">
                  {resumeData.summary}
                </p>
              </div>
            </div>

            {/* Experience Section */}
            <div className="p-6 sm:p-8 rounded-sm bg-[#ECEAE3] dark:bg-[#191B1A] border border-[#D8D8D1] dark:border-[#333735]">
              <div className="flex items-center gap-2 mb-6 border-b border-[#D8D8D1] dark:border-[#333735] pb-3">
                <Briefcase size={16} className="text-[#315DCE]" />
                <h2 className="text-lg font-bold text-[#202321] dark:text-[#F5F4EF] uppercase tracking-wider text-xs font-mono">
                  Work Experience
                </h2>
              </div>
              <div className="space-y-4">
                {resumeData.workExperience.map((exp, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-sm bg-[#F5F4EF] dark:bg-[#202321] border border-[#D8D8D1] dark:border-[#333735]"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                      <div>
                        <h3 className="text-base font-bold text-[#202321] dark:text-[#F5F4EF]">
                          {exp.role}
                        </h3>
                        <div className="text-xs font-mono font-semibold text-[#315DCE]">
                          {exp.company}
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-sm bg-[#ECEAE3] dark:bg-[#191B1A] text-[#202321] dark:text-[#F5F4EF] border border-[#D8D8D1] dark:border-[#333735] text-[10px] font-mono font-bold w-fit">
                        {exp.duration}
                      </span>
                    </div>
                    <ul className="space-y-1 text-xs text-[#686B67] dark:text-[#9A9D98]">
                      {exp.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2">
                          <span className="text-[#315DCE] font-bold">-</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Projects Showcase */}
            <div className="p-6 sm:p-8 rounded-sm bg-[#ECEAE3] dark:bg-[#191B1A] border border-[#D8D8D1] dark:border-[#333735]">
              <div className="flex items-center gap-2 mb-6 border-b border-[#D8D8D1] dark:border-[#333735] pb-3">
                <Code2 size={16} className="text-[#315DCE]" />
                <h2 className="text-lg font-bold text-[#202321] dark:text-[#F5F4EF] uppercase tracking-wider text-xs font-mono">
                  Verified Project Work
                </h2>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {resumeData.projects.map((proj, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-sm bg-[#F5F4EF] dark:bg-[#202321] border border-[#D8D8D1] dark:border-[#333735] flex flex-col justify-between"
                  >
                    <div>
                      <h3 className="text-sm font-bold text-[#202321] dark:text-[#F5F4EF] mb-1">
                        {proj.title}
                      </h3>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {proj.technologies.map((tech, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-1.5 py-0.5 rounded-sm bg-[#ECEAE3] dark:bg-[#191B1A] border border-[#D8D8D1] dark:border-[#333735] text-[10px] font-mono text-[#202321] dark:text-[#F5F4EF]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      {proj.bullets && proj.bullets.length > 0 ? (
                        <ul className="space-y-1.5 text-xs text-[#686B67] dark:text-[#9A9D98]">
                          {proj.bullets.map((b, bIdx) => (
                            <li key={bIdx} className="flex items-start gap-1.5">
                              <span className="text-foreground/40 font-mono mt-0.5">-&gt;</span>
                              <span className="leading-relaxed">{b}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-xs text-[#686B67] dark:text-[#9A9D98] leading-relaxed">
                          {proj.description}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Skills Categorized */}
            <div className="p-6 sm:p-8 rounded-sm bg-[#ECEAE3] dark:bg-[#191B1A] border border-[#D8D8D1] dark:border-[#333735]">
              <div className="flex items-center gap-2 mb-6 border-b border-[#D8D8D1] dark:border-[#333735] pb-3">
                <Layers size={16} className="text-[#315DCE]" />
                <h2 className="text-lg font-bold text-[#202321] dark:text-[#F5F4EF] uppercase tracking-wider text-xs font-mono">
                  Technical Competencies
                </h2>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {resumeData.technicalSkills.map((cat, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-sm bg-[#F5F4EF] dark:bg-[#202321] border border-[#D8D8D1] dark:border-[#333735]"
                  >
                    <div className="text-[11px] font-mono font-bold text-[#315DCE] uppercase mb-2">
                      {cat.category}
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {cat.skills.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2 py-0.5 rounded-sm bg-[#ECEAE3] dark:bg-[#191B1A] border border-[#D8D8D1] dark:border-[#333735] text-xs font-mono text-[#202321] dark:text-[#F5F4EF]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education & Achievements Two-Column */}
            <div className="grid lg:grid-cols-2 gap-4">
              {/* Education */}
              <div className="p-6 rounded-sm bg-[#ECEAE3] dark:bg-[#191B1A] border border-[#D8D8D1] dark:border-[#333735]">
                <div className="flex items-center gap-2 mb-4 border-b border-[#D8D8D1] dark:border-[#333735] pb-2">
                  <GraduationCap size={16} className="text-[#315DCE]" />
                  <h2 className="text-xs font-mono uppercase tracking-wider font-bold text-[#202321] dark:text-[#F5F4EF]">
                    Education
                  </h2>
                </div>
                <div className="space-y-3">
                  {resumeData.education.map((edu, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-sm bg-[#F5F4EF] dark:bg-[#202321] border border-[#D8D8D1] dark:border-[#333735]"
                    >
                      <div className="flex items-center justify-between text-xs font-mono text-[#686B67] dark:text-[#9A9D98] mb-1">
                        <span>{edu.period}</span>
                        {edu.grade && (
                          <span className="font-bold text-[#315DCE]">
                            {edu.grade}
                          </span>
                        )}
                      </div>
                      <h3 className="text-xs sm:text-sm font-bold text-[#202321] dark:text-[#F5F4EF]">
                        {edu.degree}
                      </h3>
                      <div className="text-xs text-[#686B67] dark:text-[#9A9D98]">
                        {edu.institution}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Achievements & Certifications */}
              <div className="p-6 rounded-sm bg-[#ECEAE3] dark:bg-[#191B1A] border border-[#D8D8D1] dark:border-[#333735] space-y-4">
                <div>
                  <div className="flex items-center gap-2 mb-3 border-b border-[#D8D8D1] dark:border-[#333735] pb-2">
                    <Trophy size={16} className="text-[#315DCE]" />
                    <h2 className="text-xs font-mono uppercase tracking-wider font-bold text-[#202321] dark:text-[#F5F4EF]">
                      Honors & Awards
                    </h2>
                  </div>
                  <ul className="space-y-1.5 text-xs text-[#686B67] dark:text-[#9A9D98]">
                    {resumeData.achievements.map((ach, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#315DCE] font-bold">-</span>
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-[#D8D8D1] dark:border-[#333735]">
                  <div className="flex items-center gap-2 mb-2">
                    <Award size={15} className="text-[#315DCE]" />
                    <h3 className="text-xs font-mono uppercase tracking-wider font-bold text-[#202321] dark:text-[#F5F4EF]">
                      Certifications
                    </h3>
                  </div>
                  <div className="space-y-1 text-xs text-[#686B67] dark:text-[#9A9D98]">
                    {resumeData.certifications.map((cert, idx) => (
                      <div key={idx} className="flex items-center justify-between font-mono text-[11px]">
                        <span>{cert.name}</span>
                        <span className="text-[#686B67]">{cert.issuer}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* VIEW 3: PDF EMBED VIEWER                                       */}
        {/* ============================================================== */}
        {viewMode === 'pdf' && (
          <div className="rounded-sm bg-[#ECEAE3] dark:bg-[#191B1A] border border-[#D8D8D1] dark:border-[#333735] p-3 sm:p-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#D8D8D1] dark:border-[#333735] text-xs font-mono text-[#686B67] dark:text-[#9A9D98]">
              <span>PDF DOCUMENT · 123 KB</span>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-[#315DCE] hover:underline font-bold"
              >
                <span>Full Window</span>
                <ExternalLink size={12} />
              </a>
            </div>
            <div className="w-full h-[850px] bg-white rounded-sm overflow-hidden mt-3 border border-[#D8D8D1] dark:border-[#333735]">
              <object
                data="/resume.pdf"
                type="application/pdf"
                className="w-full h-full"
              >
                <div className="flex flex-col items-center justify-center h-full p-8 text-center">
                  <FileText size={48} className="text-[#686B67] mb-3" />
                  <p className="text-[#202321] font-semibold mb-4 text-sm">
                    Inline PDF viewer is not active in this browser mode.
                  </p>
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-sm bg-[#315DCE] text-white text-xs font-mono uppercase tracking-wider font-semibold"
                  >
                    Open PDF in New Tab
                  </a>
                </div>
              </object>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
