import { ArrowRight, Clock3, Mail, MapPin, Phone } from 'lucide-react';
import type { AppRoute } from '../types';
import type { ComponentType } from 'react';
import { CLINIC_INFO } from '../data';

interface ContactPageProps {
  onNavigate: (route: AppRoute) => void;
}

export default function ContactPage({ onNavigate }: ContactPageProps) {
  return (
    <main className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
      <section className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
        <div className="rounded-[28px] border border-slate-100 bg-white p-8 shadow-[0_18px_50px_rgba(15,23,42,0.06)]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#3450a5]">Contact Us</p>
          <h1 className="mt-4 text-[42px] font-semibold tracking-[-0.04em] text-[#172554] sm:text-[56px]">
            Visit the clinic or book a consultation.
          </h1>
          <p className="mt-4 max-w-3xl text-[16px] leading-8 text-slate-600">
            You can reach the clinic through phone, email, or by booking an appointment page from the top navigation.
          </p>

          <button onClick={() => onNavigate('/appointment')} className="mt-8 inline-flex items-center gap-3 rounded-[14px] bg-[#1750d1] px-6 py-4 text-sm font-semibold text-white">
            Book Appointment <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="rounded-[28px] border border-slate-100 bg-[#234fd4] p-8 text-white shadow-[0_18px_50px_rgba(35,79,212,0.24)]">
          <h2 className="text-[24px] font-semibold tracking-[-0.03em]">Clinic Details</h2>
          <div className="mt-6 space-y-5 text-sm text-white/85">
            <Detail icon={MapPin} label="Address" value={CLINIC_INFO.address} />
            <Detail icon={Phone} label="Phone" value={`${CLINIC_INFO.phone} / ${CLINIC_INFO.phoneAlt1} / ${CLINIC_INFO.phoneMobile}`} />
            <Detail icon={Mail} label="Email" value={CLINIC_INFO.email} />
            <Detail icon={Clock3} label="Working Hours" value={`${CLINIC_INFO.workingHours} | ${CLINIC_INFO.closedDays}`} />
          </div>
        </div>
      </section>
    </main>
  );
}

function Detail({
  icon: Icon,
  label,
  value
}: {
  icon: ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70">{label}</p>
        <p className="mt-1 leading-7">{value}</p>
      </div>
    </div>
  );
}
