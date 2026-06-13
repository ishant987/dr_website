import { ArrowRight, CheckCircle2, HeartPulse, Microscope, Stethoscope } from 'lucide-react';
import type { AppRoute } from '../types';
import type { ComponentType } from 'react';
import { SERVICES } from '../data';

interface TreatmentsPageProps {
  onNavigate: (route: AppRoute) => void;
  currentRoute: AppRoute;
}

export default function TreatmentsPage({ onNavigate, currentRoute }: TreatmentsPageProps) {
  const selected = SERVICES.find((service) => service.route === currentRoute);

  return (
    <main className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
      <section className="rounded-[28px] border border-slate-100 bg-white p-8 shadow-[0_18px_50px_rgba(15,23,42,0.06)]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#3450a5]">Treatments</p>
        <h1 className="mt-4 text-[42px] font-semibold tracking-[-0.04em] text-[#172554] sm:text-[56px]">
          Specialized care for diabetes, thyroid, obesity, and hormonal disorders.
        </h1>
        <p className="mt-4 max-w-3xl text-[16px] leading-8 text-slate-600">
          Choose a treatment below to view the full service overview, or use the section to move into the clinic-specific care pages.
        </p>
      </section>

      {selected ? (
        <section className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[24px] border border-slate-100 bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.05)]">
            <div className="flex items-center gap-3 text-[#1750d1]">
              <HeartPulse className="h-5 w-5" />
              <span className="text-sm font-semibold uppercase tracking-[0.2em]">Selected Service</span>
            </div>
            <h2 className="mt-4 text-[30px] font-semibold tracking-[-0.03em] text-[#172554]">{selected.title}</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">{selected.longDesc}</p>
            <div className="mt-6 space-y-3">
              {selected.focusPoints.map((point) => (
                <div key={point} className="flex items-start gap-3 rounded-[16px] bg-[#f7f9ff] p-4 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1750d1]" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
            <button onClick={() => onNavigate('/appointment')} className="mt-6 inline-flex items-center gap-3 rounded-[14px] bg-[#1750d1] px-6 py-4 text-sm font-semibold text-white">
              Book Appointment
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="rounded-[24px] border border-slate-100 bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.05)]">
            <h3 className="text-[24px] font-semibold tracking-[-0.03em] text-[#172554]">Treatment Highlights</h3>
            <div className="mt-5 grid gap-4">
              <Info icon={Stethoscope} title="Evidence-based care" text="Structured, guideline-aligned treatment plans with follow-up." />
              <Info icon={Microscope} title="Lab guided" text="Focused on the relevant tests and interpretation for each condition." />
              <Info icon={HeartPulse} title="Lifestyle support" text="Diet, activity, and self-care recommendations included." />
            </div>
          </div>
        </section>
      ) : null}

      <section className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {SERVICES.map((service) => (
          <button
            key={service.id}
            onClick={() => onNavigate(service.route)}
            className="rounded-[22px] border border-slate-100 bg-white p-6 text-left shadow-[0_18px_50px_rgba(15,23,42,0.05)] transition hover:-translate-y-0.5"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#3450a5]">Treatment</p>
            <h3 className="mt-3 text-[22px] font-semibold tracking-[-0.03em] text-[#172554]">{service.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">{service.shortDesc}</p>
            <span className="mt-4 inline-block text-sm font-semibold text-[#1750d1]">
              View Details <ArrowRight className="ml-1 inline-block h-4 w-4" />
            </span>
          </button>
        ))}
      </section>
    </main>
  );
}

function Info({
  icon: Icon,
  title,
  text
}: {
  icon: ComponentType<{ className?: string }>;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-[18px] bg-[#f7f9ff] p-4">
      <div className="flex items-start gap-3">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-[#1750d1]">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <p className="font-semibold text-[#172554]">{title}</p>
          <p className="mt-1 text-sm leading-6 text-slate-600">{text}</p>
        </div>
      </div>
    </div>
  );
}
