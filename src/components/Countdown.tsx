import { useEffect, useState } from 'react';

interface CountdownProps {
  /** Ngày diễn ra lễ kỷ niệm (ISO 8601) */
  target: string;
  /** Nhãn ngày hiển thị, vd. "22-02-2027" */
  dateLabel: string;
}

const SECOND = 1000;
const DAY = 86_400_000;

/** Countdown - Đếm ngược tới ngày kỷ niệm, cập nhật mỗi giây */
export default function Countdown({ target, dateLabel }: CountdownProps) {
  const targetTime = new Date(target).getTime();
  const [remaining, setRemaining] = useState(() => targetTime - Date.now());

  useEffect(() => {
    if (!Number.isFinite(targetTime)) return;

    const update = () => setRemaining(targetTime - Date.now());
    update();
    const id = window.setInterval(update, SECOND);
    return () => window.clearInterval(id);
  }, [targetTime]);

  // Ngày không hợp lệ hoặc đã qua: không hiển thị gì
  if (!Number.isFinite(targetTime) || remaining <= 0) return null;

  const totalSeconds = Math.floor(remaining / SECOND);
  const days = Math.floor(remaining / DAY);
  const hours = Math.floor((totalSeconds % 86_400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const parts: { value: number; label: string }[] = [
    { value: days, label: 'ngày' },
    { value: hours, label: 'giờ' },
    { value: minutes, label: 'phút' },
    { value: seconds, label: 'giây' },
  ];

  return (
    <div
      className="mx-auto mb-10 flex w-fit max-w-full flex-wrap items-center justify-center gap-2 rounded-2xl border border-amber-200 bg-white/80 px-3 py-2.5 shadow-sm backdrop-blur-sm dark:border-amber-800/60 dark:bg-gray-900/70 sm:gap-3 sm:px-4"
      role="timer"
      aria-live="off"
      aria-label={`Còn ${days} ngày ${hours} giờ ${minutes} phút tới lễ kỷ niệm ${dateLabel}`}
    >
      <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-amber-700 dark:text-amber-300">
        <ClockIcon className="h-4 w-4" />
        Còn
      </span>

      {parts.map((part) => (
        <span key={part.label} className="flex items-baseline gap-1 tabular-nums">
          <span className="text-lg font-bold text-gray-900 dark:text-white sm:text-xl">
            {String(part.value).padStart(2, '0')}
          </span>
          <span className="text-[11px] font-medium text-gray-500 dark:text-gray-400">
            {part.label}
          </span>
        </span>
      ))}

      <span className="text-xs text-gray-500 dark:text-gray-400">
        tới lễ kỷ niệm <span className="font-semibold text-gray-700 dark:text-gray-200">{dateLabel}</span>
      </span>
    </div>
  );
}

function ClockIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
    </svg>
  );
}
