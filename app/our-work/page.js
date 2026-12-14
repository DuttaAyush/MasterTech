'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import PageShell from '@/components/site/page-shell';
import { WORK_PROJECTS } from '@/lib/work-data';

export default function OurWorkPage() {
  return (
    <PageShell>
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#080d1a] text-white font-sans overflow-hidden border-b border-[#1c3969]">
        <div className="relative h-[340px] md:h-[420px] w-full overflow-hidden">
          <Image
            src="/images/optimized/hero_defense_tech.webp"
            alt="Our Work - MIMAG Technologies"
            fill
            priority
            className="object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080d1a] via-[#080d1a]/40 to-transparent" />

          <div className="absolute top-8 left-6 md:left-12 z-10 flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.2em] text-[#93c5fd]">
            <Link href="/" className="hover:underline text-white/70">Home</Link>
            <span>&gt;</span>
            <span className="text-[#86bc25]">Our Work</span>
          </div>

          <div className="absolute bottom-14 md:bottom-20 left-6 md:left-12 z-10 max-w-4xl pr-6">
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-light text-white tracking-tight leading-tight">
              Solutions Built For <span className="font-semibold text-[#86bc25]">Real Business Operations</span>
            </h1>
            <div className="mt-3 border-l-4 border-[#86bc25] pl-4 py-1">
              <p className="text-base md:text-xl font-light italic text-[#cbe395] leading-relaxed">
                &ldquo;From custom ERP platforms and HRMS systems to digital commerce and IT transformation consulting.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 5 PROJECT CARDS GRID */}
      <section className="bg-[#faf7f2] text-[#1c1a18] font-sans">
        <div className="mx-auto max-w-[1600px] px-6 lg:px-10 py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {WORK_PROJECTS.map((project) => (
              <Link
                key={project.slug}
                href={`/our-work/${project.slug}`}
                className="group block bg-white border border-[#e4d7c5] rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:border-[#86bc25] transition-all duration-300"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#080d1a]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(min-width:1024px) 50vw, 100vw"
                    className="object-cover opacity-80 group-hover:opacity-95 group-hover:scale-[1.03] transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080d1a] via-[#080d1a]/35 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#86bc25]">
                        Project {project.number} · {project.industry}
                      </p>
                      <p className="text-[12px] font-medium text-white/80 mt-1">
                        {project.solution}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 bg-[#86bc25] text-black text-[11px] font-extrabold uppercase tracking-wider px-3 py-1.5 rounded shrink-0">
                      <span>View Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>

                <div className="p-6 lg:p-7">
                  <span className="text-[10.5px] font-extrabold uppercase tracking-[0.18em] text-[#784813] block mb-1.5">
                    {project.tagline}
                  </span>
                  <h2 className="text-[20px] sm:text-[22px] font-bold leading-snug tracking-tight text-[#1c1a18] group-hover:text-[#5e8817] transition-colors">
                    {project.title}
                  </h2>
                  <p className="mt-2.5 text-[14px] text-[#5c5449] font-normal leading-relaxed line-clamp-3">
                    {project.overview}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
