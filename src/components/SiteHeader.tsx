import { ChevronDown, CalendarDays, Menu, Phone, Mail, MapPin, Stethoscope, Instagram, Facebook, Youtube } from 'lucide-react';
import { AppRoute } from '../types';

interface SiteHeaderProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

const navItems: Array<{ label: string; route: AppRoute; hasDropdown?: boolean }> = [
  { label: 'Home', route: '/' },
  { label: 'About Us', route: '/about-us' },
  { label: 'Treatments', route: '/treatments', hasDropdown: true },
  { label: 'Research', route: '/research' },
  { label: 'Resources', route: '/resources' },
  { label: 'Contact Us', route: '/contact-us' }
];

const topBarItems = [
  { icon: MapPin, text: '26A, Gariahat Road (South), Dhakuria, Kolkata - 700031' },
  { icon: Phone, text: '033 - 35560180 / 24148295 / 6291768688' },
  { icon: Mail, text: 'dranirban.mazumdar11@gmail.com' }
];

export default function SiteHeader({ currentRoute, onNavigate }: SiteHeaderProps) {
  const activeClass = (route: AppRoute) =>
    currentRoute === route || (route !== '/' && currentRoute.startsWith(route))
      ? 'text-[#1750d1]'
      : 'text-slate-600 hover:text-[#1750d1]';

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/88 backdrop-blur-xl">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 py-3 text-[12px] text-slate-500">
          <div className="flex flex-wrap items-center gap-5">
            {topBarItems.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-[#4f6bbd]" />
                <span>{text}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <a className="grid h-8 w-8 place-items-center rounded-full border border-slate-200 text-slate-600 transition hover:border-[#1750d1] hover:text-[#1750d1]" href="#" aria-label="Instagram">
              <Instagram className="h-4 w-4" />
            </a>
            <a className="grid h-8 w-8 place-items-center rounded-full border border-slate-200 text-slate-600 transition hover:border-[#1750d1] hover:text-[#1750d1]" href="#" aria-label="Facebook">
              <Facebook className="h-4 w-4" />
            </a>
            <a className="grid h-8 w-8 place-items-center rounded-full border border-slate-200 text-slate-600 transition hover:border-[#1750d1] hover:text-[#1750d1]" href="#" aria-label="YouTube">
              <Youtube className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-4 py-4 lg:flex-row lg:items-center lg:justify-between">
          <button
            onClick={() => onNavigate('/')}
            className="flex items-center gap-4 text-left"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1b3f8d] to-[#5c7bdc] text-white shadow-lg shadow-[#4f6bbd]/20">
              <Stethoscope className="h-6 w-6" />
            </div>
            <div>
              <p className="font-[var(--font-display)] text-[22px] leading-none text-[#18306f]">Dr. Anirban Majumdar</p>
              <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.22em] text-slate-500">
                Diabetes • Obesity • Thyroid & Hormone Clinic
              </p>
            </div>
          </button>

          <div className="flex flex-wrap items-center gap-2 lg:gap-4">
            <nav className="flex flex-wrap items-center justify-center gap-2 text-[14px] font-medium text-slate-600">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => onNavigate(item.route)}
                  className={`inline-flex items-center rounded-full px-4 py-2 transition ${activeClass(item.route)} ${currentRoute === item.route ? 'bg-[#edf4ff]' : ''}`}
                >
                  {item.label}
                  {item.hasDropdown ? <ChevronDown className="ml-1 h-3.5 w-3.5" /> : null}
                </button>
              ))}
            </nav>

            <button
              onClick={() => onNavigate('/appointment')}
              className="inline-flex items-center gap-2 rounded-[18px] bg-[#1750d1] px-5 py-3 text-sm font-semibold text-white shadow-[0_18px_34px_rgba(23,80,209,0.28)] transition hover:-translate-y-0.5 hover:bg-[#0f46c7]"
            >
              <CalendarDays className="h-4 w-4" />
              Book Appointment
            </button>

            <button className="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 text-slate-700 lg:hidden" aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
