import { ArrowRight, CalendarDays, FileText, Microscope } from 'lucide-react';
import type { AppRoute } from '../types';
import { RESEARCH_PUBLICATIONS } from '../data';

interface ResearchPageProps {
  onNavigate: (route: AppRoute) => void;
}

export default function ResearchPage({ onNavigate }: ResearchPageProps) {
  return (
    <main className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
      <section className="rounded-[28px] border border-slate-100 bg-white p-8 shadow-[0_18px_50px_rgba(15,23,42,0.06)]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#3450a5]">Research</p>
        <h1 className="mt-4 text-[42px] font-semibold tracking-[-0.04em] text-[#172554] sm:text-[56px]">
          Publications and clinical research from the clinic.
        </h1>
        <p className="mt-4 max-w-3xl text-[16px] leading-8 text-slate-600">
          These publications reflect the clinic's focus on diabetes, thyroid disorders, metabolic health, and special endocrine care.
        </p>
      </section>

      <section className="mt-8 grid gap-4 md:grid-cols-2">
        {RESEARCH_PUBLICATIONS.map((paper) => (
          <article key={paper.title} className="rounded-[24px] border border-slate-100 bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.05)]">
            <div className="flex items-start gap-4">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#edf4ff] text-[#1750d1]">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-[22px] font-semibold tracking-[-0.03em] text-[#172554]">{paper.title}</h2>
                <p className="mt-2 text-sm text-slate-500">{paper.authors}</p>
                <p className="text-sm text-slate-500">{paper.journal} - {paper.year}</p>
                <p className="mt-4 text-sm leading-7 text-slate-600">{paper.summary}</p>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="mt-8 rounded-[24px] border border-slate-100 bg-[#234fd4] p-6 text-white shadow-[0_18px_38px_rgba(35,79,212,0.24)]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/75">Research focus</p>
            <h2 className="mt-2 text-[28px] font-semibold tracking-[-0.03em]">Clinical studies, education, and evidence-driven care.</h2>
          </div>
          <button onClick={() => onNavigate('/contact-us')} className="inline-flex items-center gap-3 rounded-[14px] bg-white px-6 py-4 text-sm font-semibold text-[#1750d1]">
            Enquire <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </main>
  );
}
