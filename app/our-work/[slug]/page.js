'use client';

import { use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, CheckCircle, Layers, Cpu, TrendingUp, Briefcase } from 'lucide-react';
import PageShell from '@/components/site/page-shell';
import { getWorkBySlug } from '@/lib/work-data';

export default function WorkDetailPage({ params }) {
  const resolvedParams = use(params);
  const project = getWorkBySlug(resolvedParams.slug);

  if (!project) {
    return notFound();
  }

  return (
    <PageShell>
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#080d1a] text-white font-sans overflow-hidden border-b border-[#1c3969]">
        <div className="relative min-h-[360px] md:min-h-[430px] w-full flex items-end">
          <Image
            src={project.image}
            alt={project.title}
            fill
            priority
            className="object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080d1a] via-[#080d1a]/65 to-[#080d1a]/30" />

          <div className="absolute top-8 left-6 md:left-12 z-10 flex flex-wrap items-center gap-2 text-[12px] font-bold uppercase tracking-[0.2em] text-[#93c5fd]">
            <Link href="/" className="hover:underline text-white/70">Home</Link>
            <span>&gt;</span>
            <Link href="/our-work" className="hover:underline text-white/70">Our Work</Link>
            <span>&gt;</span>
            <span className="text-[#86bc25] truncate max-w-[260px] sm:max-w-none">{project.title}</span>
          </div>

          <div className="relative z-10 w-full mx-auto max-w-[1400px] px-6 md:px-12 pb-12 pt-24">
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#86bc25] bg-[#080d1a]/85 border border-[#86bc25]/40 px-3 py-1 rounded">
                Industry: {project.industry}
              </span>
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#93c5fd] bg-[#080d1a]/85 border border-[#1c3969] px-3 py-1 rounded">
                Solution: {project.solution}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-light text-white tracking-tight leading-tight max-w-4xl">
              {project.title}
            </h1>
            <p className="mt-4 max-w-3xl text-[15.5px] sm:text-[17px] font-light text-[#c8dcf5] leading-relaxed">
              {project.overview}
            </p>
          </div>
        </div>
      </section>

      {/* 2. CASE STUDY BREAKDOWN */}
      <section className="bg-[#faf7f2] text-[#1c1a18] py-16 lg:py-20 font-sans border-b border-[#e3ded4]">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12 space-y-12">

          <div className="grid lg:grid-cols-12 gap-8">
            {/* Key Modules / Key Areas */}
            <div className="lg:col-span-7 bg-white border border-[#e5dccf] rounded-xl p-7 sm:p-9 shadow-sm">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#f0e8dc]">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1c1a18] text-[#86bc25]">
                  <Layers className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10.5px] font-extrabold uppercase tracking-[0.2em] text-[#784813] block">
                    Scope &amp; Capabilities
                  </span>
                  <h2 className="text-2xl font-bold text-[#1c1a18] tracking-tight">
                    {project.modulesTitle}
                  </h2>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5">
                {project.modules.map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5 p-2.5 rounded-lg bg-[#faf7f2] border border-[#efe7da]">
                    <CheckCircle className="h-4 w-4 text-[#86bc25] shrink-0 mt-0.5" />
                    <span className="text-[13.5px] font-medium text-[#1c1a18] leading-snug">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Technology & Approach OR 5-Step Approach */}
            <div className="lg:col-span-5 space-y-8">
              {project.technologyApproach && (
                <div className="bg-white border border-[#e5dccf] rounded-xl p-7 sm:p-9 shadow-sm">
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#f0e8dc]">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1c1a18] text-[#86bc25]">
                      <Cpu className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="text-[10.5px] font-extrabold uppercase tracking-[0.2em] text-[#784813] block">
                        Architecture
                      </span>
                      <h2 className="text-2xl font-bold text-[#1c1a18] tracking-tight">
                        {project.technologyTitle}
                      </h2>
                    </div>
                  </div>

                  <ul className="space-y-3">
                    {project.technologyApproach.map((tech, i) => (
                      <li key={i} className="flex items-center gap-2.5 text-[14px] font-medium text-[#2d2923]">
                        <span className="h-2 w-2 rounded-full bg-[#86bc25] shrink-0" />
                        <span>{tech}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.approachSteps && (
                <div className="bg-white border border-[#e5dccf] rounded-xl p-7 sm:p-9 shadow-sm">
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#f0e8dc]">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1c1a18] text-[#86bc25]">
                      <Cpu className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="text-[10.5px] font-extrabold uppercase tracking-[0.2em] text-[#784813] block">
                        Methodology
                      </span>
                      <h2 className="text-2xl font-bold text-[#1c1a18] tracking-tight">
                        Approach
                      </h2>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {project.approachSteps.map((s) => (
                      <div key={s.step} className="flex items-start gap-3.5 pb-3 border-b border-[#f5efe6] last:border-none last:pb-0">
                        <span className="text-[12px] font-extrabold text-[#5e8817] bg-[#f4f7ed] border border-[#d6e8b8] px-2.5 py-1 rounded shrink-0">
                          {s.step}
                        </span>
                        <div>
                          <h3 className="text-[15px] font-bold text-[#1c1a18]">{s.title}</h3>
                          <p className="text-[13px] text-[#5c5449] leading-relaxed mt-0.5">{s.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Business Impact */}
              <div className="bg-[#080d1a] text-white border border-[#1c3969] rounded-xl p-7 sm:p-9 shadow-md">
                <div className="flex items-center gap-3 mb-5 pb-4 border-b border-[#1c3969]">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#142c54] text-[#86bc25]">
                    <TrendingUp className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10.5px] font-extrabold uppercase tracking-[0.2em] text-[#86bc25] block">
                      Outcomes
                    </span>
                    <h2 className="text-2xl font-bold text-white tracking-tight">
                      Business Impact
                    </h2>
                  </div>
                </div>

                <ul className="space-y-3">
                  {project.businessImpact.map((impact, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-[14px] text-[#c8dcf5] leading-snug">
                      <CheckCircle className="h-4 w-4 text-[#86bc25] shrink-0 mt-0.5" />
                      <span>{impact}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* MIMAG's Role */}
          <div className="bg-white border-l-4 border-[#86bc25] border-y border-r border-[#e5dccf] rounded-r-xl p-7 sm:p-9 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#784813] mb-2">
                <Briefcase className="h-4 w-4 text-[#86bc25]" />
                <span>MIMAG&apos;s Role</span>
              </div>
              <p className="text-[16px] sm:text-[18px] font-medium text-[#1c1a18] leading-relaxed">
                {project.mimagRole}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/our-work"
                className="inline-flex items-center gap-2 border border-[#dad2c3] bg-[#faf7f2] px-5 py-3 rounded text-[13.5px] font-bold text-[#1c1a18] hover:border-[#86bc25] transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>All Projects</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#86bc25] text-black px-6 py-3 rounded text-[13.5px] font-extrabold hover:bg-[#97d031] transition-colors shadow"
              >
                <span>Discuss a Similar Project</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

        </div>
      </section>
    </PageShell>
  );
}
