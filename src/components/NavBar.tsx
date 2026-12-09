import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
  type RefObject,
} from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { groupInfo } from '../data/groupData';
import { khoaList } from '../data/cohortData';

type MenuKey = 'activities' | 'cohorts';

interface ActivityLink {
  id: string;
  label: string;
  description: string;
  icon: 'heart' | 'spark';
}

const activityLinks: ActivityLink[] = [
  {
    id: 'hoat-dong-tinh-nguyen',
    label: 'Tình nguyện',
    description: 'Mùa hè xanh, hành hương và những chuyến đi sẻ chia',
    icon: 'heart',
  },
  {
    id: 'hoat-dong-khac',
    label: 'Hoạt động khác',
    description: 'Kết nạp, chia tay, sinh hoạt đội và thiện nguyện',
    icon: 'spark',
  },
];

const sectionIds = [
  'gioi-thieu',
  'hoat-dong-tinh-nguyen',
  'hoat-dong-khac',
  'cac-khoa',
];

/** Header - Thanh điều hướng cố định với dropdown cho Hoạt động và Khóa */
export default function NavBar() {
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<MenuKey | null>(null);
  const [activeId, setActiveId] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  // Đếm ngược / a11y cho dropdown
  const activitiesTriggerRef = useRef<HTMLButtonElement>(null);
  const activitiesPanelRef = useRef<HTMLDivElement>(null);
  const cohortsTriggerRef = useRef<HTMLButtonElement>(null);
  const cohortsPanelRef = useRef<HTMLDivElement>(null);

  // Chủ đề sáng/tối (khởi tạo theo class đã set trong index.html)
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
      ? 'dark'
      : 'light'
  );

  const isHome = location.pathname === '/';
  const isBoard = location.pathname === '/ban-chu-nhiem';
  const isGallery = location.pathname === '/thu-vien-anh';

  const closeAll = useCallback(() => {
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileGroup(null);
  }, []);

  const goToSection = useCallback(
    (id: string) => {
      closeAll();
      if (isHome) {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.replaceState(null, '', `#${id}`);
      } else {
        navigate(`/#${id}`);
      }
    },
    [closeAll, isHome, navigate]
  );

  /** Chọn một khóa rồi cuộn tới bảng khóa */
  const goToKhoa = useCallback(
    (khoa: number) => {
      closeAll();
      navigate({ pathname: '/', search: `?khoa=${khoa}`, hash: '#cac-khoa' });
      if (isHome) {
        window.setTimeout(() => {
          document
            .getElementById('cac-khoa')
            ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      }
    },
    [closeAll, isHome, navigate]
  );

  /** Đưa focus vào mục đầu/cuối của một dropdown đang mở */
  const focusMenuItem = (panel: HTMLDivElement | null, position: 'first' | 'last' = 'first') => {
    const items = panel?.querySelectorAll<HTMLElement>('[data-menu-item]');
    if (!items?.length) return;
    items[position === 'first' ? 0 : items.length - 1]?.focus();
  };

  /** ArrowDown/ArrowUp trên nút trigger: mở dropdown và focus mục tương ứng */
  const handleTriggerKeyDown = (
    event: ReactKeyboardEvent<HTMLButtonElement>,
    menu: MenuKey,
    panelRef: RefObject<HTMLDivElement | null>
  ) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    setOpenMenu(menu);
    requestAnimationFrame(() =>
      focusMenuItem(panelRef.current, event.key === 'ArrowDown' ? 'first' : 'last')
    );
  };

  /** Điều hướng bằng phím trong dropdown; Escape đóng và trả focus về trigger */
  const handleMenuKeyDown = (
    event: ReactKeyboardEvent<HTMLDivElement>,
    triggerRef: RefObject<HTMLButtonElement | null>,
    panelRef: RefObject<HTMLDivElement | null>
  ) => {
    if (event.key === 'Escape') {
      event.stopPropagation();
      setOpenMenu(null);
      triggerRef.current?.focus();
      return;
    }

    const items = Array.from(
      panelRef.current?.querySelectorAll<HTMLElement>('[data-menu-item]') ?? []
    );
    if (!items.length) return;

    const currentIndex = items.indexOf(document.activeElement as HTMLElement);

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        items[(currentIndex + 1) % items.length]?.focus();
        break;
      case 'ArrowUp':
        event.preventDefault();
        items[Math.max(currentIndex - 1, 0)]?.focus();
        break;
      case 'Home':
        event.preventDefault();
        items[0]?.focus();
        break;
      case 'End':
        event.preventDefault();
        items[items.length - 1]?.focus();
        break;
      default:
        break;
    }
  };

  /** Bật/tắt giao diện sáng – tối và ghi nhớ lựa chọn */
  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.classList.toggle('dark', next === 'dark');
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* Trình duyệt chặn localStorage: chỉ áp dụng cho phiên hiện tại */
    }
  };

  // Khi người dùng chưa tự chọn, vẫn theo cài đặt hệ điều hành lúc đang mở trang
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (event: MediaQueryListEvent) => {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem('theme');
      } catch {
        /* bỏ qua */
      }
      if (saved) return;
      document.documentElement.classList.toggle('dark', event.matches);
      setTheme(event.matches ? 'dark' : 'light');
    };

    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  // Đóng toàn bộ menu khi chuyển trang
  useEffect(() => {
    closeAll();
  }, [location.pathname, location.hash, closeAll]);

  // Đóng dropdown / menu mobile bằng Escape
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Scroll spy: tô sáng mục đang xem
  useEffect(() => {
    if (!isHome) {
      setActiveId('');
      return;
    }

    const onScroll = () => {
      const line = 120;
      let current = '';
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= line) {
          current = id;
        }
      }
      setActiveId((previous) => (previous === current ? previous : current));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  const introActive = activeId === 'gioi-thieu';
  const activitiesActive = activeId.startsWith('hoat-dong');
  const cohortsActive = activeId === 'cac-khoa';
  const galleryActive = isGallery;

  const itemBase =
    'relative flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-colors';
  const itemIdle =
    'text-gray-700 hover:bg-amber-50 hover:text-amber-700 dark:text-gray-200 dark:hover:bg-gray-800 dark:hover:text-amber-300';
  const itemActive =
    'bg-amber-50 text-amber-700 dark:bg-amber-900/25 dark:text-amber-300';

  return (
    <header id="top" className="fixed inset-x-0 top-0 z-40">
      <div className="border-b border-amber-100/80 bg-white/85 shadow-sm backdrop-blur-xl dark:border-gray-800/80 dark:bg-gray-950/85">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Thương hiệu */}
          <Link to="/" onClick={closeAll} className="group flex shrink-0 items-center gap-2.5">
            <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ring-2 ring-amber-100 shadow-md transition-transform duration-300 group-hover:scale-105 dark:ring-amber-900/50">
              <img
                src="/doicongtacxahoi/logodoi.jpg"
                alt="Logo Đội Công tác Xã hội"
                className="h-full w-full object-cover"
              />
            </span>
            <span className="hidden leading-tight sm:block">
              <span className="block text-sm font-bold text-gray-900 dark:text-white">
                {groupInfo.name}
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                {groupInfo.anniversaryYear} năm kết nối
              </span>
            </span>
          </Link>

          {/* Menu desktop */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Điều hướng chính">
            <button
              type="button"
              onClick={() => goToSection('gioi-thieu')}
              className={`${itemBase} ${introActive ? itemActive : itemIdle}`}
            >
              Giới thiệu
              {introActive && <ActiveBar />}
            </button>

            {/* Dropdown: Hoạt động */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu('activities')}
              onMouseLeave={() => setOpenMenu((menu) => (menu === 'activities' ? null : menu))}
              onFocus={() => setOpenMenu('activities')}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                  setOpenMenu((menu) => (menu === 'activities' ? null : menu));
                }
              }}
              onKeyDown={(event) =>
                handleMenuKeyDown(event, activitiesTriggerRef, activitiesPanelRef)
              }
            >
              <button
                ref={activitiesTriggerRef}
                type="button"
                aria-haspopup="true"
                aria-expanded={openMenu === 'activities'}
                onKeyDown={(event) =>
                  handleTriggerKeyDown(event, 'activities', activitiesPanelRef)
                }
                onClick={() =>
                  setOpenMenu((menu) => (menu === 'activities' ? null : 'activities'))
                }
                className={`${itemBase} ${activitiesActive ? itemActive : itemIdle}`}
              >
                Hoạt động
                <ChevronIcon
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    openMenu === 'activities' ? 'rotate-180' : ''
                  }`}
                />
                {activitiesActive && <ActiveBar />}
              </button>

              <div
                ref={activitiesPanelRef}
                role="menu"
                aria-label="Hoạt động"
                className={`absolute left-1/2 top-full w-[320px] -translate-x-1/2 origin-top pt-3 transition-[opacity,transform] duration-200 ${
                  openMenu === 'activities'
                    ? 'pointer-events-auto visible scale-100 opacity-100'
                    : 'pointer-events-none invisible scale-95 opacity-0'
                }`}
              >
                <div className="relative rounded-2xl border border-amber-100 bg-white p-2 shadow-2xl shadow-amber-900/15 dark:border-gray-800 dark:bg-gray-900">
                  <span
                    className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-l border-t border-amber-100 bg-white dark:border-gray-800 dark:bg-gray-900"
                    aria-hidden="true"
                  />
                  {activityLinks.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      role="menuitem"
                      data-menu-item
                      onClick={() => goToSection(item.id)}
                      className="flex w-full items-start gap-3 rounded-xl p-3 text-left transition-colors hover:bg-amber-50 focus:bg-amber-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 dark:hover:bg-gray-800 dark:focus:bg-gray-800"
                    >
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-amber-100 to-emerald-100 text-amber-600 dark:from-amber-900/40 dark:to-emerald-900/40 dark:text-amber-400">
                        {item.icon === 'heart' ? (
                          <HeartIcon className="h-5 w-5" />
                        ) : (
                          <SparkIcon className="h-5 w-5" />
                        )}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-gray-900 dark:text-white">
                          {item.label}
                        </span>
                        <span className="mt-0.5 block text-xs leading-snug text-gray-500 dark:text-gray-400">
                          {item.description}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Dropdown: Khóa */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu('cohorts')}
              onMouseLeave={() => setOpenMenu((menu) => (menu === 'cohorts' ? null : menu))}
              onFocus={() => setOpenMenu('cohorts')}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                  setOpenMenu((menu) => (menu === 'cohorts' ? null : menu));
                }
              }}
              onKeyDown={(event) =>
                handleMenuKeyDown(event, cohortsTriggerRef, cohortsPanelRef)
              }
            >
              <button
                ref={cohortsTriggerRef}
                type="button"
                aria-haspopup="true"
                aria-expanded={openMenu === 'cohorts'}
                onKeyDown={(event) => handleTriggerKeyDown(event, 'cohorts', cohortsPanelRef)}
                onClick={() => setOpenMenu((menu) => (menu === 'cohorts' ? null : 'cohorts'))}
                className={`${itemBase} ${cohortsActive ? itemActive : itemIdle}`}
              >
                Khóa
                <ChevronIcon
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    openMenu === 'cohorts' ? 'rotate-180' : ''
                  }`}
                />
                {cohortsActive && <ActiveBar />}
              </button>

              <div
                ref={cohortsPanelRef}
                role="menu"
                aria-label="Khóa"
                className={`absolute left-1/2 top-full w-[340px] -translate-x-1/2 origin-top pt-3 transition-[opacity,transform] duration-200 ${
                  openMenu === 'cohorts'
                    ? 'pointer-events-auto visible scale-100 opacity-100'
                    : 'pointer-events-none invisible scale-95 opacity-0'
                }`}
              >
                <div className="relative rounded-2xl border border-amber-100 bg-white p-2 shadow-2xl shadow-amber-900/15 dark:border-gray-800 dark:bg-gray-900">
                  <span
                    className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-l border-t border-amber-100 bg-white dark:border-gray-800 dark:bg-gray-900"
                    aria-hidden="true"
                  />
                  <div className="grid max-h-80 grid-cols-2 gap-1 overflow-y-auto p-1">
                    {khoaList.map((cohort, index) => (
                      <button
                        key={cohort.id}
                        type="button"
                        role="menuitem"
                        data-menu-item
                        onClick={() => goToKhoa(index + 1)}
                        className="flex items-center gap-2 rounded-lg px-2 py-2 text-left transition-colors hover:bg-amber-50 focus:bg-amber-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 dark:hover:bg-gray-800 dark:focus:bg-gray-800"
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-amber-400 to-emerald-500 text-[11px] font-bold text-white shadow-sm">
                          {index + 1}
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-xs font-semibold text-gray-900 dark:text-white">
                            {cohort.name}
                          </span>
                          <span className="block truncate text-[10px] text-gray-500 dark:text-gray-400">
                            {cohort.period}
                          </span>
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <Link
              to="/ban-chu-nhiem"
              onClick={closeAll}
              className={`${itemBase} ${isBoard ? itemActive : itemIdle}`}
            >
              Ban chủ nhiệm
              {isBoard && <ActiveBar />}
            </Link>

            <Link
              to="/thu-vien-anh"
              onClick={closeAll}
              className={`${itemBase} ${galleryActive ? itemActive : itemIdle}`}
            >
              Thư viện ảnh
              {galleryActive && <ActiveBar />}
            </Link>
          </nav>

          {/* Đổi giao diện sáng/tối + nút menu mobile */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-pressed={theme === 'dark'}
              aria-label={theme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
              title={theme === 'dark' ? 'Giao diện sáng' : 'Giao diện tối'}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 text-gray-700 transition-colors hover:border-amber-300 hover:text-amber-700 dark:border-gray-700 dark:text-gray-200 dark:hover:border-amber-700 dark:hover:text-amber-300"
            >
              {theme === 'dark' ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 text-gray-700 transition-colors hover:border-amber-300 hover:text-amber-700 dark:border-gray-700 dark:text-gray-200 dark:hover:border-amber-700 dark:hover:text-amber-300 lg:hidden"
          >
              {mobileOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Menu mobile */}
      <div
        id="mobile-nav"
        className={`overflow-hidden border-b border-amber-100/80 bg-white shadow-xl backdrop-blur-xl transition-[max-height,opacity] duration-300 dark:border-gray-800/80 dark:bg-gray-950 lg:hidden ${
          mobileOpen ? 'max-h-[calc(100vh-4rem)] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="mx-auto max-w-7xl space-y-1 overflow-y-auto px-4 py-4" aria-label="Điều hướng mobile">
          <button
            type="button"
            onClick={() => goToSection('gioi-thieu')}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold text-gray-800 transition-colors hover:bg-amber-50 dark:text-gray-100 dark:hover:bg-gray-800"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-400">
              <InfoIcon className="h-4 w-4" />
            </span>
            Giới thiệu
          </button>

          <MobileGroup
            label="Hoạt động"
            icon={<SparkIcon className="h-4 w-4" />}
            open={mobileGroup === 'activities'}
            onToggle={() =>
              setMobileGroup((group) => (group === 'activities' ? null : 'activities'))
            }
          >
            {activityLinks.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => goToSection(item.id)}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm text-gray-600 transition-colors hover:bg-amber-50 hover:text-amber-700 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-amber-300"
              >
                {item.label}
                <ArrowIcon className="h-4 w-4 opacity-50" />
              </button>
            ))}
          </MobileGroup>

          <MobileGroup
            label="Khóa"
            icon={<LayersIcon className="h-4 w-4" />}
            open={mobileGroup === 'cohorts'}
            onToggle={() => setMobileGroup((group) => (group === 'cohorts' ? null : 'cohorts'))}
          >
            <div className="grid grid-cols-2 gap-1">
              {khoaList.map((cohort, index) => (
                <button
                  key={cohort.id}
                  type="button"
                  onClick={() => goToKhoa(index + 1)}
                  className="flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-left text-sm text-gray-600 transition-colors hover:bg-amber-50 hover:text-amber-700 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-amber-300"
                >
                  <span>{cohort.name}</span>
                </button>
              ))}
            </div>
          </MobileGroup>

          <Link
            to="/ban-chu-nhiem"
            onClick={closeAll}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold text-gray-800 transition-colors hover:bg-amber-50 dark:text-gray-100 dark:hover:bg-gray-800"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400">
              <UsersIcon className="h-4 w-4" />
            </span>
            Ban chủ nhiệm
            <ArrowIcon className="ml-auto h-4 w-4 opacity-50" />
          </Link>

          <Link
            to="/thu-vien-anh"
            onClick={closeAll}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold text-gray-800 transition-colors hover:bg-amber-50 dark:text-gray-100 dark:hover:bg-gray-800"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-100 text-violet-600 dark:bg-violet-900/40 dark:text-violet-300">
              <PhotoIcon className="h-4 w-4" />
            </span>
            Thư viện ảnh
            <ArrowIcon className="ml-auto h-4 w-4 opacity-50" />
          </Link>
        </nav>
      </div>
    </header>
  );
}

interface MobileGroupProps {
  label: string;
  icon: ReactNode;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}

function MobileGroup({ label, icon, open, onToggle, children }: MobileGroupProps) {
  return (
    <div>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold text-gray-800 transition-colors hover:bg-amber-50 dark:text-gray-100 dark:hover:bg-gray-800"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-400">
          {icon}
        </span>
        {label}
        <ChevronIcon
          className={`ml-auto h-4 w-4 opacity-60 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      {open && <div className="ml-5 mb-1 space-y-0.5 border-l-2 border-amber-200 pl-3 dark:border-amber-800/60">{children}</div>}
    </div>
  );
}

function ActiveBar() {
  return (
    <span
      className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-amber-400 to-emerald-400"
      aria-hidden="true"
    />
  );
}

function HeartIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
    </svg>
  );
}

function SparkIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8z" />
    </svg>
  );
}

function ChevronIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
    </svg>
  );
}

function MenuIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function CloseIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

function InfoIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path strokeLinecap="round" d="M12 11v5M12 8h.01" />
    </svg>
  );
}

function LayersIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4l9 4.5-9 4.5L3 8.5 12 4z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.5l9 4.5 9-4.5" />
    </svg>
  );
}

function UsersIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M16 17v1a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-1" />
      <circle cx="9.5" cy="7" r="3.2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 3.5a3.2 3.2 0 0 1 0 6.2M21 17v1a4 4 0 0 1-3 3.87" />
    </svg>
  );
}

function PhotoIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <circle cx="8.5" cy="9.5" r="1.6" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 17l4.7-4.7a1.5 1.5 0 0 1 2.1 0L16 17.5M14.5 15l2.3-2.3a1.5 1.5 0 0 1 2.1 0L21 15" />
    </svg>
  );
}

function SunIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path strokeLinecap="round" d="M12 3v2m0 14v2M3 12h2m14 0h2M5.6 5.6l1.4 1.4m10 10l1.4 1.4m0-12.8l-1.4 1.4m-10 10l-1.4 1.4" />
    </svg>
  );
}

function MoonIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.3 14.6A8.5 8.5 0 019.4 3.7 8.5 8.5 0 1020.3 14.6z" />
    </svg>
  );
}

function ArrowIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  );
}
