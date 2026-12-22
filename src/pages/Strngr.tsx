import React from 'react';
import { OwnerSettings, Product } from '../types';
import {
  ExternalLink,
  MessageSquare,
  Shuffle,
  Shield,
  Zap,
  Globe,
  Smartphone,
  ArrowRight,
  SkipForward,
  Check,
} from 'lucide-react';
import {
  STRNGR_APP_URL,
  STRNGR_LOGO_URL,
  STRNGR_RELEASE_DATE,
  StrngrLogoMark,
} from '../lib/brand';

interface StrngrProps {
  product?: Product | null;
  settings?: OwnerSettings;
  setActiveTab?: (tab: string) => void;
}

export const Strngr: React.FC<StrngrProps> = ({
  product,
  settings,
  setActiveTab,
}) => {
  const resolvedAppUrl =
    settings?.strngrAppUrl || product?.externalUrl || STRNGR_APP_URL;

  const features = [
    {
      icon: Shuffle,
      title: 'Instant Random Matching',
      description:
        'Connect one-on-one with someone new in seconds. No feeds, no algorithms—just real-time conversations with strangers around the world.',
    },
    {
      icon: Zap,
      title: 'Zero Sign-Up Needed',
      description:
        'Jump straight into a chat from your browser with no account registration, email verification, or profile setup holding you back.',
    },
    {
      icon: SkipForward,
      title: 'Fast Next & Disconnect',
      description:
        'Finished chatting or want a different vibe? Skip straight to the next random match in one tap with instant reconnection.',
    },
    {
      icon: Shield,
      title: 'Anonymous by Default',
      description:
        'Keep your identity private while meeting new people. Built with lightweight sessions and no clutter or permanent public profiles.',
    },
    {
      icon: Smartphone,
      title: 'Desktop & Mobile Ready',
      description:
        'Engineered to run smoothly in any modern web browser—whether you are chatting from a PC, laptop, tablet, or phone.',
    },
    {
      icon: Globe,
      title: 'Meet Anyone, Anywhere',
      description:
        'Inspired by the classic simplicity of Omegle, Strngr brings spontaneous global chat back in a fast, modern dark interface.',
    },
  ];

  const steps = [
    {
      num: '01.',
      title: 'Open Strngr',
      desc: 'Launch the web app directly in your browser—no downloads or accounts required.',
    },
    {
      num: '02.',
      title: 'Get Matched',
      desc: 'Click start and get paired instantly with another live visitor looking to talk.',
    },
    {
      num: '03.',
      title: 'Chat or Skip',
      desc: 'Have a spontaneous conversation or hit Next anytime to meet someone completely new.',
    },
  ];

  return (
    <div className="space-y-20 pb-24">
      {/* ========================================================
          HERO SECTION
         ======================================================== */}
      <section className="pt-12 sm:pt-16 pb-12 border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl mx-auto text-center space-y-5">
            <div className="flex justify-center pb-1">
              <StrngrLogoMark size="xl" />
            </div>

            <div className="text-xs font-mono text-zinc-400 flex flex-wrap items-center justify-center gap-2">
              <span className="text-[#FF5500] font-semibold">Apex Syndicate Web App</span>
              <span aria-hidden="true">·</span>
              <span>Released {STRNGR_RELEASE_DATE}</span>
              <span aria-hidden="true">·</span>
              <span className="text-white">Free in Browser</span>
            </div>

            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-extrabold text-white tracking-tight leading-[1.02]">
              STR<span className="text-[#FF5500]">NGR</span>
            </h1>

            <p className="text-base sm:text-xl font-semibold text-zinc-200 tracking-wide uppercase font-mono">
              Talk to Strangers · Instant Anonymous Chat
            </p>

            <p className="text-sm sm:text-base text-zinc-400 max-w-2xl mx-auto leading-relaxed">
              Built by <strong className="text-white font-semibold">Apex Syndicate</strong> as a modern, lightweight take on classic{' '}
              <strong className="text-white font-semibold">Omegle-style</strong> random chat. Open the link, get paired instantly with someone new, and enjoy spontaneous conversations straight from your browser—no downloads or sign-ups required.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={resolvedAppUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#FF5500] hover:bg-[#FF6E26] text-black font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2.5 transition-colors"
              >
                <MessageSquare className="w-4 h-4 fill-black" />
                <span>Launch Strngr</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <a
                href="#strngr-features"
                className="w-full sm:w-auto px-6 py-4 rounded-xl bg-[#111114] hover:bg-[#17171c] text-zinc-200 font-semibold text-sm border border-white/[0.1] flex items-center justify-center gap-2 transition-colors"
              >
                <span>Explore Features</span>
                <ArrowRight className="w-4 h-4 text-[#FF5500]" />
              </a>
            </div>

            <div className="text-xs font-mono text-zinc-500">
              Live URL: <span className="text-zinc-300">strngr-as.vercel.app</span> · PC &amp; Mobile Web
            </div>
          </div>

          {/* Visual Banner Card */}
          <div className="max-w-5xl mx-auto rounded-2xl overflow-hidden bg-[#111114] border border-white/[0.08] relative">
            <div className="relative aspect-[16/8] sm:aspect-[21/9] w-full overflow-hidden bg-[#060609]">
              <img
                src={STRNGR_LOGO_URL}
                alt="Strngr Random Chat Preview"
                className="w-full h-full object-cover opacity-55"
                style={{ objectPosition: '50% 45%' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/55 to-[#09090b]/25" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#09090b]/85 via-transparent to-[#09090b]/85" />
            </div>

            <div className="absolute bottom-5 left-5 right-5 sm:bottom-8 sm:left-8 sm:right-8 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[#FF5500] font-mono text-xs font-semibold uppercase tracking-wider">
                  <Globe className="w-4 h-4" />
                  <span>Browser-Based · No Account Required</span>
                </div>
                <p className="text-white font-bold text-lg sm:text-2xl">
                  Spontaneous Conversations in One Click
                </p>
              </div>

              <a
                href={resolvedAppUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-lg bg-[#FF5500] hover:bg-[#FF6E26] text-black font-semibold text-xs uppercase tracking-wider flex items-center gap-2 transition-colors shrink-0"
              >
                <span>Open App</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          FEATURES GRID
         ======================================================== */}
      <section
        id="strngr-features"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10"
      >
        <div className="max-w-2xl space-y-2">
          <div className="text-xs font-mono text-[#FF5500] font-medium">
            Platform Overview
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Why Chat on Strngr?
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Stripped down to what makes random internet chat fun: fast matching, clean design, and zero friction.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="p-6 rounded-2xl bg-[#111114] border border-white/[0.08] hover:border-[#FF5500]/40 transition-colors space-y-3"
              >
                <div className="w-10 h-10 rounded-lg bg-[#FF5500]/10 border border-[#FF5500]/25 flex items-center justify-center text-[#FF5500]">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white">{feat.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {feat.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ========================================================
          HOW IT WORKS + QUICK SPECS
         ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 border-t border-white/[0.08] space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.num} className="space-y-2">
              <div className="text-xs font-mono text-[#FF5500] font-semibold">
                {step.num}
              </div>
              <h3 className="text-lg font-bold text-white">{step.title}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-[#111114] border border-white/[0.08] divide-y divide-white/[0.06] font-mono text-xs sm:text-sm">
          <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <span className="text-zinc-400">Platform</span>
            <span className="font-semibold text-[#FF5500]">
              Web App (PC, Mobile &amp; Tablet Browsers)
            </span>
          </div>
          <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <span className="text-zinc-400">Category</span>
            <span className="font-semibold text-white">
              Social · Anonymous Random Chat
            </span>
          </div>
          <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <span className="text-zinc-400">Release Date</span>
            <span className="font-semibold text-white">{STRNGR_RELEASE_DATE}</span>
          </div>
          <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <span className="text-zinc-400">Status</span>
            <span className="font-semibold text-white">Out Now · Free to Use</span>
          </div>
          <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <span className="text-zinc-400">Live Link</span>
            <a
              href={resolvedAppUrl}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-[#FF5500] hover:underline"
            >
              {resolvedAppUrl}
            </a>
          </div>
          <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <span className="text-zinc-400">Safety Reminder</span>
            <span className="font-semibold text-zinc-300">
              Never share personal info, passwords, or private details with strangers.
            </span>
          </div>
        </div>
      </section>

      {/* ========================================================
          BOTTOM CTA CARD
         ======================================================== */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#111114] border border-[#FF5500]/30 p-8 sm:p-10 text-center space-y-6">
          <div className="flex justify-center">
            <StrngrLogoMark size="lg" />
          </div>

          <div className="space-y-2 max-w-xl mx-auto">
            <div className="text-xs font-mono text-[#FF5500] font-semibold uppercase tracking-wider">
              Ready to Talk?
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Start a Chat on Strngr
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              No sign-up, no downloads. Jump right into a random conversation with someone online right now.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={resolvedAppUrl}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-lg bg-[#FF5500] hover:bg-[#FF6E26] text-black font-semibold text-sm flex items-center gap-2 transition-colors"
            >
              <MessageSquare className="w-4 h-4 fill-black" />
              <span>Launch Strngr</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            {setActiveTab && (
              <button
                type="button"
                onClick={() => {
                  setActiveTab('products');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-6 py-3 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-zinc-200 font-medium text-sm border border-white/[0.08] transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Check className="w-4 h-4 text-[#FF5500]" />
                <span>Browse All Products</span>
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
