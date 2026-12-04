import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, FileText, Mail, MessageCircle, Phone, RotateCcw } from 'lucide-react';
import { RESUME_PDF_PATH } from '../data/portfolio';

const EMAIL_ADDRESS = 'jangirkumkum884@gmail.com';
const PHONE_DISPLAY = '+91 9256171787';
const PHONE_RAW = '919256171787';

interface ContactFooterProps {
  onReplaySwarm?: () => void;
}

export function ContactFooter({ onReplaySwarm }: ContactFooterProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2500);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <footer id="contact" data-swarm-section="" className="max-w-6xl mx-auto px-5 sm:px-8 pt-16 sm:pt-24 pb-12">
      <div className="bg-[#0F0F13] border border-white/10 rounded-2xl p-8 sm:p-14 text-center">
        <div data-swarm-box="">
          <p data-swarm-type="" className="font-mono text-xs font-semibold text-[#E5192B] mb-3">
            04 · Direct Contact &amp; Resume
          </p>

          <h2 data-swarm-type="" className="font-[var(--font-display)] text-3xl sm:text-5xl font-extrabold tracking-tight text-white max-w-2xl mx-auto [text-wrap:balance]">
            Let’s Build Something Great Together.
          </h2>

          <p data-swarm-type="" className="mt-4 text-sm sm:text-base text-[#A1A1AA] leading-relaxed max-w-xl mx-auto">
            Seeking Software &amp; Web Development opportunities where I can contribute to real-world projects. Reach out via email, phone, WhatsApp, or download my resume.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            data-swarm-box=""
            href={`mailto:${EMAIL_ADDRESS}`}
            className="inline-flex items-center gap-2.5 bg-[#15151A] border border-white/15 hover:border-[#E5192B] rounded-md px-5 py-3 text-sm font-mono text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5192B]"
          >
            <Mail className="w-4 h-4 text-[#E5192B]" aria-hidden="true" />
            <span data-swarm-type="">{EMAIL_ADDRESS}</span>
          </a>

          <button
            type="button"
            data-swarm-box=""
            onClick={() => handleCopy(EMAIL_ADDRESS, 'email')}
            className="inline-flex items-center gap-2 bg-[#E5192B] hover:bg-[#C81424] rounded-md text-white px-5 py-3 text-sm font-semibold cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {copiedField === 'email' ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Email Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>Copy Email</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <a
            data-swarm-box=""
            href={`tel:+${PHONE_RAW}`}
            className="inline-flex items-center gap-2.5 bg-[#15151A] border border-white/15 hover:border-[#E5192B] rounded-md px-4 py-2.5 text-xs sm:text-sm font-mono text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5192B]"
          >
            <Phone className="w-4 h-4 text-[#E5192B]" aria-hidden="true" />
            <span data-swarm-type="">{PHONE_DISPLAY}</span>
          </a>

          <a
            data-swarm-box=""
            href={`https://wa.me/${PHONE_RAW}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-[#15151A] border border-white/15 hover:border-[#E5192B] rounded-md px-4 py-2.5 text-xs sm:text-sm font-mono text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5192B]"
          >
            <MessageCircle className="w-4 h-4 text-[#E5192B]" aria-hidden="true" />
            <span data-swarm-type="">WhatsApp · 9256171787</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#E5192B]" aria-hidden="true" />
          </a>

          <button
            type="button"
            data-swarm-box=""
            onClick={() => handleCopy('9256171787', 'phone')}
            className="inline-flex items-center gap-1.5 border border-white/15 hover:border-[#E5192B] bg-[#15151A] rounded-md px-4 py-2.5 text-xs font-mono text-[#D4D4D8] hover:text-white cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5192B]"
          >
            {copiedField === 'phone' ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#E5192B]" aria-hidden="true" />
                <span>Number Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy Number</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-4">
          <a
            data-swarm-box=""
            href={RESUME_PDF_PATH}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 border border-white/15 hover:border-[#E5192B] bg-[#15151A] rounded-md px-4 py-2 font-mono text-xs text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5192B]"
          >
            <FileText className="w-3.5 h-3.5 text-[#E5192B]" aria-hidden="true" />
            <span data-swarm-type="">View Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#E5192B]" aria-hidden="true" />
          </a>
          <a
            data-swarm-box=""
            href={RESUME_PDF_PATH}
            download="Kumkum_Jangir_Resume.pdf"
            className="inline-flex items-center gap-1.5 border border-[#E5192B] bg-[#E5192B] hover:bg-[#C81424] rounded-md px-4 py-2 font-mono text-xs font-semibold text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span data-swarm-type="">Download Resume</span>
          </a>
          <a
            data-swarm-box=""
            href="https://github.com/Kjangir25"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 border border-white/10 hover:border-[#E5192B] bg-[#15151A] rounded-md px-4 py-2 font-mono text-xs text-[#D4D4D8] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5192B]"
          >
            <span data-swarm-type="">github.com/Kjangir25</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#E5192B]" aria-hidden="true" />
          </a>
          <a
            data-swarm-box=""
            href="https://www.linkedin.com/in/kjangir2005"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 border border-white/10 hover:border-[#E5192B] bg-[#15151A] rounded-md px-4 py-2 font-mono text-xs text-[#D4D4D8] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5192B]"
          >
            <span data-swarm-type="">linkedin.com/in/kjangir2005</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#E5192B]" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div data-swarm-box="" className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#71717A]">
        <p data-swarm-type="">© 2026 Kumkum Jangir · Pilani, Rajasthan.</p>
        <div className="flex items-center gap-6">
          {onReplaySwarm && (
            <button
              type="button"
              onClick={onReplaySwarm}
              className="inline-flex items-center gap-1.5 text-[#A1A1AA] hover:text-[#E5192B] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5192B]"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Replay Swarm</span>
            </button>
          )}
          <a
            href="#top"
            className="text-[#A1A1AA] hover:text-[#E5192B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5192B]"
          >
            Back to Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
