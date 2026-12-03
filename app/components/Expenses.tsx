
import type { ReactNode } from "react";
import Link from "next/link";
import {
  CalendarDays,
  ReceiptText,
  CheckCircle2,
  Clock3,
  CalendarRange,
  Repeat,
  ArrowLeft,
  Wallet,
  Settings2,
} from "lucide-react";

function Bdi({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <bdi dir="ltr" className={`inline-block font-sans ${className}`}>
      {children}
    </bdi>
  );
}

const upcomingExpenses = [
  {
    name: "بجلی کا بل",
    date: "10 دسمبر",
    amount: "8,500",
    status: "جزوی ادائیگی",
    type: "Monthly",
    color: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    icon: ReceiptText,
  },
  {
    name: "گھر کا راشن",
    date: "12 دسمبر",
    amount: "6,000",
    status: "ادائیگی باقی",
    type: "Monthly",
    color: "text-red-600 dark:text-red-400",
    bg: "bg-red-50 dark:bg-red-500/10",
    icon: CalendarDays,
  },
  {
    name: "انٹرنیٹ بل",
    date: "15 دسمبر",
    amount: "3,000",
    status: "ادائیگی باقی",
    type: "Monthly",
    color: "text-red-600 dark:text-red-400",
    bg: "bg-red-50 dark:bg-red-500/10",
    icon: ReceiptText,
  },
];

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
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
              <CalendarDays size={20} />
            </div>

            <div>
              <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                اس مہینے کے اخراجات
              </h3>
              <p className="mt-0.5 text-xs text-gray-500 dark:text-slate-400">
                اپنی ادائیگیوں کا مکمل حساب
              </p>
            </div>
          </div>

          <span className="rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-600 dark:bg-slate-800 dark:text-slate-300">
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

        {/* Upcoming expenses */}
        <div className="mt-5">
          <div className="mb-3 flex items-center justify-between">
            <h4 className="text-sm font-bold text-gray-900 dark:text-white">
              آنے والے اخراجات
            </h4>

            <span className="text-xs text-gray-500 dark:text-slate-400">
              اگلی ادائیگیاں
            </span>
          </div>

          <div className="space-y-2.5">
            {upcomingExpenses.map((expense) => {
              const Icon = expense.icon;

              return (
                <div
                  key={expense.name}
                  className="flex items-center justify-between gap-3 rounded-xl border border-gray-100 p-3 dark:border-slate-800"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${expense.bg} ${expense.color}`}
                    >
                      <Icon size={17} />
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-gray-800 dark:text-slate-100 sm:text-sm">
                        {expense.name}
                      </p>

                      <div className="mt-1 flex flex-wrap items-center gap-1.5">
                        <span className="text-[10px] text-gray-500 dark:text-slate-400">
                          {expense.date}
                        </span>
                        <span className="text-gray-300 dark:text-slate-600">•</span>
                        <span className={`text-[10px] font-medium ${expense.color}`}>
                          {expense.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="shrink-0 text-left">
                    <p className="text-sm font-bold text-gray-900 dark:text-white">
                      <Bdi>Rs. {expense.amount}</Bdi>
                    </p>
                    <p className="mt-0.5 text-[10px] text-gray-400">
                      باقی رقم
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Expense types */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-gray-100 pt-4 dark:border-slate-800">
          <span className="rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
            <Bdi>Monthly</Bdi>
          </span>

          <span className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 dark:bg-blue-500/10 dark:text-blue-400">
            <Bdi>One-time</Bdi>
          </span>

          <span className="text-xs text-gray-500 dark:text-slate-400">
            تمام اخراجات ایک جگہ
          </span>
        </div>
      </div>
    </div>
  );
}

export default function ExpensePlannerSection() {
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

          <p className="mt-5 max-w-xl text-base leading-[2.1] text-gray-600 sm:text-lg dark:text-slate-300">
            ماہانہ بل، گھر کا راشن، بجلی کا بل، فیس یا کوئی
            ایک بار ہونے والا خرچ — اپنے تمام اخراجات کی
            فہرست بنائیں اور ان کی ادائیگی کی تاریخ مقرر کریں۔
          </p>

          {/* Key benefits */}
          <div className="mt-7 space-y-4">
            <div className="flex items-start gap-3">
              <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                <CalendarRange size={19} />
              </div>

              <div>
                <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                  آنے والے اخراجات پہلے سے طے کریں
                </h3>
                <p className="mt-1 text-sm leading-7 text-gray-500 dark:text-slate-400">
                  موجودہ اور اگلے مہینے کے اخراجات اور ان کی
                  مقررہ تاریخیں دیکھیں۔
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                <CheckCircle2 size={19} />
              </div>

              <div>
                <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                  مکمل یا جزوی ادائیگی درج کریں
                </h3>
                <p className="mt-1 text-sm leading-7 text-gray-500 dark:text-slate-400">
                  معلوم کریں کہ کتنی رقم ادا ہو چکی ہے اور
                  کتنی ابھی باقی ہے۔
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                <Wallet size={19} />
              </div>

              <div>
                <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                  مہینے کے آغاز کی تاریخ خود مقرر کریں
                </h3>
                <p className="mt-1 text-sm leading-7 text-gray-500 dark:text-slate-400">
                  اپنی تنخواہ یا آمدن کے مطابق اپنا مالی مہینہ
                  شروع کرنے کی تاریخ منتخب کریں۔
                </p>
              </div>
            </div>
          </div>

          {/* Additional features */}
          <div className="mt-7 flex flex-wrap gap-2">
            {[
              "Monthly Expenses",
              "One-time Expenses",
              "Partial Payments",
              "Next Month Planning",
            ].map((feature) => (
              <span
                key={feature}
                className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-medium text-gray-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              >
                <Bdi>{feature}</Bdi>
              </span>
            ))}
          </div>

          {/* Closing message */}
          <div className="mt-7 rounded-xl border border-emerald-100 bg-emerald-50/80 px-4 py-3 dark:border-emerald-500/20 dark:bg-emerald-500/10">
            <p className="text-sm font-semibold leading-7 text-emerald-900 dark:text-emerald-200">
              پہلے ضروری اخراجات کا حساب، پھر باقی رقم سے
              اپنی مرضی کے فیصلے کریں۔
            </p>
          </div>
        </div>

        {/* Dashboard preview */}
        <div className="w-full">
          <ExpenseDashboardPreview />
        </div>
      </div>
    </section>
  );
}
