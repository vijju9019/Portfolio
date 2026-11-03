import { Link } from 'react-router-dom';
import { ArrowLeft, FileText } from 'lucide-react';

export default function TermsPage() {
  return (
    <main className="relative z-10 pt-28 pb-24 px-6 lg:px-8 max-w-4xl mx-auto">
      {/* Back button */}
      <div className="mb-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#686B67] dark:text-[#9A9D98] hover:text-[#315DCE] transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to Portfolio</span>
        </Link>
      </div>

      {/* Header */}
      <div className="border-b border-[#D8D8D1] dark:border-[#333735] pb-8 mb-10">
        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#315DCE] mb-3">
          <FileText size={14} />
          <span>LEGAL & TERMS</span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#202321] dark:text-[#F5F4EF] mb-3">
          Terms & Conditions
        </h1>
        <p className="text-xs font-mono text-[#686B67] dark:text-[#9A9D98]">
          Effective Date: November 2026 · Last Updated: 2026
        </p>
      </div>

      {/* Terms Content */}
      <div className="space-y-8 text-sm sm:text-base text-[#686B67] dark:text-[#9A9D98] leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#202321] dark:text-[#F5F4EF] tracking-tight">
            1. Acceptance of Terms
          </h2>
          <p>
            By accessing and browsing this portfolio website (the "Site"), you agree to comply with and be bound by these Terms and Conditions. If you do not agree, you should discontinue use of the Site.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#202321] dark:text-[#F5F4EF] tracking-tight">
            2. Intellectual Property & Code Samples
          </h2>
          <p>
            All text, case studies, project architecture diagrams, and editorial compositions presented on this website are authored by Vijay Purandare unless otherwise cited. Code samples and open-source repositories linked from this portfolio are governed by their respective repository licenses (e.g., MIT, Apache 2.0) on GitHub.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#202321] dark:text-[#F5F4EF] tracking-tight">
            3. Accuracy of Technical Information
          </h2>
          <p>
            The project specifications, architecture diagrams, and achievements presented on this website reflect authentic engineering work and academic/hackathon milestones. While I strive to keep project details up-to-date, materials are provided for informational and demonstrative purposes without warranty of any kind.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#202321] dark:text-[#F5F4EF] tracking-tight">
            4. Limitation of Liability
          </h2>
          <p>
            In no event shall Vijay Purandare be liable for any indirect, incidental, or consequential damages resulting from the use or inability to use this website, external links, or associated code demonstrations.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#202321] dark:text-[#F5F4EF] tracking-tight">
            5. Governing Law & Contact
          </h2>
          <p>
            These terms are governed by the laws of India. For any questions regarding these terms, reach out at:
          </p>
          <div className="p-4 rounded-md bg-[#ECEAE3] dark:bg-[#272B28] border border-[#D8D8D1] dark:border-[#333735] font-mono text-xs text-[#202321] dark:text-[#F5F4EF]">
            Email: purandarevijay123@gmail.com
          </div>
        </section>
      </div>
    </main>
  );
}

