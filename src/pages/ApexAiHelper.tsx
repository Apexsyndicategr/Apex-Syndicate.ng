import React from 'react';
import { OwnerSettings, Product } from '../types';
import {
  ExternalLink,
  Sparkles,
  MessageSquare,
  Zap,
  Globe,
  Smartphone,
  ArrowRight,
  Shield,
  Brain,
  Check,
} from 'lucide-react';
import {
  APEX_AI_HELPER_LOGO_URL,
  APEX_AI_HELPER_RELEASE_DATE,
  APEX_AI_HELPER_TAGLINE,
  APEX_AI_HELPER_URL,
  ApexAiHelperLogoMark,
} from '../lib/brand';

interface ApexAiHelperProps {
  product?: Product | null;
  settings?: OwnerSettings;
  setActiveTab?: (tab: string) => void;
}

export const ApexAiHelper: React.FC<ApexAiHelperProps> = ({
  product,
  settings,
  setActiveTab,
}) => {
  const resolvedAppUrl =
    settings?.apexAiHelperUrl || product?.externalUrl || APEX_AI_HELPER_URL;

  const features = [
    {
      icon: Brain,
      title: 'Instant Smart Assistance',
      description:
        'Get clear answers, brainstorm ideas, summarize information, and work through tough questions in seconds—right from your browser.',
    },
    {
      icon: Zap,
      title: 'Fast & Lightweight',
      description:
        'No bloated installs or sluggish menus. Open the link and start asking immediately with responsive, distraction-free replies.',
    },
    {
      icon: MessageSquare,
      title: 'Natural Conversation Flow',
      description:
        'Built for effortless back-and-forth chat whether you are writing, studying, coding, planning, or solving everyday problems.',
    },
    {
      icon: Globe,
      title: 'Runs Directly on the Web',
      description:
        'Accessible from anywhere via apex-ai-helper.vercel.app—no downloads, installers, or heavy system requirements.',
    },
    {
      icon: Smartphone,
      title: 'PC & Mobile Ready',
      description:
        'Designed to feel smooth and clean on desktop monitors, laptops, tablets, and mobile phones alike.',
    },
    {
      icon: Shield,
      title: 'Built by Apex Syndicate',
      description:
        'Engineered with the same clean dark aesthetic, speed-first mindset, and direct studio support behind every Apex Syndicate release.',
    },
  ];

  const steps = [
    {
      num: '01.',
      title: 'Open the App',
      desc: 'Launch Apex AI Helper straight in your browser with no downloads required.',
    },
    {
      num: '02.',
      title: 'Ask Anything',
      desc: 'Type your question, draft, coding task, or idea in natural everyday language.',
    },
    {
      num: '03.',
      title: 'Get Instant Help',
      desc: 'Receive fast, helpful responses designed to keep you moving at full speed.',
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
              <ApexAiHelperLogoMark size="xl" variant="full" />
            </div>

            <div className="text-xs font-mono text-zinc-400 flex flex-wrap items-center justify-center gap-2">
              <span className="text-[#FF5500] font-semibold">Apex Syndicate Web App</span>
              <span aria-hidden="true">·</span>
              <span>Released {APEX_AI_HELPER_RELEASE_DATE}</span>
              <span aria-hidden="true">·</span>
              <span className="text-white">Free in Browser</span>
            </div>

            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-extrabold text-white tracking-tight leading-[1.02]">
              APEX <span className="text-[#FF5500]">AI HELPER</span>
            </h1>

            <p className="text-base sm:text-xl font-semibold text-zinc-200 tracking-wide uppercase font-mono">
              {APEX_AI_HELPER_TAGLINE}
            </p>

            <p className="text-sm sm:text-base text-zinc-400 max-w-2xl mx-auto leading-relaxed">
              Released <strong className="text-white font-semibold">{APEX_AI_HELPER_RELEASE_DATE}</strong> by{' '}
              <strong className="text-white font-semibold">Apex Syndicate</strong>, Apex AI Helper puts fast, intuitive AI assistance right at your fingerprints. Open the web app on PC or mobile to ask questions, write faster, explore ideas, and get things done without clutter.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={resolvedAppUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#FF5500] hover:bg-[#FF6E26] text-black font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2.5 transition-colors"
              >
                <Sparkles className="w-4 h-4 fill-black" />
                <span>Launch Apex AI Helper</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <a
                href="#apex-ai-features"
                className="w-full sm:w-auto px-6 py-4 rounded-xl bg-[#111114] hover:bg-[#17171c] text-zinc-200 font-semibold text-sm border border-white/[0.1] flex items-center justify-center gap-2 transition-colors"
              >
                <span>Explore Features</span>
                <ArrowRight className="w-4 h-4 text-[#FF5500]" />
              </a>
            </div>

            <div className="text-xs font-mono text-zinc-500">
              Live URL: <span className="text-zinc-300">apex-ai-helper.vercel.app</span> · PC &amp; Mobile Web
            </div>
          </div>

          {/* Visual Banner Card */}
          <div className="max-w-5xl mx-auto rounded-2xl overflow-hidden bg-[#04040a] border border-white/[0.08] relative">
            <div className="relative aspect-[16/8] sm:aspect-[21/9] w-full overflow-hidden bg-[#04040a] flex items-center justify-center">
              <img
                src={APEX_AI_HELPER_LOGO_URL}
                alt="Apex AI Helper Preview"
                className="w-full h-full object-contain opacity-65"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/45 to-[#09090b]/20" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#09090b]/85 via-transparent to-[#09090b]/85" />
            </div>

            <div className="absolute bottom-5 left-5 right-5 sm:bottom-8 sm:left-8 sm:right-8 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[#FF5500] font-mono text-xs font-semibold uppercase tracking-wider">
                  <Sparkles className="w-4 h-4" />
                  <span>Out Now · Released {APEX_AI_HELPER_RELEASE_DATE}</span>
                </div>
                <p className="text-white font-bold text-lg sm:text-2xl">
                  {APEX_AI_HELPER_TAGLINE}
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
        id="apex-ai-features"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10"
      >
        <div className="max-w-2xl space-y-2">
          <div className="text-xs font-mono text-[#FF5500] font-medium">
            Platform Overview
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Why Use Apex AI Helper?
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Built to give you fast, practical intelligence inside a clean browser interface—whenever inspiration or work hits.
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
            <span className="text-zinc-400">Tagline</span>
            <span className="font-semibold text-[#FF5500]">
              {APEX_AI_HELPER_TAGLINE}
            </span>
          </div>
          <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <span className="text-zinc-400">Platform</span>
            <span className="font-semibold text-white">
              Web App (PC, Mobile &amp; Tablet Browsers)
            </span>
          </div>
          <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <span className="text-zinc-400">Category</span>
            <span className="font-semibold text-white">
              Tools · AI Assistant
            </span>
          </div>
          <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <span className="text-zinc-400">Release Date</span>
            <span className="font-semibold text-white">{APEX_AI_HELPER_RELEASE_DATE}</span>
          </div>
          <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <span className="text-zinc-400">Access</span>
            <span className="font-semibold text-[#FF5500]">FREE · Out Now</span>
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
        </div>
      </section>

      {/* ========================================================
          BOTTOM CTA CARD
         ======================================================== */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#111114] border border-[#FF5500]/30 p-8 sm:p-10 text-center space-y-6">
          <div className="flex justify-center">
            <ApexAiHelperLogoMark size="lg" variant="full" />
          </div>

          <div className="space-y-2 max-w-xl mx-auto">
            <div className="text-xs font-mono text-[#FF5500] font-semibold uppercase tracking-wider">
              {APEX_AI_HELPER_TAGLINE}
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Try Apex AI Helper Today
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Released {APEX_AI_HELPER_RELEASE_DATE}. Launch directly in your browser and put smart AI assistance right at your fingerprints.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={resolvedAppUrl}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-lg bg-[#FF5500] hover:bg-[#FF6E26] text-black font-semibold text-sm flex items-center gap-2 transition-colors"
            >
              <Sparkles className="w-4 h-4 fill-black" />
              <span>Launch Apex AI Helper</span>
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
