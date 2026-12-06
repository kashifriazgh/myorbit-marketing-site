
import type { ReactNode } from "react";
import { CONTACT_HREF, DEMO_URL } from "@/lib/constants";
import {
  ArrowLeft,
  ArrowUpRight,
  Wallet,
  ShieldCheck,
  PiggyBank,
  HandCoins,
  Sparkles,
  CheckCircle2,
  Orbit,
  type LucideIcon,
} from "lucide-react";

/**
 * Isolates English words, brand names, numbers and currency
 * inside RTL Urdu sentences.
 */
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
      className={`inline-block font-sans tracking-normal ${className}`.trim()}
    >
      {children}
    </bdi>
  );
}

interface MoneyTypeItem {
  title: string;
  english: string;
  amount: string;
  share: string;
  icon: LucideIcon;
  badgeBg: string;
  dotColor: string;
  barWidth: string;
}

const MONEY_TYPES: MoneyTypeItem[] = [
  {
    title: "قابلِ خرچ",
    english: "Spendable",
    amount: "43,776",
    share: "44.1%",
    icon: Wallet,
    badgeBg: "bg-emerald-500",
    dotColor: "bg-emerald-500",
    barWidth: "w-[44.1%]",
  },
  {
    title: "مختص رقم",
    english: "Reserve",
    amount: "25,000",
    share: "25.2%",
    icon: ShieldCheck,
    badgeBg: "bg-amber-500",
    dotColor: "bg-amber-500",
    barWidth: "w-[25.2%]",
  },
  {
    title: "بچت",
    english: "Savings",
    amount: "20,000",
    share: "20.1%",
    icon: PiggyBank,
    badgeBg: "bg-blue-500",
    dotColor: "bg-blue-500",
    barWidth: "w-[20.1%]",
  },
  {
    title: "امانت",
    english: "Amanat",
    amount: "10,500",
    share: "10.6%",
    icon: HandCoins,
    badgeBg: "bg-violet-500",
    dotColor: "bg-violet-500",
    barWidth: "w-[10.6%]",
  },
];

const FINANCIAL_POINTS = [
  "کتنے پیسے آپ کے اپنے ہیں",
  "کتنے پیسے آپ خرچ کر سکتے ہیں",
  "کتنے پیسے کسی خاص مقصد کے لیے رکھے ہیں",
  "کتنے پیسے کسی کی امانت ہیں",
];

const TRUST_NOTES: string[] = [
  "بغیر اشتہارات کے",
  "موبائل پر انسٹال کریں",
  "تیز اور آسان",
];

function Highlight({
  children,
  color,
}: {
  children: ReactNode;
  color: string;
}) {
  return (
    <span
      className={`mx-0.5 inline-block rounded-lg px-2 py-0.5 font-semibold ${color}`}
    >
      {children}
    </span>
  );
}

