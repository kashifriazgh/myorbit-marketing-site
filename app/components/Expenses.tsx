
"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import SectionCtaLinks from "./SectionCtaLinks";
import {
  CalendarDays,
  ReceiptText,
  CheckCircle2,
  Clock3,
  CalendarRange,
  Wallet,
  Sparkles,
  Plus,
} from "lucide-react";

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

/* ---------- Helpers ---------- */

const fmt = (n: number) =>
  Math.round(n).toLocaleString("en-PK");

const toDate = (s: string | Date) => {
  if (s instanceof Date) return s;

  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) {
    const [y, m, d] = s.split("-").map(Number);
    return new Date(y, m - 1, d);
  }

  return new Date(s);
};

const fmtDate = (s: string | Date) =>
  toDate(s).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });

type Payment = {
  amount: number;
  date: string;
};

type Expense = {
  id: number;
  title: string;
  amount: number;
  dueDate?: string;
  payments: Payment[];
};

/* ---------- Month Start Picker Helpers ---------- */

const ordinal = (n: number) => {
  const v = n % 100;

  if (v >= 11 && v <= 13) return `${n}th`;

  const suffix = ["th", "st", "nd", "rd"][n % 10] || "th";
  return `${n}${suffix}`;
};

const fmtMonthDate = (date: Date) =>
  date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });

function currentPeriod(startDay: number, now = new Date()) {
  const startMonth =
    now.getDate() < startDay
      ? now.getMonth() - 1
      : now.getMonth();

  const start = new Date(
    now.getFullYear(),
    startMonth,
    startDay
  );

  const end = new Date(
    start.getFullYear(),
    start.getMonth() + 1,
    startDay - 1
  );

  return { start, end };
}

const ChevronIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M6 9l6 6 6-6" />
  </svg>
);

/* ---------- Interactive Month Start Picker ---------- */

function MonthStartPicker({
  value,
  onChange,
}: {
  value: number;
  onChange: (day: number) => void;
}) {
  const [open, setOpen] = useState(false);
  const { start, end } = currentPeriod(value);

  return (
    <div className="rounded-xl border border-gray-200 bg-white px-3 py-2.5 shadow-sm dark:border-white/10 dark:bg-slate-900/60">

      {/* Header row */}
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs text-gray-500 dark:text-slate-400">
            Month starts on
          </p>

          <p className="text-sm font-medium text-gray-900 dark:text-slate-100">
            {value === 1
              ? "1st (calendar month)"
              : `${ordinal(value)} of every month`}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setOpen((previous) => !previous)}
          aria-expanded={open}
          className="flex flex-none items-center gap-1 rounded-full bg-teal-50 px-3 py-1 text-sm font-medium text-teal-700 transition hover:bg-teal-100 active:scale-95 dark:bg-teal-500/15 dark:text-teal-300 dark:hover:bg-teal-500/25"
        >
          {ordinal(value)}

          <span
            className={`transition-transform ${
              open ? "rotate-180" : ""
            }`}
          >
            <ChevronIcon />
          </span>
        </button>
      </div>

      {/* Current financial period */}
      <p className="mt-1 text-xs text-gray-500 dark:text-slate-400">
        This month: {fmtMonthDate(start)} – {fmtMonthDate(end)}
      </p>

      {/* Day selector */}
      {open && (
        <div className="mt-2.5 border-t border-gray-100 pt-2.5 dark:border-white/10">
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: 28 }, (_, i) => i + 1).map((day) => (
              <button
                key={day}
                type="button"
                onClick={() => {
                  onChange(day);
                  setOpen(false);
                }}
                aria-pressed={day === value}
                className={`h-8 rounded-lg text-sm transition active:scale-95 ${
                  day === value
                    ? "bg-teal-600 font-medium text-white dark:bg-teal-500 dark:text-slate-900"
                    : "text-gray-800 hover:bg-gray-100 dark:text-slate-200 dark:hover:bg-white/10"
                }`}
              >
                {day}
              </button>
            ))}
          </div>

          <p className="mt-2 text-xs text-gray-400 dark:text-slate-500">
            Days 29 to 31 are not offered because some months are shorter.
          </p>
        </div>
      )}
    </div>
  );
}

/* ---------- Month Start Picker Live Preview ---------- */

