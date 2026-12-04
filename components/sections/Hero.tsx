'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Check, Users } from 'lucide-react';
import { BrandName } from '@/components/BrandName';

const CAPABILITIES = [
  'Picks up the moment it rings',
  'Qualifies every caller',
  'Books appointments automatically',
  'Available 24/7/365',
];

export function Hero() {
  return (
    <section
      className="relative overflow-hidden pt-24 pb-14 md:pt-36 md:pb-28"
      aria-labelledby="hero-heading"
    >
      {/* Ambient glow behind the hero */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[600px] w-[1100px] -translate-x-1/2"
        style={{
          background:
            'radial-gradient(ellipse 50% 50% at 50% 0%, rgba(0,212,255,0.12), transparent 60%)',
        }}
        aria-hidden="true"
      />

      <div className="container-wide">
        <div className="mx-auto max-w-2xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow"
          >
            AI Voice Agents for Home Services
          </motion.p>

          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 text-hero font-semibold tracking-tight text-ink"
          >
            Every Missed Call Is a Job
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mt-1 text-xl md:text-2xl font-medium text-ink-muted tracking-tight"
          >
            You&apos;ll Never Know You Lost
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 text-lead text-ink-muted md:mt-6"
          >
            Every homeowner calls multiple contractors. The one who answers first
            usually gets the job. <BrandName /> answers instantly, asks the
            right questions, captures the details, and books the appointment,
            even when your team is busy serving customers.
          </motion.p>

          <motion.ul
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 md:mt-8 md:gap-y-3"
          >
            {CAPABILITIES.map((c) => (
              <li
                key={c}
                className="inline-flex items-center gap-2 text-sm text-ink-muted"
              >
                <Check size={16} className="shrink-0 text-accent" aria-hidden="true" />
                {c}
              </li>
            ))}
          </motion.ul>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:items-center sm:justify-center sm:gap-4 md:mt-10"
          >
            <a href="#cta" className="btn-primary px-8 py-4 text-lg">
              Get My Free Demo <ArrowRight size={18} />
            </a>
            <a
              href="#case-studies"
              className="inline-block min-h-6 text-sm leading-6 text-ink-muted underline underline-offset-4 transition-colors hover:text-ink"
            >
              or see the results first
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="mt-3 text-sm text-ink-muted md:mt-4"
          >
            Free to try · 14-day trial, then <span className="text-ink-muted">$397/mo</span>
            {' '}· <span className="whitespace-nowrap">No contracts</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="mt-5 inline-flex items-center gap-2 text-sm text-ink-dim md:mt-8"
          >
            <Users size={14} className="text-accent" />
            <span>Built for home service businesses</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