function DashboardPreview() {
  return (
    <div dir="rtl" className="relative mx-auto w-full max-w-[470px]">
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="absolute -inset-5 rounded-[40px] bg-emerald-200/50 blur-3xl dark:bg-emerald-500/15"
      />

      {/* Preview card */}
      <div className="relative rounded-3xl border border-gray-200/80 bg-white/95 p-4 shadow-[0_20px_70px_-25px_rgba(15,80,55,0.22)] backdrop-blur sm:p-5 dark:border-slate-800 dark:bg-slate-900/95 dark:shadow-[0_24px_70px_-25px_rgba(0,0,0,0.65)]">

        {/* Spendable hero card */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-700 via-emerald-800 to-emerald-950 p-5 text-white shadow-lg shadow-emerald-950/15">
          <div
            aria-hidden="true"
            className="absolute -left-8 -top-12 h-36 w-36 rounded-full border border-white/10"
          />
          <div
            aria-hidden="true"
            className="absolute -left-2 -top-5 h-24 w-24 rounded-full border border-white/10"
          />

          <div className="relative">
            <div className="flex items-center justify-between gap-2 text-emerald-100">
              <div className="flex items-center gap-2">
                <Wallet size={16} />
                <span className="text-sm leading-relaxed">
                  آپ کی قابلِ خرچ رقم
                </span>
              </div>

              <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-50">
                <Bdi className="tabular-nums">44.1%</Bdi>
              </span>
            </div>

            <div className="mt-3 text-right text-3xl font-extrabold sm:text-4xl">
              <Bdi className="tabular-nums">Rs. 43,776</Bdi>
            </div>

            <div className="mt-3 flex items-center gap-2 text-xs leading-relaxed text-emerald-100/95">
              <CheckCircle2 size={15} className="shrink-0 text-emerald-300" />
              <span>وہ رقم جو آپ فی الحال خرچ کر سکتے ہیں</span>
            </div>
          </div>
        </div>

        {/* Total balance */}
        <div className="mt-5 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs leading-relaxed text-gray-500 dark:text-slate-400">
              تمام <Bdi className="font-semibold">Wallets</Bdi> میں کل رقم
            </p>
            <p className="mt-1 text-lg font-bold text-gray-900 dark:text-slate-50">
              <Bdi className="tabular-nums">Rs. 99,276</Bdi>
            </p>
          </div>

          <span className="rounded-full border border-gray-200/80 bg-gray-50 px-3 py-2 text-xs font-medium leading-[1.8] text-gray-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
            مکمل حساب دیکھیں
          </span>
        </div>

        {/* Money breakdown bar */}
        <div
          dir="ltr"
          aria-hidden="true"
          className="mt-4 flex h-2.5 overflow-hidden rounded-full bg-gray-100 dark:bg-slate-800"
        >
          {MONEY_TYPES.map((item) => (
            <div
              key={item.english}
              className={`${item.barWidth} ${item.dotColor}`}
            />
          ))}
        </div>

        {/* Money types grid */}
        <div className="mt-5 grid grid-cols-2 gap-3">
          {MONEY_TYPES.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.english}
                className="rounded-2xl border border-gray-100 bg-gray-50/80 p-3 transition hover:border-emerald-200 hover:bg-white dark:border-slate-800 dark:bg-slate-800/60 dark:hover:border-emerald-500/30 dark:hover:bg-slate-800"
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${item.badgeBg} text-white shadow-sm`}
                  >
                    <Icon size={16} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="whitespace-normal py-1 text-xs font-bold leading-[2.2] text-gray-800 sm:text-sm dark:text-slate-100">
                      {item.title}
                    </p>
                    <p className="text-[11px] leading-relaxed text-gray-400 dark:text-slate-400">
                      <Bdi>{item.english}</Bdi>
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex items-baseline justify-between gap-2">
                  <p className="text-base font-bold text-gray-900 dark:text-slate-50">
                    <Bdi className="tabular-nums">Rs. {item.amount}</Bdi>
                  </p>
                  <span className="text-[11px] font-medium text-gray-400 dark:text-slate-400">
                    <Bdi className="tabular-nums">{item.share}</Bdi>
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom insight note */}
        <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-emerald-200/60 bg-emerald-50/90 p-3 dark:border-emerald-500/20 dark:bg-emerald-500/10">
          <Sparkles
            size={17}
            className="mt-1 shrink-0 text-emerald-700 dark:text-emerald-300"
          />
          <p className="text-xs leading-[1.9] text-emerald-950 dark:text-emerald-100">
            اب جانیں کہ آپ کے پاس کتنے پیسے ہیں، کتنے خرچ کر سکتے ہیں اور
            کتنے محفوظ ہیں۔
          </p>
        </div>
      </div>
    </div>
  );
}

export default function DailyProductivityDashboard() {
  return (
    <section
      id="preview"
      dir="rtl"
      lang="ur"
      className="font-urdu relative isolate overflow-hidden bg-[#F8FBF9] px-4 py-14 sm:px-6 sm:py-20 lg:py-24 dark:bg-[#040d1a]"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 -z-10 h-96 w-96 rounded-full bg-emerald-200/40 blur-3xl dark:bg-emerald-500/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-32 -z-10 h-80 w-80 rounded-full bg-teal-200/30 blur-3xl dark:bg-cyan-500/10"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">

        {/* Text content */}
        <div className="flex flex-col items-start text-right">

          {/* Brand pill */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/90 px-3.5 py-2 text-xs font-semibold text-emerald-800 shadow-xs dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200">
            <Orbit size={15} className="shrink-0" />
            <Bdi className="font-bold">MyOrbit</Bdi>
            <span className="text-emerald-300 dark:text-emerald-600">|</span>
            <span>آپ کے پیسوں کا مکمل حساب</span>
          </div>

          {/* Main heading */}
          <h1 className="max-w-2xl text-3xl font-extrabold leading-[1.7] text-gray-950 sm:text-5xl sm:leading-[1.65] lg:text-[52px] dark:text-slate-50">
            پیسوں کا حساب،
            <span className="mt-1 block text-emerald-700 dark:text-emerald-400">
              اب بالکل آسان!
            </span>
          </h1>

          {/* Subtitle */}
          <div className="mx-auto mt-5 inline-flex items-center rounded-xl border border-emerald-200/80 bg-emerald-50 px-5 py-3 shadow-sm dark:border-emerald-500/20 dark:bg-emerald-500/10">
            <p className="text-base font-semibold leading-[2] text-emerald-900 sm:text-lg dark:text-emerald-200">
              اپنے پیسوں کو بہتر{" "}
              <Bdi className="font-bold text-emerald-700 dark:text-emerald-300">
                Manage
              </Bdi>{" "}
              کریں
            </p>
          </div>

          {/* Primary description */}
          <p className="mt-6 max-w-xl text-base leading-[2.1] text-gray-700 sm:text-lg dark:text-slate-300">
            آپ کے تمام{" "}
            <Highlight color="bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
              <Bdi>Wallets</Bdi>
            </Highlight>
            ،
            <Highlight color="bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
              آمدنی
            </Highlight>
            ،
            <Highlight color="bg-orange-50 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300">
              اخراجات
            </Highlight>
            ،
            <Highlight color="bg-purple-50 text-purple-700 dark:bg-purple-500/15 dark:text-purple-300">
              بچت
            </Highlight>
            اور
            <Highlight color="bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">
              ادھار
            </Highlight>
            کا مکمل حساب — ایک ہی جگہ۔
          </p>

          {/* Financial clarity checklist */}
          <div className="mt-5 w-full max-w-xl">
            <p className="mb-6 mt-6 text-sm font-bold text-gray-700 dark:text-slate-300">
              اپنے پیسوں کی مکمل صورتحال ایک نظر میں:
            </p>

            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {FINANCIAL_POINTS.map((point, index) => (
                <li
                  key={index}
                  className="flex items-center gap-2.5 rounded-xl border border-gray-200/70 bg-white/75 px-3 py-2.5 text-sm leading-[1.9] text-gray-700 shadow-xs transition hover:border-emerald-200 hover:bg-emerald-50/50 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:border-emerald-500/30 dark:hover:bg-emerald-500/5"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                    <CheckCircle2 size={15} />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA buttons */}
          <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-emerald-700 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-700/20 transition hover:-translate-y-0.5 hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
            >
              <Bdi className="font-bold">See Live Demo</Bdi>
              <ArrowUpRight size={18} />
            </a>

            <a
              href={CONTACT_HREF}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-3.5 text-sm font-semibold text-gray-700 transition hover:border-emerald-300 hover:text-emerald-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-emerald-500/50 dark:hover:text-emerald-300"
            >
              <span>رابطہ کریں</span>
              <ArrowLeft size={17} />
            </a>
          </div>

          {/* Trust notes */}
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs leading-relaxed text-gray-500 dark:text-slate-400">
            {TRUST_NOTES.map((note) => (
              <span key={note} className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="text-emerald-600 dark:text-emerald-400"
                >
                  ✓
                </span>
                <span>{note}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Dashboard illustration area — intentionally framed as a mockup */}
        <div className="relative w-full rounded-[2rem] border-2 border-dashed border-emerald-300/70 bg-emerald-50/50 p-3 sm:p-5 dark:border-emerald-500/30 dark:bg-emerald-500/[0.04]">
          <div className="mb-4 flex items-center justify-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/90 px-4 py-2 text-sm font-bold text-emerald-800 shadow-sm dark:border-emerald-500/30 dark:bg-slate-900 dark:text-emerald-200">
              <Sparkles size={15} className="shrink-0" />
              <span>App کا ایک خاکہ</span>
            </div>
          </div>

          <DashboardPreview />
        </div>
      </div>
    </section>
  );
}
