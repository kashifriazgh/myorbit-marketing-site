import type { ReactNode } from "react";
import SectionCtaLinks from "./SectionCtaLinks";
import {
  CheckCircle2,
  ListTodo,
  CalendarDays,
  AlertCircle,
  Plus,
  Bell,
  Zap,
  ClipboardList,
  ChevronLeft,
  ChevronDown,
  Check,
} from "lucide-react";

// Isolate English text and numbers inside Urdu content
function Bdi({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <bdi
      dir="ltr"
      className={`inline-block font-sans tracking-normal ${className}`}
    >
      {children}
    </bdi>
  );
}

/* ---------- Mock data (mirrors the real app UI) ---------- */

const days = [
  { num: 3, label: "Thu", badge: 0, selected: true },
  { num: 4, label: "Fri", badge: 2, selected: false },
  { num: 5, label: "Sat", badge: 0, selected: false },
  { num: 6, label: "Sun", badge: 0, selected: false },
  { num: 7, label: "Mon", badge: 4, selected: false },
];

const todayTasks = [
  { title: "بجلی کا بل جمع کروانا", done: true },
  { title: "گھر کا سامان خریدنا", done: false },
];

const overdueTasks = [
  { title: "موبائل پیکج ریچارج کرنا", overdueOn: "Oct 7" },
  { title: "بینک سے رقم نکلوانا", overdueOn: "Oct 15" },
];

/* ---------- App-style preview ---------- */

