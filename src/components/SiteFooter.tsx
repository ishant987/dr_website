import { Mail, MapPin, Phone, ShieldCheck, Instagram, Youtube } from 'lucide-react';
import { AppRoute } from '../types';
import { CLINIC_INFO } from '../data';

interface SiteFooterProps {
  onNavigate: (route: AppRoute) => void;
}

const quickLinks: Array<{ label: string; route: AppRoute }> = [
  { label: 'Home', route: '/' },
  { label: 'About Us', route: '/about-us' },
  { label: 'Treatments', route: '/treatments' },
  { label: 'Research', route: '/research' },
  { label: 'Resources', route: '/resources' },
  { label: 'Contact Us', route: '/contact-us' }
];

export default function SiteFooter({ onNavigate }: SiteFooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-10 bg-[#12204a] text-white">
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-white/10 pb-10 lg:grid-cols-[1.1fr_0.8fr_1fr]">
          <div>
            <button onClick={() => onNavigate('/')} className="flex items-center gap-4 text-left">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-white">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <p className="font-[var(--font-display)] text-[24px] leading-none">{CLINIC_INFO.doctorName}</p>
                <p className="mt-2 text-sm text-white/70">{CLINIC_INFO.name}</p>
              </div>
            </button>
            <div className="mt-6 flex gap-2">
              <a className="grid h-9 w-9 place-items-center rounded-xl bg-white/10 text-white/80" href="#" aria-label="Instagram">
                <Instagram className="h-4 w-4" />
              </a>
              <a className="grid h-9 w-9 place-items-center rounded-xl bg-white/10 text-white/80" href="#" aria-label="YouTube">
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-[16px] font-semibold">Quick Links</h4>
            <ul className="mt-5 space-y-3 text-sm text-white/75">
              {quickLinks.map(({ label, route }) => (
                <li key={label}>
                  <button onClick={() => onNavigate(route)} className="transition hover:text-white">
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[16px] font-semibold">Contact Us</h4>
            <ul className="mt-5 space-y-4 text-sm text-white/75">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                <span>{CLINIC_INFO.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                <span>{CLINIC_INFO.phone} / {CLINIC_INFO.phoneAlt1} / {CLINIC_INFO.phoneMobile}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                <span>{CLINIC_INFO.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 py-5 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} Dr. Anirban Majumdar. All Rights Reserved.</p>
          <div className="flex gap-6">
            <button onClick={() => onNavigate('/contact-us')} className="transition hover:text-white">Privacy Policy</button>
            <button onClick={() => onNavigate('/contact-us')} className="transition hover:text-white">Terms & Conditions</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
