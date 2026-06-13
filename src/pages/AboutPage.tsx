import { ArrowRight, Award, CalendarDays, CheckCircle2, MapPin, Stethoscope, Users } from 'lucide-react';
import type { AppRoute } from '../types';
import type { ComponentType } from 'react';
import { ACADEMIC_APPOINTMENTS, CLINIC_INFO, DOCTOR_AWARDS, DOCTOR_CREDENTIALS, MEMBERSHIPS } from '../data';
import doctorPortrait from '../../assets/doctor.png';

interface AboutPageProps {
  onNavigate: (route: AppRoute) => void;
}

export default function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <main className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
      <section className="grid gap-8 lg:grid-cols-[1fr_0.85fr]">
        <div className="rounded-[28px] border border-slate-100 bg-white p-8 shadow-[0_18px_50px_rgba(15,23,42,0.06)]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#3450a5]">About Us</p>
          <h1 className="mt-4 text-[42px] font-semibold tracking-[-0.04em] text-[#172554] sm:text-[56px]">
            A clinic built around evidence, empathy, and long-term care.
          </h1>
          <p className="mt-5 max-w-3xl text-[16px] leading-8 text-slate-600">
            We are a dedicated endocrine and diabetes clinic focused on diagnosis, treatment, and follow-up care for hormone-related conditions.
            The team works with patients through lifestyle support, structured medicine plans, and careful monitoring.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => onNavigate('/appointment')} className="inline-flex items-center gap-3 rounded-[14px] bg-[#1750d1] px-6 py-4 text-sm font-semibold text-white">
              <CalendarDays className="h-4 w-4" />
              Book Appointment
            </button>
            <button onClick={() => onNavigate('/contact-us')} className="inline-flex items-center gap-3 rounded-[14px] border border-slate-200 bg-white px-6 py-4 text-sm font-semibold text-slate-700">
              <MapPin className="h-4 w-4 text-[#1750d1]" />
              Contact Us
            </button>
          </div>
        </div>

        <button onClick={() => onNavigate('/dr-anirban-majumder')} className="overflow-hidden rounded-[28px] border border-slate-100 bg-white shadow-[0_18px_50px_rgba(15,23,42,0.06)]">
          <img src={doctorPortrait} alt="Dr. Anirban Majumdar" className="h-full w-full object-cover" />
        </button>
      </section>

      <section className="mt-8 grid gap-5 lg:grid-cols-3">
        <Card title="Mission" icon={Stethoscope} body="To deliver high-quality endocrine care with clear communication and patient-first decision making." />
        <Card title="Team" icon={Users} body="The clinic works with nutrition support and diabetes education for better long-term outcomes." />
        <Card title="Recognition" icon={Award} body="Professional credentials, academic appointments, and clinical awards support the practice." />
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-[24px] border border-slate-100 bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.05)]">
          <h2 className="text-[26px] font-semibold tracking-[-0.03em] text-[#172554]">Credentials</h2>
          <ul className="mt-5 space-y-3 text-sm text-slate-600">
            {DOCTOR_CREDENTIALS.map((item) => (
              <li key={item.degree} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1750d1]" />
                <span>
                  <strong>{item.degree}</strong> - {item.institution}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[24px] border border-slate-100 bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.05)]">
          <h2 className="text-[26px] font-semibold tracking-[-0.03em] text-[#172554]">Academic Appointments</h2>
          <ul className="mt-5 space-y-3 text-sm text-slate-600">
            {ACADEMIC_APPOINTMENTS.map((item) => (
              <li key={item.role} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1750d1]" />
                <span>
                  <strong>{item.role}</strong> - {item.organization}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-[24px] border border-slate-100 bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.05)]">
          <h2 className="text-[26px] font-semibold tracking-[-0.03em] text-[#172554]">Awards</h2>
          <div className="mt-5 space-y-4">
            {DOCTOR_AWARDS.map((item) => (
              <div key={item.title} className="rounded-[18px] bg-[#f7f9ff] p-4">
                <p className="font-semibold text-[#172554]">{item.title}</p>
                <p className="text-sm text-slate-600">{item.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[24px] border border-slate-100 bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.05)]">
          <h2 className="text-[26px] font-semibold tracking-[-0.03em] text-[#172554]">Memberships</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {MEMBERSHIPS.map((item) => (
              <span key={item} className="rounded-full bg-[#edf4ff] px-4 py-2 text-sm font-medium text-[#2450b0]">
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function Card({
  title,
  icon: Icon,
  body
}: {
  title: string;
  icon: ComponentType<{ className?: string }>;
  body: string;
}) {
  return (
    <div className="rounded-[24px] border border-slate-100 bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.05)]">
      <div className="flex items-start gap-4">
        <div className="grid h-12 w-12 place-items-center rounded-full bg-[#edf4ff] text-[#2450b0]">
          <Icon className="h-6 w-6" />
        </div>
        <div>
          <h3 className="text-[22px] font-semibold tracking-[-0.03em] text-[#172554]">{title}</h3>
          <p className="mt-2 text-sm leading-7 text-slate-600">{body}</p>
        </div>
      </div>
    </div>
  );
}
