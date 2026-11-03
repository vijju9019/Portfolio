import { Link } from 'react-router-dom';
import { ArrowLeft, Shield } from 'lucide-react';

export default function PrivacyPage() {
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
          <Shield size={14} />
          <span>LEGAL & COMPLIANCE</span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#202321] dark:text-[#F5F4EF] mb-3">
          Privacy Policy
        </h1>
        <p className="text-xs font-mono text-[#686B67] dark:text-[#9A9D98]">
          Effective Date: November 2026 · Last Updated: 2026
        </p>
      </div>

      {/* Policy Content */}
      <div className="space-y-8 text-sm sm:text-base text-[#686B67] dark:text-[#9A9D98] leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#202321] dark:text-[#F5F4EF] tracking-tight">
            1. Overview
          </h2>
          <p>
            This website is the personal professional portfolio of Vijay Purandare, a Computer Science engineer based in Bangalore, India. I respect your privacy and am committed to protecting any personal data you may choose to share when accessing this website.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#202321] dark:text-[#F5F4EF] tracking-tight">
            2. Data Collection & Analytics
          </h2>
          <p>
            This website does not run intrusive third-party commercial trackers, telemetry cookies, or behavioral advertising scripts. When you visit this site, standard HTTP server logs (such as IP address, user-agent, and access timestamps) may be processed transiently by hosting infrastructure (e.g., Vercel, Netlify, or GitHub Pages) strictly for security, reliability, and DDoS mitigation.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#202321] dark:text-[#F5F4EF] tracking-tight">
            3. Contact Form & Communications
          </h2>
          <p>
            If you voluntarily transmit a message using the contact form or directly via email, your name, email address, and message contents are used solely to respond to your inquiry. Your information is never sold, rented, or distributed to any third parties.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#202321] dark:text-[#F5F4EF] tracking-tight">
            4. External Links
          </h2>
          <p>
            This portfolio links to external third-party repositories and platforms, including GitHub and LinkedIn. I am not responsible for the privacy practices or content of third-party platforms.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#202321] dark:text-[#F5F4EF] tracking-tight">
            5. Contact Information
          </h2>
          <p>
            If you have questions regarding this privacy policy or wish to request removal of prior correspondence, contact me directly at:
          </p>
          <div className="p-4 rounded-md bg-[#ECEAE3] dark:bg-[#272B28] border border-[#D8D8D1] dark:border-[#333735] font-mono text-xs text-[#202321] dark:text-[#F5F4EF]">
            Email: purandarevijay123@gmail.com
          </div>
        </section>
      </div>
    </main>
  );
}

