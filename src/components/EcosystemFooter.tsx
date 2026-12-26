import React from 'react';
import { Download, ExternalLink, Heart, Mail } from 'lucide-react';
import type { HangoutConfig } from '../data/hangout.config';
import { DonorMatchWordmark } from './DonorMatchEmblem';

interface EcosystemFooterProps {
  config: HangoutConfig;
}

export const EcosystemFooter: React.FC<EcosystemFooterProps> = ({ config }) => {
  return (
    <footer className="border-t border-gold-300/20 bg-ruby-950/90 pt-16 pb-24 sm:pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Ecosystem & Partner Recognition */}
        <div>
          <h3 className="text-xs font-extrabold uppercase tracking-widest text-gold-300 text-center">
            Ecosystem Collaborators, Institutions &amp; Recognition
          </h3>
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {config.partners.map((p) => (
              <div
                key={p.name}
                className="rounded-2xl bg-ruby-900/50 border border-gold-300/20 px-4 py-3.5 flex flex-col justify-center"
              >
                <div className="text-sm font-extrabold text-ivory">{p.name}</div>
                <div className="text-xs text-gold-200/85 mt-0.5">{p.role}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Join the Movement CTA Banner */}
        <div className="mt-12 gala-card rounded-3xl p-6 sm:p-9 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="text-center lg:text-left max-w-xl">
            <div className="text-xs font-extrabold uppercase tracking-wider text-gold-300">
              Beyond Monday&apos;s Ceremony • 2026-2030 Action Framework
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-ivory mt-1">
              Be Someone&apos;s Miracle When Minutes Matter
            </h3>
            <p className="text-sm text-ivory/80 mt-2 leading-relaxed">
              Join 2,500+ voluntary donors and 50+ healthcare facilities building reliable emergency blood coordination
              across Nigeria.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
            <a
              href={config.mainWebsiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold w-full sm:w-auto px-6 py-3.5 rounded-2xl font-extrabold text-sm flex items-center justify-center gap-2 transition"
            >
              <Heart className="w-4 h-4" />
              <span>Register on DonorMatch.ng</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href="/flier.jpeg"
              download="DonorMatch-Hangout-Awards-2026-Flier.jpeg"
              className="w-full sm:w-auto px-5 py-3.5 rounded-2xl bg-ruby-900/85 border border-gold-300/40 hover:border-gold-300 text-ivory font-bold text-sm flex items-center justify-center gap-2 transition"
            >
              <Download className="w-4 h-4 text-gold-300" />
              <span>Download Official Flier</span>
            </a>
          </div>
        </div>

        {/* Bottom Brand & Socials Bar */}
        <div className="mt-12 pt-8 border-t border-gold-300/15 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-ivory/75">
          <div className="flex flex-col items-center md:items-start gap-2">
            <DonorMatchWordmark compact />
            <p className="text-ivory/65">{config.eventTagline}</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {config.socials.map((soc) => (
              <a
                key={soc.platform}
                href={soc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-full bg-ruby-900/70 border border-gold-300/25 hover:border-gold-300 text-ivory font-semibold capitalize transition"
              >
                {soc.platform === 'x' ? 'X (Twitter)' : soc.platform}: {soc.handleLabel}
              </a>
            ))}
            <a
              href={`mailto:${config.contactEmail}`}
              className="px-3.5 py-2 rounded-full bg-ruby-900/70 border border-gold-300/25 hover:border-gold-300 text-ivory font-semibold inline-flex items-center gap-1.5 transition"
            >
              <Mail className="w-3.5 h-3.5 text-gold-300" />
              <span>{config.contactEmail}</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
