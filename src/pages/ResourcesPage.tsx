import { ArrowRight, CalendarDays, GraduationCap, Users } from 'lucide-react';
import type { AppRoute } from '../types';
import type { ComponentType } from 'react';
import { COURSES, DSME_CAMP_DETAILS } from '../data';

interface ResourcesPageProps {
  onNavigate: (route: AppRoute) => void;
}

export default function ResourcesPage({ onNavigate }: ResourcesPageProps) {
  return (
    <main className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
      <section className="rounded-[28px] border border-slate-100 bg-white p-8 shadow-[0_18px_50px_rgba(15,23,42,0.06)]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#3450a5]">Resources</p>
        <h1 className="mt-4 text-[42px] font-semibold tracking-[-0.04em] text-[#172554] sm:text-[56px]">
          Education, training, and patient support.
        </h1>
        <p className="mt-4 max-w-3xl text-[16px] leading-8 text-slate-600">
          Here you can view the clinic's education programs, professional courses, and diabetes self-management camp details.
        </p>
      </section>

      <section className="mt-8 grid gap-4 md:grid-cols-2">
        <InfoCard icon={GraduationCap} title="Courses" text="Professional endocrine and diabetes learning programs for healthcare teams." />
        <InfoCard icon={Users} title="Patient Education" text="Structured support material for lifestyle, medicine, and follow-up guidance." />
      </section>

      <section className="mt-8 grid gap-4 lg:grid-cols-2">
        {COURSES.map((course) => (
          <article key={course.title} className="rounded-[24px] border border-slate-100 bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.05)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#3450a5]">{course.acronym}</p>
                <h2 className="mt-2 text-[24px] font-semibold tracking-[-0.03em] text-[#172554]">{course.title}</h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">{course.targetAudience}</p>
                <p className="mt-3 text-sm leading-7 text-slate-600">{course.collaboration}</p>
              </div>
            </div>
            <div className="mt-5 space-y-2 text-sm text-slate-600">
              {course.keyFeatures.map((feature) => (
                <div key={feature} className="rounded-[16px] bg-[#f7f9ff] p-4">
                  {feature}
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>

      <section className="mt-8 rounded-[24px] border border-slate-100 bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.05)]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#3450a5]">DSME Camp</p>
            <h2 className="mt-2 text-[26px] font-semibold tracking-[-0.03em] text-[#172554]">{DSME_CAMP_DETAILS.title}</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">{DSME_CAMP_DETAILS.location}</p>
          </div>
          <button onClick={() => onNavigate('/appointment')} className="inline-flex items-center gap-3 rounded-[14px] bg-[#1750d1] px-6 py-4 text-sm font-semibold text-white">
            Book Appointment <ArrowRight className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {DSME_CAMP_DETAILS.timeline.map((item) => (
            <div key={item.time} className="rounded-[16px] bg-[#f7f9ff] p-4 text-sm text-slate-700">
              <span className="font-semibold text-[#172554]">{item.time}</span> - {item.event}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

function InfoCard({
  icon: Icon,
  title,
  text
}: {
  icon: ComponentType<{ className?: string }>;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-[24px] border border-slate-100 bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.05)]">
      <div className="flex items-start gap-4">
        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#edf4ff] text-[#1750d1]">
          <Icon className="h-6 w-6" />
        </div>
        <div>
          <h2 className="text-[22px] font-semibold tracking-[-0.03em] text-[#172554]">{title}</h2>
          <p className="mt-2 text-sm leading-7 text-slate-600">{text}</p>
        </div>
      </div>
    </div>
  );
}
