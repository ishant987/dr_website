import { ArrowRight, CalendarDays, CheckCircle2, Phone } from 'lucide-react';
import type { AppRoute } from '../types';
import { CLINIC_INFO } from '../data';

interface AppointmentPageProps {
  onNavigate: (route: AppRoute) => void;
}

export default function AppointmentPage({ onNavigate }: AppointmentPageProps) {
  return (
    <main className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
      <section className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
        <div className="rounded-[28px] border border-slate-100 bg-white p-8 shadow-[0_18px_50px_rgba(15,23,42,0.06)]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#3450a5]">Appointment</p>
          <h1 className="mt-4 text-[42px] font-semibold tracking-[-0.04em] text-[#172554] sm:text-[56px]">
            Book your consultation.
          </h1>
          <p className="mt-4 max-w-3xl text-[16px] leading-8 text-slate-600">
            This page is your direct entry point for booking. You can call the clinic or send a request through your own form implementation.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`tel:${CLINIC_INFO.phoneMobile}`} className="inline-flex items-center gap-3 rounded-[14px] bg-[#1750d1] px-6 py-4 text-sm font-semibold text-white">
              <Phone className="h-4 w-4" />
              Call Now
            </a>
            <button onClick={() => onNavigate('/contact-us')} className="inline-flex items-center gap-3 rounded-[14px] border border-slate-200 bg-white px-6 py-4 text-sm font-semibold text-slate-700">
              <ArrowRight className="h-4 w-4 text-[#1750d1]" />
              View Contact
            </button>
          </div>
        </div>

        <div className="rounded-[28px] border border-slate-100 bg-[#234fd4] p-8 text-white shadow-[0_18px_50px_rgba(35,79,212,0.24)]">
          <div className="flex items-center gap-3">
            <CalendarDays className="h-6 w-6" />
            <h2 className="text-[24px] font-semibold tracking-[-0.03em]">What to expect</h2>
          </div>
          <ul className="mt-6 space-y-4 text-sm text-white/85">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              Bring prior reports, current medicines, and your recent sugar or thyroid labs.
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              Use this route as the primary booking destination from the header button.
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              A consultation plan can then be discussed in person or by phone.
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