function TaskPreview() {
  const doneCount = todayTasks.filter((t) => t.done).length;
  const progress = Math.round((doneCount / todayTasks.length) * 100);

  return (
    <div dir="rtl" className="relative mx-auto w-full max-w-[500px]">
      <div className="absolute -inset-5 rounded-[40px] bg-violet-200/40 blur-3xl dark:bg-violet-500/10" />

      <div className="relative space-y-3 rounded-3xl border border-gray-200 bg-slate-50 p-2.5 shadow-[0_20px_65px_-25px_rgba(70,50,120,0.2)] sm:space-y-4 sm:p-4 dark:border-slate-800 dark:bg-slate-900">
        {/* ===== Card 1: On Going Plans ===== */}
        <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 dark:border-slate-700 dark:bg-slate-800/60">
          <h3 className="flex items-center gap-2 text-base font-extrabold leading-8 text-gray-900 dark:text-white">
            <span aria-hidden="true">🚀</span>
            جاری منصوبے
          </h3>

          {/* Quick / Detail tabs */}
          <div className="mt-3 grid grid-cols-2 gap-1 rounded-2xl bg-slate-100 p-1.5 dark:bg-slate-700/60">
            <span className="flex items-center justify-center gap-2 rounded-xl bg-white px-3 py-2.5 text-sm font-bold leading-6 text-gray-900 shadow-sm dark:bg-slate-900 dark:text-white">
              <Zap size={16} className="shrink-0 text-amber-500" />
              فوری
            </span>
            <span className="flex items-center justify-center gap-2 px-3 py-2.5 text-sm font-bold leading-6 text-gray-500 dark:text-slate-400">
              <ClipboardList size={16} className="shrink-0" />
              تفصیل
            </span>
          </div>

          {/* Day strip */}
          <div
            dir="ltr"
            className="mt-5 grid grid-cols-5 gap-2 px-1.5 pt-2 sm:gap-3"
          >
            {days.map((d) => (
              <div
                key={d.num}
                className={`relative flex aspect-[5/6] w-full flex-col items-center justify-center rounded-xl border text-center ${
                  d.selected
                    ? "border-sky-400 bg-sky-200 text-sky-950 dark:border-sky-400/60 dark:bg-sky-400/25 dark:text-sky-100"
                    : "border-sky-100 bg-sky-50 text-sky-900 dark:border-slate-600 dark:bg-slate-700/50 dark:text-slate-200"
                }`}
              >
                <span className="font-sans text-base font-extrabold leading-none sm:text-lg">
                  {d.num}
                </span>
                <span className="mt-1.5 font-sans text-[11px] font-medium leading-none sm:text-xs">
                  {d.label}
                </span>

                {d.badge > 0 && (
                  <span className="absolute -right-1.5 -top-2 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-blue-600 px-1 font-sans text-[10px] font-bold text-white">
                    {d.badge}
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Daily progress */}
          <div className="mt-5">
            <div className="mb-2 flex items-center justify-between gap-3">
              <p className="text-sm font-bold leading-6 text-gray-600 dark:text-slate-300">
                روزانہ پیش رفت
              </p>
              <Bdi className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                {progress}%
              </Bdi>
            </div>
            <div
              dir="ltr"
              className="h-2 overflow-hidden rounded-full bg-gray-100 dark:bg-slate-700"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-400 to-indigo-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Quick add */}
          <div className="mt-5 flex items-center gap-3 text-sm leading-7 text-gray-400 dark:text-slate-500">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-dashed border-gray-300 dark:border-slate-600">
              <Plus size={16} />
            </span>
            جلدی سے کام شامل کریں...
          </div>

          {/* Task rows */}
          <div className="mt-3 space-y-2.5">
            {todayTasks.map((task) => (
              <div
                key={task.title}
                className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white px-3.5 py-3 dark:border-slate-700 dark:bg-slate-800"
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                    task.done
                      ? "bg-indigo-500 text-white"
                      : "border-2 border-gray-300 dark:border-slate-500"
                  }`}
                >
                  {task.done && <Check size={14} strokeWidth={3} />}
                </span>

                <p
                  className={`min-w-0 flex-1 text-sm font-medium leading-7 ${
                    task.done
                      ? "text-gray-400 line-through dark:text-slate-500"
                      : "text-gray-800 dark:text-slate-100"
                  }`}
                >
                  {task.title}
                </p>

                <Bell size={16} className="shrink-0 text-gray-400" />
                <ChevronLeft
                  size={16}
                  className="hidden shrink-0 text-gray-300 sm:block"
                />
              </div>
            ))}
          </div>
        </div>

        {/* ===== Card 2: Overdue ===== */}
        <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 dark:border-slate-700 dark:bg-slate-800/60">
          <h3 className="flex items-start gap-2 text-base font-extrabold leading-8 text-red-700 dark:text-red-400">
            <span aria-hidden="true">⏰</span>
            <span>تاخیر والے کام – فوری کارروائی کریں!</span>
          </h3>

          <div className="mt-3 space-y-2.5">
            {overdueTasks.map((task) => (
              <div
                key={task.title}
                className="flex items-start gap-3 rounded-2xl border border-gray-200 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-800"
              >
                <span className="mt-0.5 h-6 w-6 shrink-0 rounded-full border-2 border-gray-300 dark:border-slate-500" />

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium leading-7 text-gray-800 dark:text-slate-100">
                    {task.title}
                  </p>

                  <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                    <span className="rounded-full bg-red-500 px-2.5 py-1 text-[11px] font-bold leading-none text-white">
                      <Bdi>Overdue: {task.overdueOn}</Bdi>
                    </span>
                    <span className="rounded-full bg-emerald-500 px-2.5 py-1 text-[11px] font-bold leading-none text-white">
                      <Bdi>ROUTINE</Bdi>
                    </span>
                    <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-bold leading-none text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">
                      <Bdi>Me</Bdi>
                    </span>
                  </div>
                </div>

                <div className="mt-1 flex shrink-0 items-center gap-2.5 text-gray-400">
                  <ChevronDown size={16} className="hidden sm:block" />
                  <CalendarDays size={17} className="hidden sm:block" />
                  <Bell size={17} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Section ---------- */

export default function TaskSection() {
  return (
    <section
      dir="rtl"
      lang="ur"
      className="font-urdu relative isolate overflow-hidden bg-white px-4 py-16 sm:px-6 sm:py-20 lg:py-24 dark:bg-[#040d1a]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/4 -z-10 h-80 w-80 rounded-full bg-violet-100/50 blur-3xl dark:bg-violet-500/10"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Section content */}
        <div className="flex flex-col items-start text-right">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3.5 py-2 text-xs font-semibold text-violet-800 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-300">
            <ListTodo size={16} />
            <Bdi>Tasks & To-Dos</Bdi>
          </div>

          <h2 className="max-w-xl text-3xl font-extrabold leading-[1.8] text-gray-950 sm:text-4xl lg:text-[42px] dark:text-white">
            روزمرہ کے کام یاد رکھیں،
            <span className="mt-1 block text-violet-700 dark:text-violet-400">
              کوئی کام ادھورا نہ چھوڑیں!
            </span>
          </h2>

          <p className="mt-5 max-w-xl text-base leading-[2.1] text-gray-600 sm:text-lg dark:text-slate-300">
            اپنے روزمرہ کے کام لکھیں، وقت مقرر کریں اور مکمل ہونے تک ان کا حساب رکھیں۔
          </p>

          <div className="mt-7 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-700 dark:bg-violet-500/10 dark:text-violet-400">
                <CalendarDays size={19} />
              </div>
              <p className="text-sm font-bold text-gray-900 dark:text-white">
                کاموں کے لیے تاریخ اور وقت مقرر کریں
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400">
                <AlertCircle size={19} />
              </div>
              <p className="text-sm font-bold text-gray-900 dark:text-white">
                Overdue کام الگ سے دیکھیں
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                <CheckCircle2 size={19} />
              </div>
              <p className="text-sm font-bold text-gray-900 dark:text-white">
                مکمل اور باقی کاموں پر نظر رکھیں
              </p>
            </div>
          </div>

          <SectionCtaLinks />
        </div>

        {/* App preview */}
        <div className="w-full">
          <TaskPreview />
        </div>
      </div>
    </section>
  );
}