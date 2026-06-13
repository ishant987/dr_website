import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  ClipboardList,
  Dna,
  GraduationCap,
  HeartPulse,
  MapPin,
  Phone,
  Mail,
  Plus,
  ShieldCheck,
  Stethoscope,
  Users,
  Youtube,
  Instagram,
  Facebook,
  Bone,
  Grid2x2,
  Brain,
  Activity,
  Microscope,
  ScanHeart,
  Pill,
  Trophy
} from 'lucide-react';
import type { AppRoute } from '../types';
import type { ComponentType, ReactNode } from 'react';
import doctorPortrait from '../../assets/doctor.png';
import clinicImage from '../../assets/kl.jpg';

interface HomePageProps {
  onNavigate: (route: AppRoute) => void;
}

const stats = [
  { value: '20+', label: 'Years Experience', icon: Users },
  { value: '5000+', label: 'Patients Treated', icon: ClipboardList },
  { value: '50+', label: 'Research Papers', icon: BookOpen },
  { value: '15+', label: 'Awards', icon: Trophy }
];

const features = [
  'International guidelines & protocols',
  'Advanced diagnostics & patient-centric care',
  'Privacy, comfort & trust',
  'Support for lifelong wellness'
];

const careAreas = [
  { icon: Dna, label: 'Diabetes' },
  { icon: HeartPulse, label: 'Thyroid Disorders' },
  { icon: Pill, label: 'Obesity' },
  { icon: ScanHeart, label: 'Hormonal Imbalances' },
  { icon: Users, label: 'PCOS / PCOD' },
  { icon: Bone, label: 'Osteoporosis' },
  { icon: Grid2x2, label: 'More' }
];

const researches = [
  { title: 'Peripheral Neuropathy in Diabetes', icon: Brain, accent: 'from-sky-500/15 to-cyan-500/10' },
  { title: 'Iodine Deficiency in Pregnancy', icon: Activity, accent: 'from-amber-500/15 to-orange-500/10' },
  { title: 'Gender Identity Disorder - An Overview', icon: Users, accent: 'from-fuchsia-500/15 to-violet-500/10' },
  { title: 'Thyroid & Autoimmune in Type 1 Diabetes', icon: Microscope, accent: 'from-rose-500/15 to-pink-500/10' },
  { title: 'Transgender Community Health Study', icon: ShieldCheck, accent: 'from-sky-500/15 to-blue-500/10' }
];

