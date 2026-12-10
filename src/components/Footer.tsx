import { type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { groupInfo } from '../data/groupData';
import { responsiveImage } from '../utils/image';

/** Thông tin liên hệ & sinh hoạt của Đội */
const contact = {
  founded: '22-2-2002',
  meetingTime: '19h00 tối thứ 5 hằng tuần',
  venue: 'Sảnh nhà đa năng C3',
  address: '459 Tôn Đức Thắng, phường Hòa Khánh, thành phố Đà Nẵng',
  email: 'doicongtacxahoidhsp2526@gmail.com',
  tiktok: 'https://www.tiktok.com/@ctxhspdn2202?_t=ZS-8zy9MLrKmHc&_r=1',
  facebookName: 'Đội Công Tác Xã Hội - Trường Đại học Sư phạm - Đại học Đà Nẵng',
  facebook: 'https://www.facebook.com/ctxhsuphamdanang',
  // Toạ độ Trường Đại học Sư phạm – Đại học Đà Nẵng (459 Tôn Đức Thắng, Hoà Khánh, Đà Nẵng)
  coords: '16.0616498,108.1591151',
  map: 'https://www.google.com/maps/search/?api=1&query=16.0616498%2C108.1591151',
};

const quickLinks = [
  { to: '/#gioi-thieu', label: 'Giới thiệu' },
  { to: '/#hoat-dong-tinh-nguyen', label: 'Hoạt động tình nguyện' },
  { to: '/#hoat-dong-khac', label: 'Hoạt động khác' },
  { to: '/#dong-thoi-gian', label: 'Hành trình 25 năm' },
  { to: '/#loi-chuc', label: 'Gửi lời chúc' },
  { to: '/thu-vien-anh', label: 'Thư viện ảnh' },
  { to: '/ban-chu-nhiem', label: 'Ban chủ nhiệm' },
];

/** Footer - Phần chân trang với thông tin sinh hoạt và liên hệ */
export default function Footer() {
  const currentYear = new Date().getFullYear();
  const anniversaryYear = groupInfo.foundedYear + groupInfo.anniversaryYear;

  return (
    <footer className="relative bg-white dark:bg-gray-950">
      {/* Đường viền gradient trên cùng */}
      <div className="h-1 bg-gradient-to-r from-amber-400 via-amber-500 to-emerald-500" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Thương hiệu */}
          <div className="sm:col-span-2 lg:col-span-4">
            <a href="#top" className="flex items-center gap-3">
              <img
                {...responsiveImage('/doicongtacxahoi/logodoi.jpg', '56px')}
                alt="Logo Đội Công tác Xã hội"
                className="h-14 w-14 rounded-full object-cover ring-2 ring-white shadow-md dark:ring-gray-800"
                loading="lazy"
              />
              <span className="leading-tight">
                <span className="block text-base font-bold text-gray-900 dark:text-white">
                  {groupInfo.name}
                </span>
                <span className="mt-0.5 block text-xs font-medium text-gray-500 dark:text-gray-400">
                  Trường Đại học Sư phạm – Đại học Đà Nẵng
                </span>
              </span>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-gray-600 dark:text-gray-400">
              {groupInfo.tagline}
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700 dark:border-amber-800/60 dark:bg-amber-900/20 dark:text-amber-300">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" aria-hidden="true" />
              Kỷ niệm {groupInfo.anniversaryYear} năm thành lập ({anniversaryYear})
            </div>

            {/* Mạng xã hội */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href={contact.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok Đội Công tác Xã hội"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-900 transition-colors hover:border-gray-300 hover:text-gray-700 dark:border-gray-800 dark:text-white dark:hover:border-gray-600 dark:hover:text-gray-300"
              >
                <TikTokIcon className="h-4 w-4" />
              </a>
              <a
                href={contact.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Đội Công tác Xã hội"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-[#1877F2] transition-colors hover:border-blue-300 hover:text-blue-700 dark:border-gray-800 dark:text-blue-400 dark:hover:border-blue-700 dark:hover:text-blue-300"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${contact.email}`}
                aria-label="Gửi email cho Đội"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-[#EA4335] transition-colors hover:border-red-300 hover:text-red-700 dark:border-gray-800 dark:text-red-400 dark:hover:border-red-700 dark:hover:text-red-300"
              >
                <MailIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Thông tin sinh hoạt */}
          <div className="sm:col-span-2 lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-gray-900 dark:text-white">
              Thông tin sinh hoạt
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm">
              <ContactRow icon={<CalendarIcon className="h-4 w-4" />} label="Thành lập" value={contact.founded} />
              <ContactRow icon={<ClockIcon className="h-4 w-4" />} label="Thời gian" value={contact.meetingTime} />
              <ContactRow icon={<MapPinIcon className="h-4 w-4" />} label="Địa điểm" value={contact.venue} />
              <li>
                <a
                  href={contact.map}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 text-gray-600 transition-colors hover:text-emerald-700 dark:text-gray-400 dark:hover:text-emerald-300"
                >
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-900/25 dark:text-emerald-400">
                    <MapIcon className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                      Địa chỉ
                    </span>
                    <span className="mt-0.5 block leading-relaxed group-hover:underline">
                      {contact.address}
                    </span>
                  </span>
                </a>
              </li>
            </ul>
          </div>

          {/* Liên kết nhanh */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-gray-900 dark:text-white">
              Khám phá
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex items-center gap-1.5 text-gray-600 transition-colors hover:text-emerald-700 dark:text-gray-400 dark:hover:text-emerald-300"
                  >
                    <span className="h-1 w-1 rounded-full bg-emerald-600 dark:bg-emerald-400" aria-hidden="true" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Liên hệ */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-gray-900 dark:text-white">
              Liên hệ
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-start gap-2.5 text-gray-600 transition-colors hover:text-emerald-700 dark:text-gray-400 dark:hover:text-emerald-300"
                >
                  <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#EA4335] dark:text-red-400" />
                  <span className="leading-relaxed">
                    Email
                    <span className="mt-0.5 block break-all text-xs text-gray-500 dark:text-gray-500">
                      {contact.email}
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={contact.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 text-gray-600 transition-colors hover:text-emerald-700 dark:text-gray-400 dark:hover:text-emerald-300"
                >
                  <FacebookIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#1877F2] dark:text-blue-400" />
                  <span className="leading-relaxed">
                    Facebook
                    <span className="mt-0.5 block text-xs text-gray-500 dark:text-gray-500">
                      {contact.facebookName}
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={contact.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 text-gray-600 transition-colors hover:text-emerald-700 dark:text-gray-400 dark:hover:text-emerald-300"
                >
                  <TikTokIcon className="mt-0.5 h-4 w-4 shrink-0 text-gray-900 dark:text-white" />
                  <span className="leading-relaxed">
                    TikTok
                    <span className="mt-0.5 block text-xs text-gray-500 dark:text-gray-500">@ctxhspdn2202</span>
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bản đồ chỉ đường */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900/50">
          <div className="flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-900/25 dark:text-emerald-400">
                <MapPinIcon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-gray-900 dark:text-white">
                  Bản đồ chỉ đường
                </h3>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{contact.address}</p>
              </div>
            </div>
            <a
              href={contact.map}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-amber-200 bg-white px-4 py-2 text-xs font-semibold text-amber-700 transition-colors hover:border-amber-300 hover:bg-amber-50 dark:border-amber-800/60 dark:bg-gray-900 dark:text-amber-300 dark:hover:border-amber-700 dark:hover:bg-gray-800"
            >
              Mở Google Maps
              <ExternalIcon className="h-3.5 w-3.5" />
            </a>
          </div>
          <div className="relative h-64 w-full sm:h-72">
            <iframe
              title="Bản đồ Trường Đại học Sư phạm – Đại học Đà Nẵng"
              src={`https://www.google.com/maps?q=${contact.coords}&z=17&hl=vi&output=embed`}
              className="h-full w-full border-0 transition-[filter] duration-300 dark:invert dark:hue-rotate-180 dark:brightness-[0.95] dark:contrast-[1.05]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>

        {/* Đường phân cách */}
        <div className="my-10 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent dark:via-gray-800" aria-hidden="true" />

        {/* Thanh cuối */}
        <div className="flex flex-col items-center justify-between gap-4 text-xs text-gray-500 dark:text-gray-500 md:flex-row">
          <div className="text-center md:text-left">
            <p>
              © {currentYear} {groupInfo.name} — Trường Đại học Sư phạm, Đại học Đà Nẵng.
              <span className="mx-1 hidden sm:inline">·</span>
              <span className="block sm:inline">Mọi quyền được bảo lưu.</span>
            </p>
            <p className="mt-1.5 text-[11px] leading-relaxed text-gray-400 dark:text-gray-600">
              <span aria-hidden="true">✨</span> Một sản phẩm của cựu đội viên{' '}
              <span className="font-semibold text-gray-500 dark:text-gray-400">K21 ẩn danh</span>{' '}
              — Nhân dịp kỷ niệm 25 năm thành lập Đội.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => navigator.clipboard.writeText(window.location.href)}
              className="inline-flex items-center gap-1.5 text-emerald-700 transition-colors hover:text-emerald-600 dark:text-emerald-400 dark:hover:text-emerald-300"
              aria-label="Sao chép liên kết trang"
            >
              <CopyIcon className="h-3.5 w-3.5" />
              Sao chép liên kết
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 text-emerald-700 transition-colors hover:text-emerald-600 dark:text-emerald-400 dark:hover:text-emerald-300"
              aria-label="In trang"
            >
              <PrintIcon className="h-3.5 w-3.5" />
              In trang
            </button>
            <a
              href="https://github.com/nguyendazero/doicongtacxahoi"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-gray-900 transition-colors hover:text-gray-600 dark:text-white dark:hover:text-gray-300"
              aria-label="Mã nguồn trên GitHub"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

interface ContactRowProps {
  icon: ReactNode;
  label: string;
  value: string;
}

function ContactRow({ icon, label, value }: ContactRowProps) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-900/25 dark:text-emerald-400">
        {icon}
      </span>
      <span>
        <span className="block text-[11px] font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
          {label}
        </span>
        <span className="mt-0.5 block text-gray-700 dark:text-gray-300">{value}</span>
      </span>
    </li>
  );
}

/* ---------- Icons ---------- */

function CalendarIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 3v4m8-4v4M4 9h16M5 21h14a1 1 0 001-1V6a1 1 0 00-1-1H5a1 1 0 00-1 1v14a1 1 0 001 1z" />
    </svg>
  );
}

function ClockIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
    </svg>
  );
}

function MapPinIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s7-5.1 7-11a7 7 0 10-14 0c0 5.9 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  );
}

function MapIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 4L3 6.5v13L9 17l6 2.5 6-2.5v-13L15 6.5 9 4z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 4v13m6-10.5v13" />
    </svg>
  );
}

function MailIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.5 6.5l8.5 6 8.5-6" />
    </svg>
  );
}

function FacebookIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M24 12.073C24 5.446 18.627 0 12 0S0 5.446 0 12.073c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function TikTokIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  );
}

function ExternalIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M14 5h5v5M19 5l-7 7M18 13v5a1 1 0 01-1 1H6a1 1 0 01-1-1V7a1 1 0 011-1h5" />
    </svg>
  );
}

function CopyIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path strokeLinecap="round" d="M15 5.5A1.5 1.5 0 0013.5 4h-8A1.5 1.5 0 004 5.5v8A1.5 1.5 0 005.5 15" />
    </svg>
  );
}

function PrintIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 9V4h10v5M7 17H5a2 2 0 01-2-2v-4a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2h-2m-10 0v4h10v-4H7z" />
    </svg>
  );
}

function GitHubIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}