function MonthStartPickerPreview() {
  const [day, setDay] = useState(25);

  return (
    <div className="mt-3 w-full max-w-sm rounded-xl border border-teal-100 bg-teal-50/40 p-2.5 dark:border-teal-500/20 dark:bg-teal-500/[0.04]">
      <div className="mb-2 flex items-center gap-1.5">
        <CalendarRange
          size={13}
          className="text-teal-700 dark:text-teal-400"
        />
        <span className="text-[11px] font-semibold text-gray-600 dark:text-slate-300">
          Try changing the month start date
        </span>
      </div>

      <MonthStartPicker value={day} onChange={setDay} />
    </div>
  );
}

/* ---------- Compact expense row ---------- */

function ExpenseRow({
  expense,
}: {
  expense: Expense;
}) {
  const { title, amount: total, dueDate, payments = [] } = expense;

  const paid = payments.reduce((s, p) => s + p.amount, 0);
  const left = total - paid;
  const done = left <= 0;
  const partlyPaid = paid > 0 && !done;
  const pct = Math.min(100, Math.round((paid / total) * 100));

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const overdue =
    !done && dueDate && toDate(dueDate) < today;

  const status = done
    ? {
        label: "Paid",
        cls: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400",
        icon: <CheckCircle2 size={11} />,
      }
    : partlyPaid
      ? {
          label: "Partly paid",
          cls: "bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-400",
          icon: <CheckCircle2 size={11} />,
        }
      : {
          label: "Pending",
          cls: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400",
          icon: <Clock3 size={11} />,
        };

  return (
    <div
      className={`px-3 py-2.5 ${
        done
          ? "bg-emerald-50/60 dark:bg-emerald-500/[0.04]"
          : "bg-white dark:bg-slate-900"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <p className="py-0.5 text-sm font-semibold leading-[1.8] text-gray-900 dark:text-slate-100">
            {title}
          </p>
        </div>

        <span
          className={`mt-0.5 flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-[10px] font-semibold ${status.cls}`}
        >
          {status.icon}
          {status.label}
        </span>
      </div>

      <div className="mt-1 flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
        <p className="text-[11px] leading-relaxed text-gray-500 dark:text-slate-400">
          {done
            ? `${fmt(total)} PKR paid in full`
            : `${fmt(left)} left of ${fmt(total)} PKR`}

          {dueDate && !done && (
            <span className={overdue ? "text-red-600 dark:text-red-400" : ""}>
              {" "}· Due {fmtDate(dueDate)}
            </span>
          )}
        </p>

        <span className="text-[11px] font-bold tabular-nums text-gray-700 dark:text-slate-300">
          <Bdi>Rs. {fmt(total)}</Bdi>
        </span>
      </div>

      <div
        dir="ltr"
        className="mt-2 h-1 overflow-hidden rounded-full bg-gray-100 dark:bg-slate-800"
      >
        <div
          className="h-full rounded-full bg-emerald-500 transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

/* ---------- Expense list demo ---------- */

function ExpenseListPreview() {
  const expenses: Expense[] = [
    {
      id: 1,
      title: "گھر کا کرایہ",
      amount: 6800,
      dueDate: "2026-11-25",
      payments: [{ amount: 1700, date: "2026-12-01" }],
    },
    {
      id: 2,
      title: "بجلی کا بل",
      amount: 4200,
      dueDate: "2026-12-10",
      payments: [],
    },
    {
      id: 3,
      title: "انٹرنیٹ بل",
      amount: 2500,
      dueDate: "2026-12-05",
      payments: [{ amount: 2500, date: "2026-12-01" }],
    },
  ];

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 shadow-sm dark:border-slate-700">
      <div className="flex items-center justify-between gap-2 border-b border-gray-100 bg-gray-50/80 px-3 py-2.5 dark:border-slate-800 dark:bg-slate-800/60">
        <p className="text-xs font-bold text-gray-800 dark:text-slate-100">
          ادائیگیوں کی تفصیل
        </p>
        <span className="text-[10px] text-gray-500 dark:text-slate-400">
          دسمبر 2026
        </span>
      </div>

      <div className="divide-y divide-gray-100 dark:divide-slate-800">
        {expenses.map((expense) => (
          <ExpenseRow key={expense.id} expense={expense} />
        ))}
      </div>
    </div>
  );
}

/* ---------- Interactive partial payment demo ---------- */

function PartialPaymentPreview() {
  const [expense, setExpense] = useState<Expense>({
    id: 1,
    title: "گھر کا کرایہ",
    amount: 6800,
    dueDate: "2026-12-10",
    payments: [{ amount: 1700, date: "2026-12-01" }],
  });

  const [paying, setPaying] = useState(false);
  const [amount, setAmount] = useState("1700");
  const [error, setError] = useState("");

  const paid = expense.payments.reduce((s, p) => s + p.amount, 0);
  const left = expense.amount - paid;
  const done = left <= 0;
  const pct = Math.min(100, Math.round((paid / expense.amount) * 100));

  const openPay = () => {
    setAmount(String(Math.min(left, 1700)));
    setError("");
    setPaying(true);
  };

  const save = () => {
    const a = Math.round(Number(amount));

    if (!a || a <= 0) {
      setError("Enter a valid amount");
      return;
    }

    if (a > left) {
      setError(`Only ${fmt(left)} left`);
      return;
    }

    setExpense((current) => ({
      ...current,
      payments: [
        ...current.payments,
        { amount: a, date: new Date().toISOString() },
      ],
    }));

    setPaying(false);
    setError("");
  };

  return (
    <div className="mt-3 rounded-xl border border-gray-200 bg-white p-3 shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="py-0.5 text-xs font-bold leading-[1.8] text-gray-900 dark:text-white">
            {expense.title}
          </p>
          <p className="mt-0.5 text-[10px] text-gray-500 dark:text-slate-400">
            <Bdi>
              {fmt(left)} left of {fmt(expense.amount)} PKR
            </Bdi>
          </p>
        </div>

        <span
          className={`shrink-0 rounded-full px-2 py-1 text-[10px] font-semibold ${
            done
              ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"
              : paid > 0
                ? "bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-400"
                : "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400"
          }`}
        >
          {done ? "Paid" : paid > 0 ? "Partly paid" : "Pending"}
        </span>
      </div>

      <div
        dir="ltr"
        className="mt-2 h-1 overflow-hidden rounded-full bg-gray-100 dark:bg-slate-800"
      >
        <div
          className="h-full rounded-full bg-emerald-500 transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>

      {!done && !paying && (
        <button
          type="button"
          onClick={openPay}
          className="mt-2.5 inline-flex items-center gap-1 rounded-lg border border-gray-200 bg-gray-50 px-2.5 py-1.5 text-xs font-semibold text-gray-700 transition hover:bg-gray-100 active:scale-95 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          <Plus size={13} />
          Add payment
        </button>
      )}

      {paying && (
        <div className="mt-2.5">
          <div className="flex items-center gap-1.5">
            <input
              autoFocus
              type="number"
              inputMode="numeric"
              min="1"
              max={left}
              value={amount}
              placeholder="Amount"
              onChange={(e) => {
                setAmount(e.target.value);
                setError("");
              }}
              onKeyDown={(e) => e.key === "Enter" && save()}
              className="h-8 min-w-0 flex-1 rounded-lg border border-gray-300 bg-white px-2 text-xs text-gray-900 outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />

            <button
              type="button"
              onClick={() => setAmount(String(left))}
              className="h-8 shrink-0 whitespace-nowrap rounded-lg border border-gray-200 px-2 text-[10px] font-semibold text-gray-700 hover:bg-gray-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Full
            </button>

            <button
              type="button"
              onClick={save}
              aria-label="Save payment"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 active:scale-95"
            >
              <CheckCircle2 size={15} />
            </button>

            <button
              type="button"
              onClick={() => {
                setPaying(false);
                setError("");
              }}
              aria-label="Cancel payment"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              ×
            </button>
          </div>

          {error && (
            <p className="mt-1 text-[10px] text-red-600">{error}</p>
          )}
        </div>
      )}
    </div>
  );
}

/* ---------- Dashboard preview ---------- */

function ExpenseDashboardPreview() {
  return (
    <div
      dir="rtl"
      className="relative mx-auto w-full max-w-[470px]"
    >
      <div className="absolute -inset-5 rounded-[40px] bg-emerald-100/60 blur-3xl dark:bg-emerald-500/10" />

      <div className="relative rounded-3xl border border-gray-200 bg-white p-4 shadow-[0_20px_65px_-25px_rgba(15,80,55,0.22)] sm:p-5 dark:border-slate-800 dark:bg-slate-900">

        {/* Header */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
              <CalendarDays size={20} />
            </div>

            <div>
              <h3 className="text-sm font-bold leading-[1.8] text-gray-900 dark:text-white">
                اس مہینے کے اخراجات
              </h3>
              <p className="mt-0.5 text-xs text-gray-500 dark:text-slate-400">
                اپنی ادائیگیوں کا مکمل حساب
              </p>
            </div>
          </div>

          <span className="shrink-0 rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-600 dark:bg-slate-800 dark:text-slate-300">
            دسمبر 2026
          </span>
        </div>

        {/* Total expense summary */}
        <div className="mt-5 rounded-2xl border border-gray-100 bg-gray-50/80 p-4 dark:border-slate-800 dark:bg-slate-800/50">
          <p className="text-xs text-gray-500 dark:text-slate-400">
            کل طے شدہ اخراجات
          </p>

          <p className="mt-1 text-2xl font-extrabold text-gray-950 dark:text-white">
            <Bdi>Rs. 42,500</Bdi>
          </p>

          {/* Paid */}
          <div className="mt-5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={15} className="text-emerald-600" />
              <span className="text-xs text-gray-600 dark:text-slate-300">
                اب تک ادا شدہ
              </span>
            </div>

            <span className="text-sm font-bold text-emerald-700 dark:text-emerald-400">
              <Bdi>Rs. 25,000</Bdi>
            </span>
          </div>

          {/* Progress */}
          <div
            dir="ltr"
            className="mt-2 h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-slate-700"
          >
            <div className="h-full w-[58.82%] rounded-full bg-emerald-500" />
          </div>

          {/* Pending */}
          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock3 size={15} className="text-amber-600" />
              <span className="text-xs text-gray-600 dark:text-slate-300">
                ابھی ادا ہونا باقی
              </span>
            </div>

            <span className="text-sm font-bold text-amber-700 dark:text-amber-400">
              <Bdi>Rs. 17,500</Bdi>
            </span>
          </div>
        </div>

        {/* Expense list demo */}
        <div className="mt-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h4 className="text-sm font-bold leading-[1.8] text-gray-900 dark:text-white">
              آنے والے اخراجات
            </h4>

            <span className="text-xs text-gray-500 dark:text-slate-400">
              ادائیگیوں کی تفصیل
            </span>
          </div>

          <ExpenseListPreview />
        </div>

        {/* Expense types */}
        <div className="mt-4 grid grid-cols-2 gap-2 border-t border-gray-100 pt-4 dark:border-slate-800 sm:grid-cols-2">
          {[
            {
              label: "Monthly Expenses",
              description: "ماہانہ اخراجات",
              color: "emerald",
            },
            {
              label: "One-time Expenses",
              description: "ایک بار کے اخراجات",
              color: "blue",
            },
            {
              label: "Partial Payments",
              description: "جزوی ادائیگی",
              color: "amber",
            },
            {
              label: "Next Month Planning",
              description: "اگلے مہینے کی منصوبہ بندی",
              color: "purple",
            },
          ].map((item) => {
            const styles: Record<string, string> = {
              emerald:
                "border-emerald-100 bg-emerald-50/80 text-emerald-800 dark:border-emerald-500/20 dark:bg-emerald-500/[0.07] dark:text-emerald-300",
              blue:
                "border-blue-100 bg-blue-50/80 text-blue-800 dark:border-blue-500/20 dark:bg-blue-500/[0.07] dark:text-blue-300",
              amber:
                "border-amber-100 bg-amber-50/80 text-amber-800 dark:border-amber-500/20 dark:bg-amber-500/[0.07] dark:text-amber-300",
              purple:
                "border-purple-100 bg-purple-50/80 text-purple-800 dark:border-purple-500/20 dark:bg-purple-500/[0.07] dark:text-purple-300",
            };

            return (
              <div
                key={item.label}
                className={`rounded-xl border px-3 py-2.5 ${styles[item.color]}`}
              >
                <p className="text-[11px] font-bold leading-relaxed">
                  <Bdi>{item.label}</Bdi>
                </p>
                <p className="mt-0.5 text-[10px] leading-relaxed opacity-75">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ---------- Main section ---------- */

export default function ExpensePlannerSection() {
  const expenseExamples = [
    "ماہانہ بل",
    "گھر کا راشن",
    "بجلی کا بل",
    "فیس",
    "ایک بار کا خرچ",
  ];

  return (
    <section
      dir="rtl"
      lang="ur"
      className="font-urdu relative isolate overflow-hidden bg-[#F8FBF9] px-4 py-16 sm:px-6 sm:py-20 lg:py-24 dark:bg-[#040d1a]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/4 -z-10 h-80 w-80 rounded-full bg-emerald-100/50 blur-3xl dark:bg-emerald-500/10"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">

        {/* Text */}
        <div className="flex flex-col items-start text-right">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
            <ReceiptText size={15} />
            اخراجات کا مکمل حساب
          </div>

          <h2 className="max-w-xl text-3xl font-extrabold leading-[1.8] text-gray-950 sm:text-4xl lg:text-[42px] dark:text-white">
            خرچ آنے سے پہلے ہی اس کا حساب رکھیں!
          </h2>

          {/* Intro with highlighted expense examples */}
          <div className="mt-5 max-w-xl text-base leading-[2.1] text-gray-600 sm:text-lg dark:text-slate-300">
            <p>
              اپنے اخراجات کی فہرست بنائیں، مثلاً:
            </p>

            <div className="my-3 flex flex-wrap items-center gap-2">
              {expenseExamples.map((example, index) => (
                <span
                  key={example}
                  className={`rounded-lg border px-3 py-1.5 text-sm font-semibold leading-relaxed ${
                    index % 2 === 0
                      ? "border-emerald-100 bg-emerald-50 text-emerald-800 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300"
                      : "border-gray-200 bg-white text-gray-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  }`}
                >
                  {example}
                </span>
              ))}
            </div>

            <p>
              یا کوئی دوسرا خرچ — ان کی ادائیگی کی تاریخ مقرر کریں اور تمام اخراجات کا حساب ایک جگہ رکھیں۔
            </p>
          </div>

          {/* Key benefits */}
          <div className="mt-7 w-full space-y-5">

            {/* Benefit 1 */}
            <div className="flex items-start gap-3">
              <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                <CalendarRange size={19} />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="py-0.5 text-sm font-bold leading-[1.8] text-gray-900 dark:text-white">
                  آنے والے اخراجات پہلے سے طے کریں
                </h3>
                <p className="mt-1 text-sm leading-7 text-gray-500 dark:text-slate-400">
                  موجودہ اور اگلے مہینے کے اخراجات اور ان کی مقررہ تاریخیں دیکھیں۔
                </p>
              </div>
            </div>

            {/* Benefit 2 + Partial payment demo */}
            <div className="flex items-start gap-3">
              <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                <CheckCircle2 size={19} />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="py-0.5 text-sm font-bold leading-[1.8] text-gray-900 dark:text-white">
                  مکمل یا جزوی ادائیگی درج کریں
                </h3>
                <p className="mt-1 text-sm leading-7 text-gray-500 dark:text-slate-400">
                  معلوم کریں کہ کتنی رقم ادا ہو چکی ہے اور کتنی ابھی باقی ہے۔
                </p>

                <PartialPaymentPreview />
              </div>
            </div>

            {/* Benefit 3 + Month start picker */}
            <div className="flex items-start gap-3">
              <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                <Wallet size={19} />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="py-0.5 text-sm font-bold leading-[1.8] text-gray-900 dark:text-white">
                  مہینے کے آغاز کی تاریخ خود مقرر کریں
                </h3>
                <p className="mt-1 text-sm leading-7 text-gray-500 dark:text-slate-400">
                  اپنی تنخواہ یا آمدن کے مطابق اپنا مالی مہینہ شروع کرنے کی تاریخ منتخب کریں۔
                </p>

                <MonthStartPickerPreview />
              </div>
            </div>
          </div>

          {/* Closing message */}
          <div className="mt-7 w-full rounded-xl border border-emerald-100 bg-emerald-50/80 px-4 py-3 dark:border-emerald-500/20 dark:bg-emerald-500/10">
            <p className="text-sm font-semibold leading-7 text-emerald-900 dark:text-emerald-200">
              پہلے ضروری اخراجات کا حساب، پھر باقی رقم سے اپنی مرضی کے فیصلے کریں۔
            </p>
          </div>

          <SectionCtaLinks />
        </div>

        {/* Dashboard preview */}
        <div className="w-full">
          <div className="mx-auto max-w-[520px] rounded-[2rem] border-2 border-dashed border-emerald-200/80 p-3 pt-5 sm:p-5 sm:pt-6 dark:border-emerald-500/20">
            <div className="mb-4 flex items-center justify-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/90 px-4 py-2 text-sm font-bold text-emerald-800 shadow-sm dark:border-emerald-500/30 dark:bg-slate-900 dark:text-emerald-200">
                <Sparkles size={15} className="shrink-0" />
                <span>App کا ایک خاکہ</span>
              </div>
            </div>

            <ExpenseDashboardPreview />
          </div>
        </div>
      </div>
    </section>
  );
}
