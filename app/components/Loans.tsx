
import type { ReactNode } from "react";
import {
  HandCoins,
  ArrowDownLeft,
  ArrowUpRight,
  UserRound,
  Wallet,
  Clock3,
  CalendarDays,
  BellRing,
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

const loans = [
  {
    title: "ادھار لیا ہوا",
    subtitle: "آپ نے دوسروں کو واپس کرنے ہیں",
    total: "35,000",
    icon: ArrowDownLeft,
    color: "text-rose-700 dark:text-rose-400",
    bg: "bg-rose-50 dark:bg-rose-500/10",
    badge: "واپس کرنے ہیں",
    items: [
      { name: "Ali بھائی", amount: "20,000", date: "15 دسمبر" },
      { name: "دوست احمد", amount: "15,000", date: "20 دسمبر" },
    ],
  },
  {
    title: "ادھار دیا ہوا",
    subtitle: "آپ نے دوسروں سے واپس لینے ہیں",
    total: "12,000",
    icon: ArrowUpRight,
    color: "text-emerald-700 dark:text-emerald-400",
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
    badge: "واپس لینے ہیں",
    items: [
      { name: "بھائی شہباز", amount: "8,000", date: "10 دسمبر" },
      { name: "دوست بلال", amount: "4,000", date: "25 دسمبر" },
    ],
  },
];

function LoanPreview() {
  return (
    <div
      dir="rtl"
      className="relative mx-auto w-full max-w-[480px]"
    >
      <div className="absolute -inset-5 rounded-[40px] bg-indigo-200/40 blur-3xl dark:bg-indigo-500/10" />

      <div className="relative overflow-hidden rounded-3xl border border-gray-200 bg-white p-4 shadow-[0_20px_65px_-25px_rgba(40,50,100,0.2)] sm:p-5 dark:border-slate-800 dark:bg-slate-900">

        {/* Header */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400">
              <HandCoins size={22} />
            </div>

            <div className="min-w-0">
              <h3 className="py-0.5 text-base font-extrabold leading-[1.8] text-gray-900 dark:text-white">
                ادھار کا حساب
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-gray-500 dark:text-slate-400">
                آپ نے کتنا لیا اور کتنا دیا؟
              </p>
            </div>
          </div>

          <span className="shrink-0 rounded-full bg-gray-100 px-3 py-1.5 text-[11px] font-bold text-gray-600 dark:bg-slate-800 dark:text-slate-300">
            <Bdi>2 + 2</Bdi> ریکارڈ
          </span>
        </div>

        {/* Summary */}
        <div className="mt-5 grid grid-cols-2 gap-3">
          {loans.map((loan) => {
            const Icon = loan.icon;

            return (
              <div
                key={loan.title}
                className={`rounded-2xl border border-gray-100 p-3.5 dark:border-slate-700 ${loan.bg}`}
              >
                <div className="flex items-center gap-2">
                  <Icon size={17} className={loan.color} />
                  <span className={`text-xs font-bold leading-[1.8] ${loan.color}`}>
                    {loan.title}
                  </span>
                </div>

                <p className={`mt-3 text-xl font-extrabold tabular-nums ${loan.color}`}>
                  <Bdi>Rs. {loan.total}</Bdi>
                </p>

                <p className="mt-1 text-[11px] leading-relaxed text-gray-500 dark:text-slate-400">
                  {loan.badge}
                </p>
              </div>
            );
          })}
        </div>

        {/* Loan records */}
        <div className="mt-5 space-y-4">
          {loans.map((loan) => (
            <div key={loan.title}>
              <div className="mb-2 flex items-center justify-between gap-2">
                <p className="py-0.5 text-sm font-bold leading-[1.8] text-gray-900 dark:text-white">
                  {loan.title}
                </p>
                <p className={`shrink-0 text-xs font-bold ${loan.color}`}>
                  <Bdi>Rs. {loan.total}</Bdi>
                </p>
              </div>

              <div className="overflow-hidden rounded-xl border border-gray-100 dark:border-slate-800">
                {loan.items.map((item, index) => (
                  <div
                    key={item.name}
                    className={`flex items-center justify-between gap-3 p-3 ${
                      index !== 0
                        ? "border-t border-gray-100 dark:border-slate-800"
                        : ""
                    }`}
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-2.5">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-600 dark:bg-slate-800 dark:text-slate-300">
                        <UserRound size={17} />
                      </div>

                      <div className="min-w-0 flex-1">
                        {/* Name: allow wrapping and prevent Urdu clipping */}
                        <p className="py-0.5 text-xs font-bold leading-[1.9] text-gray-800 dark:text-slate-100">
                          {item.name}
                        </p>

                        <p className="mt-1 flex items-center gap-1 py-0.5 text-[10px] leading-[1.8] text-gray-400 dark:text-slate-500">
                          <Clock3 size={11} className="shrink-0" />
                          {item.date}
                        </p>
                      </div>
                    </div>

                    <p className="shrink-0 text-sm font-bold text-gray-900 dark:text-white">
                      <Bdi>Rs. {item.amount}</Bdi>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Loan reminder feature */}
        <div className="mt-5 rounded-2xl border border-indigo-100 bg-indigo-50/80 p-3.5 dark:border-indigo-500/20 dark:bg-indigo-500/[0.08]">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-indigo-700 shadow-sm dark:bg-indigo-500/15 dark:text-indigo-300">
              <BellRing size={18} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="py-0.5 text-xs font-bold leading-[1.9] text-indigo-950 dark:text-indigo-200">
                واپسی کی تاریخ اور یاد دہانی
              </p>

              <p className="mt-1 text-xs leading-[1.9] text-indigo-900/75 dark:text-indigo-200/75">
                ادھار دیتے یا لیتے وقت واپسی کی تاریخ مقرر کریں، تاکہ وقت آنے پر آپ کو یاد دہانی مل سکے۔
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-100 bg-white px-2.5 py-1.5 text-[10px] font-semibold text-indigo-700 dark:border-indigo-500/20 dark:bg-slate-900 dark:text-indigo-300">
                  <CalendarDays size={12} />
                  <Bdi>15 Dec</Bdi>
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-100 bg-white px-2.5 py-1.5 text-[10px] font-semibold text-indigo-700 dark:border-indigo-500/20 dark:bg-slate-900 dark:text-indigo-300">
                  <BellRing size={12} />
                  Reminder set
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-4 flex items-center gap-2 rounded-xl bg-indigo-50 p-3 text-indigo-900 dark:bg-indigo-500/10 dark:text-indigo-200">
          <Wallet size={17} className="shrink-0" />
          <p className="text-xs leading-[1.9]">
            ہر شخص کے ساتھ ادھار کا الگ ریکارڈ رکھیں۔
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoanSection() {
  return (
    <section
      dir="rtl"
      lang="ur"
      className="font-urdu relative isolate overflow-hidden bg-white px-4 py-16 sm:px-6 sm:py-20 lg:py-24 dark:bg-[#040d1a]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/4 -z-10 h-80 w-80 rounded-full bg-indigo-100/50 blur-3xl dark:bg-indigo-500/10"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">

        {/* Content */}
        <div className="flex flex-col items-start text-right">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-800 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
            <HandCoins size={16} />
            <Bdi>Loans</Bdi>
          </div>

          <h2 className="max-w-xl text-3xl font-extrabold leading-[1.8] text-gray-950 sm:text-4xl lg:text-[42px] dark:text-white">
            ادھار کا حساب بھی
            <span className="mt-1 block text-indigo-700 dark:text-indigo-400">
              اب آپ کی نظر میں!
            </span>
          </h2>

          <p className="mt-5 max-w-xl text-base leading-[2.1] text-gray-600 sm:text-lg dark:text-slate-300">
            کسی سے پیسے لیے ہوں یا کسی کو ادھار دیے ہوں،
            دونوں کا ریکارڈ MyOrbit میں رکھیں۔
          </p>

          <div className="mt-7 grid w-full max-w-xl grid-cols-2 gap-3">
            <div className="rounded-2xl border border-rose-100 bg-rose-50 p-4 dark:border-rose-500/20 dark:bg-rose-500/10">
              <ArrowDownLeft className="mb-3 text-rose-600 dark:text-rose-400" size={21} />
              <p className="py-0.5 text-sm font-bold leading-[1.8] text-gray-900 dark:text-white">
                ادھار لیا
              </p>
              <p className="mt-1 text-xs leading-[1.8] text-gray-500 dark:text-slate-400">
                کس کو واپس کرنے ہیں؟
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4 dark:border-emerald-500/20 dark:bg-emerald-500/10">
              <ArrowUpRight className="mb-3 text-emerald-600 dark:text-emerald-400" size={21} />
              <p className="py-0.5 text-sm font-bold leading-[1.8] text-gray-900 dark:text-white">
                ادھار دیا
              </p>
              <p className="mt-1 text-xs leading-[1.8] text-gray-500 dark:text-slate-400">
                کس سے واپس لینے ہیں؟
              </p>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400">
              <UserRound size={18} />
            </div>
            <p className="py-0.5 text-sm leading-[1.9] text-gray-600 dark:text-slate-300">
              ہر شخص کا نام اور رقم الگ ریکارڈ کریں۔
            </p>
          </div>

          {/* Reminder explanation */}
          <div className="mt-5 flex w-full max-w-xl items-start gap-3 rounded-xl border border-indigo-100 bg-indigo-50/70 p-3.5 dark:border-indigo-500/20 dark:bg-indigo-500/[0.07]">
            <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
              <CalendarDays size={18} />
            </div>

            <div>
              <p className="py-0.5 text-sm font-bold leading-[1.9] text-indigo-950 dark:text-indigo-200">
                واپسی کی تاریخ مقرر کریں
              </p>
              <p className="mt-1 text-xs leading-[1.9] text-indigo-900/75 dark:text-indigo-200/75">
                ادھار کی رقم واپس لینے یا ادا کرنے کی تاریخ طے کریں اور وقت آنے پر یاد دہانی حاصل کریں۔
              </p>
            </div>
          </div>
        </div>

        {/* App Preview */}
        <div className="w-full">
          <LoanPreview />
        </div>
      </div>
    </section>
  );
}