function SectionButton({
  children,
  variant = 'primary',
  onClick
}: {
    children: ReactNode;
  variant?: 'primary' | 'secondary';
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={
        variant === 'primary'
          ? 'inline-flex items-center justify-center gap-3 rounded-[14px] bg-[#1750d1] px-6 py-4 text-sm font-semibold text-white shadow-[0_18px_34px_rgba(23,80,209,0.28)] transition hover:-translate-y-0.5 hover:bg-[#0f46c7]'
          : 'inline-flex items-center justify-center gap-3 rounded-[14px] border border-slate-200 bg-white px-6 py-4 text-sm font-semibold text-slate-700 shadow-[0_12px_28px_rgba(15,23,42,0.06)] transition hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50'
      }
    >
      {children}
    </button>
  );
}

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <main className="bg-[#f7f9ff] text-slate-800">
      <section id="home" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(56,123,255,0.18),transparent_30%),radial-gradient(circle_at_80%_20%,rgba(99,102,241,0.12),transparent_24%),linear-gradient(180deg,#ffffff_0%,#f7f9ff_100%)]" />
        <div className="relative mx-auto max-w-[1440px] px-4 pb-12 pt-6 sm:px-6 lg:pb-16 lg:pt-10">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="max-w-[640px]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#3450a5]">Expert care. Lasting results.</p>
              <h1 className="mt-4 text-[52px] font-semibold leading-[0.98] tracking-[-0.05em] text-[#172554] sm:text-[72px]">
                Hormone Balance,
                <span className="block text-[#2f63d5]">Better Life</span>
              </h1>
              <p className="mt-5 max-w-[540px] text-[17px] leading-8 text-slate-600">
                Specialized care for Diabetes, Obesity, Thyroid & Hormone disorders with compassion, innovation & excellence.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <SectionButton onClick={() => onNavigate('/appointment')}>
                  <CalendarDays className="h-4 w-4" />
                  Book Appointment
                  <ArrowRight className="h-4 w-4" />
                </SectionButton>
                <SectionButton variant="secondary" onClick={() => onNavigate('/treatments')}>
                  Explore Treatments
                  <ArrowRight className="h-4 w-4 text-[#1750d1]" />
                </SectionButton>
              </div>

              <div className="mt-10 grid gap-3 rounded-[18px] border border-white bg-white/90 p-4 shadow-[0_16px_50px_rgba(15,23,42,0.08)] sm:grid-cols-4">
                {stats.map(({ value, label, icon: Icon }) => (
                  <div key={label} className="flex items-center gap-3 rounded-2xl px-2 py-1">
                    <div className="grid h-10 w-10 place-items-center rounded-full bg-[#eef4ff] text-[#2550b5]">
                      <Icon className="h-15 w-5" />
                    </div>
                    <div>
                      <div className="text-[18px] font-bold text-[#18306f]">{value}</div>
                      <div className="text-[11px] leading-tight text-slate-500">{label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute left-1/2 top-8 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(95,146,255,0.30)_0%,rgba(95,146,255,0.14)_38%,rgba(95,146,255,0)_74%)] blur-[2px]" />

              <div className="relative mx-auto h-[560px] max-w-[620px]">
                <div className="absolute inset-8 rounded-[54px] bg-[linear-gradient(145deg,rgba(219,231,255,0.95)_0%,rgba(196,214,255,0.92)_48%,rgba(177,199,255,0.92)_100%)] shadow-[0_28px_90px_rgba(59,130,246,0.18)]" />
                <div className="absolute inset-8 rounded-[54px] bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.26),transparent_55%)]" />
                <div className="absolute inset-x-14 top-16 bottom-14 rounded-[42px] bg-white/12 backdrop-blur-[1px]" />
                <button
                  onClick={() => onNavigate('/about-us')}
                  className="absolute left-[11%] top-[29%] grid h-[60px] w-[60px] place-items-center rounded-full bg-white text-[#2550b5] shadow-xl shadow-white/30"
                  aria-label="About us"
                >
                  <Dna className="h-7 w-7" />
                </button>
                <button
                  onClick={() => onNavigate('/resources')}
                  className="absolute right-[11%] top-[24%] grid h-[60px] w-[60px] place-items-center rounded-full bg-white text-[#2550b5] shadow-xl shadow-white/30"
                  aria-label="Resources"
                >
                  <Activity className="h-7 w-7" />
                </button>
                <button
                  onClick={() => onNavigate('/treatments')}
                  className="absolute left-[8%] bottom-[22%] grid h-[60px] w-[60px] place-items-center rounded-full bg-white text-[#2550b5] shadow-xl shadow-white/30"
                  aria-label="Treatments"
                >
                  <ClipboardList className="h-7 w-7" />
                </button>
                <button
                  onClick={() => onNavigate('/research')}
                  className="absolute right-[7%] bottom-[28%] grid h-[60px] w-[60px] place-items-center rounded-full bg-white text-[#2550b5] shadow-xl shadow-white/30"
                  aria-label="Research"
                >
                  <Users className="h-7 w-7" />
                </button>
                <button
                  onClick={() => onNavigate('/about-us')}
                  className="absolute inset-x-12 top-8 bottom-8 flex items-end justify-center overflow-hidden rounded-[42px]"
                  aria-label="Doctor profile"
                >
                  <img
                    src={doctorPortrait}
                    alt="Dr. Anirban Majumdar"
                    className="h-full max-h-full w-auto max-w-full scale-[1.12] object-contain object-bottom drop-shadow-[0_28px_60px_rgba(15,23,42,0.26)]"
                  />
                </button>
                <div className="absolute inset-x-14 bottom-4 h-20 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.45)_0%,rgba(255,255,255,0)_72%)] blur-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="relative mx-auto max-w-[1440px] px-4 pb-8 sm:px-6">
        <div className="rounded-[28px] border border-slate-100 bg-white p-5 shadow-[0_18px_50px_rgba(15,23,42,0.06)]">
          <div className="grid gap-6 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
            <button onClick={() => onNavigate('/about-us')} className="overflow-hidden rounded-[22px] border border-slate-100 text-left">
              <img src={clinicImage} alt="Clinic interior" className="h-[320px] w-full object-cover sm:h-[360px] lg:h-[390px]" />
            </button>
            <div className="px-1 py-2">
              <h2 className="text-[34px] font-semibold leading-tight tracking-[-0.04em] text-[#172554]">
                Diabetes • Obesity • Thyroid
                <span className="block text-[#2f63d5]">& Hormone Clinic</span>
              </h2>
              <p className="mt-4 max-w-[500px] text-[15px] leading-7 text-slate-600">
                We provide comprehensive and personalized care using advanced technology and evidence-based protocols.
              </p>
              <ul className="mt-5 space-y-3 text-[14px] text-slate-600">
                {features.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-[#2f63d5] text-white">
                      <Plus className="h-3 w-3" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="resources" className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6">
        <div className="grid gap-4 md:grid-cols-3">
          <ClickableCard
            title="Meet the Doctor"
            body="Know more about Dr. Anirban Majumdar and his expertise."
            icon={Users}
            tone="from-blue-600 to-[#466ee3]"
            action="Learn More"
            onClick={() => onNavigate('/about-us')}
          />
          <ClickableCard
            title="Our Programs"
            body="Personalized programs for Diabetes, Thyroid, Obesity & more."
            icon={ClipboardList}
            tone="from-teal-500 to-[#178f95]"
            action="Explore Programs"
            onClick={() => onNavigate('/resources')}
          />
          <ClickableCard
            title="Courses We Offer"
            body="Professional training & certification programs for healthcare professionals."
            icon={GraduationCap}
            tone="from-violet-600 to-[#8b4ac5]"
            action="View Courses"
            onClick={() => onNavigate('/resources')}
          />
        </div>
      </section>

      <section id="treatments" className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6">
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-[26px] font-semibold tracking-[-0.03em] text-[#172554]">Treatment & Disease Information</h3>
          <SectionButton variant="secondary" onClick={() => onNavigate('/treatments')}>
            View All Treatments
            <ArrowRight className="h-4 w-4 text-[#1750d1]" />
          </SectionButton>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-7">
          {careAreas.map(({ icon: Icon, label }, index) => (
            <button
              key={label}
              onClick={() => onNavigate(index === 0 ? '/services/diabetes' : index === 1 ? '/services/thyroid' : index === 2 ? '/services/obesity' : '/treatments')}
              className="rounded-[18px] border border-slate-100 bg-white p-4 text-center shadow-[0_12px_28px_rgba(15,23,42,0.04)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(15,23,42,0.07)]"
            >
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[#f3f7ff] text-[#2550b5]">
                <Icon className="h-6 w-6" />
              </div>
              <p className="mt-3 text-[13px] font-medium text-slate-700">{label}</p>
            </button>
          ))}
        </div>
      </section>

      <section id="research" className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6">
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-[26px] font-semibold tracking-[-0.03em] text-[#172554]">Our Researches Worldwide</h3>
          <SectionButton variant="secondary" onClick={() => onNavigate('/research')}>
            View All Research
            <ArrowRight className="h-4 w-4 text-[#1750d1]" />
          </SectionButton>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {researches.map(({ title, icon: Icon, accent }) => (
            <button
              key={title}
              onClick={() => onNavigate('/research')}
              className={`relative overflow-hidden rounded-[18px] border border-slate-100 bg-gradient-to-br ${accent} p-4 text-left shadow-[0_12px_28px_rgba(15,23,42,0.05)] transition hover:-translate-y-0.5`}
            >
              <div className="mb-8 inline-flex rounded-full bg-[#1750d1] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white">
                Research
              </div>
              <h4 className="max-w-[180px] text-[15px] font-semibold leading-6 text-slate-800">{title}</h4>
              <span className="mt-6 inline-block text-sm font-medium text-[#1750d1]">
                Read More <ArrowRight className="ml-1 inline-block h-4 w-4" />
              </span>
              <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-95">
                <div className="grid h-16 w-16 place-items-center rounded-full bg-white/70 text-[#2f63d5] shadow-lg backdrop-blur">
                  <Icon className="h-7 w-7" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6">
        <div className="flex items-center justify-between gap-4 rounded-[18px] bg-[#234fd4] px-5 py-5 text-white shadow-[0_18px_38px_rgba(35,79,212,0.24)]">
          <div className="flex items-center gap-4">
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white/15">
              <CalendarDays className="h-7 w-7" />
            </div>
            <div>
              <h3 className="text-[22px] font-semibold tracking-[-0.03em]">Ready to Take the First Step?</h3>
              <p className="mt-1 text-sm text-white/85">Book an appointment today and take the first step towards a healthier you.</p>
            </div>
          </div>
          <SectionButton onClick={() => onNavigate('/appointment')}>
            Book Appointment
            <ArrowRight className="h-4 w-4" />
          </SectionButton>
        </div>
      </section>
    </main>
  );
}

function ClickableCard({
  title,
  body,
  icon: Icon,
  tone,
  action,
  onClick
}: {
  title: string;
  body: string;
  icon: ComponentType<{ className?: string }>;
  tone: string;
  action: string;
  onClick: () => void;
}) {
  return (
    <button onClick={onClick} className="rounded-[24px] border border-slate-100 bg-white p-6 text-left shadow-[0_18px_50px_rgba(15,23,42,0.05)] transition hover:-translate-y-0.5">
      <div className="flex items-start gap-4">
        <div className={`grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br ${tone} text-white shadow-lg`}>
          <Icon className="h-7 w-7" />
        </div>
        <div>
          <h4 className="text-[22px] font-semibold tracking-[-0.03em] text-[#172554]">{title}</h4>
          <p className="mt-2 max-w-[220px] text-sm leading-7 text-slate-600">{body}</p>
          <span className="mt-4 inline-block text-sm font-semibold text-[#1750d1]">
            {action} <ArrowRight className="ml-1 inline-block h-4 w-4" />
          </span>
        </div>
      </div>
    </button>
  );
}
