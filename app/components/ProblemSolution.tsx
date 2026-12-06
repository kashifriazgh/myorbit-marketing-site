"use client";

import type { ReactNode } from "react";

import {
  Wallet,
  WalletCards,
  ShieldCheck,
  ClipboardList,
  PiggyBank,
  HandCoins,
  CalendarClock,
  Users,
  MapPinOff,
  EyeOff,
  CircleAlert,
  Sparkles,
  ArrowDown,
  type LucideIcon,
} from "lucide-react";

/* Isolate English text and numbers inside Urdu content */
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

/* ---------- Data ---------- */

interface ProblemItem {
  icon: LucideIcon;
  text: ReactNode;
}

const problems: ProblemItem[] = [
  {
    icon: Wallet,
    text: "تنخواہ آئی، مگر مہینہ ختم ہونے سے پہلے ہی ختم ہو گئی، اور کچھ ضروری کام رہ گئے۔",
  },
  {
    icon: MapPinOff,
    text: "یاد ہی نہیں کہ پیسے کہاں کہاں پڑے ہیں: بینک، موبائل اکاؤنٹ، گھر والوں یا دوستوں کے پاس۔",
  },
  {
    icon: ShieldCheck,
    text: "کسی کی امانت بھی اپنے پیسوں میں مل کر خرچ ہو گئی۔",
  },
  {
    icon: PiggyBank,
    text: "بچت اور روزمرہ خرچ کے پیسے گڈمڈ ہو گئے، اور بچت آہستہ آہستہ ختم ہو گئی۔",
  },
  {
    icon: HandCoins,
    text: "قرض لیا یا دیا، مگر رقم اور واپسی کی تاریخ یاد نہیں رہی۔",
  },
  {
    icon: CalendarClock,
    text: "آنے والے ضروری اخراجات کا اندازہ نہیں تھا، اور بجٹ بگڑ گیا۔",
  },
  {
    icon: EyeOff,
    text: "روزانہ کے چھوٹے اخراجات لکھنا بھول گئے، اور پتا ہی نہیں چلا کہ پیسے کہاں گئے۔",
  },
];

const walletChips = [
  "Cash",
  "Bank Account",
  "Easypaisa / JazzCash",
  "Insurance / Investment",
  "گھر والوں کے پاس",
  "دوست کے پاس",
  "کسی کو دیا ہوا قرض",
];

const envelopeChips = [
  "گھر کا خرچ",
  "بچوں کی فیس",
  "بجلی گیس بل",
  "Grocery",
  "شادی کی بچت",
];

const amountTypes = [
  {
    name: "Reserve",
    desc: "کسی خاص آنے والے خرچ کے لیے رکھی گئی رقم",
    style:
      "bg-blue-100 text-blue-800 dark:bg-blue-500/15 dark:text-blue-300",
  },
  {
    name: "Saving",
    desc: "طویل مدتی بچت یا کسی مقصد / ہدف کے لیے",
    style:
      "bg-violet-100 text-violet-800 dark:bg-violet-500/15 dark:text-violet-300",
  },
  {
    name: "Amanat",
    desc: "کسی اور کی رقم جو آپ کے پاس رکھی ہے",
    style:
      "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300",
  },
  {
    name: "Spendable",
    desc: "وہ رقم جو آپ آزادی سے خرچ کر سکتے ہیں",
    style:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300",
  },
];

/* ---------- Small pieces ---------- */

function Chip({ children }: { children: ReactNode }) {
  return (
    <span
      dir="auto"
      className="rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-300"
    >
      {children}
    </span>
  );
}

function SolutionCard({
  number,
  icon: Icon,
  title,
  label,
  description,
  children,
}: {
  number: number;
  icon: LucideIcon;
  title: string;
  label: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <article className="flex flex-col rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm dark:border-emerald-500/20 dark:bg-slate-900 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-600 font-sans text-base font-extrabold text-white">
          {number}
        </span>

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
          <Icon size={23} strokeWidth={1.8} />
        </div>

        <Bdi className="rounded-xl bg-emerald-600 px-4 py-1.5 text-base font-extrabold text-white shadow-sm dark:bg-emerald-500 dark:text-slate-950">
          {label}
        </Bdi>
      </div>

      <h3 className="mb-2 text-lg font-bold leading-[1.9] text-gray-900 dark:text-white">
        {title}
      </h3>

      <p className="mb-4 text-[15px] leading-[2.1] text-gray-600 dark:text-slate-300">
        {description}
      </p>

      <div className="mt-auto">{children}</div>
    </article>
  );
}

/* ---------- Section ---------- */

export default function ProblemSolutionSection() {
  return (
    <section
      id="why-myorbit"
      dir="rtl"
      lang="ur"
      className="font-urdu overflow-hidden bg-gray-50 py-14 dark:bg-slate-950 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* INTRO */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-2 text-sm font-bold text-emerald-800 shadow-sm dark:border-emerald-500/30 dark:bg-slate-900 dark:text-emerald-300">
            <Sparkles size={17} />

            <span>
              <Bdi>MyOrbit</Bdi> کا مقصد
            </span>
          </div>

          <h2 className="mb-4 text-3xl font-extrabold leading-[1.8] text-gray-900 dark:text-white sm:text-4xl">
            ہم نے یہ <Bdi>Application</Bdi> کیوں بنائی؟
          </h2>

          <p className="text-base leading-[2.2] text-gray-600 dark:text-slate-300 sm:text-lg">
            ہر <Bdi>App</Bdi> کسی مسئلے کو حل کرنے کے لیے بنتی ہے۔{" "}
            <Bdi>MyOrbit</Bdi> روزمرہ زندگی کے ان مالی مسائل کے لیے
            بنایا گیا ہے جن کا سامنا ہم میں سے بہت سے لوگ کرتے ہیں۔
          </p>
        </div>

        {/* PROBLEMS LIST */}
        <div className="mx-auto max-w-4xl rounded-3xl border border-rose-200 bg-white p-5 shadow-sm dark:border-rose-500/20 dark:bg-slate-900 sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400">
              <CircleAlert size={23} strokeWidth={1.8} />
            </div>

            <div>
              <h2 className="text-xl font-extrabold leading-[1.8] text-gray-900 dark:text-white sm:text-2xl">
                روزمرہ زندگی کے عام مالی مسائل
              </h2>
              <p className="text-sm leading-7 text-gray-500 dark:text-slate-400">
                کیا آپ کے ساتھ بھی ایسا ہوتا ہے؟
              </p>
            </div>
          </div>

          <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {problems.map((problem, index) => {
              const Icon = problem.icon;

              return (
                <li
                  key={index}
                  className="flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50 p-4 dark:border-slate-700 dark:bg-slate-800/50"
                >
                  <Icon
                    size={20}
                    strokeWidth={1.8}
                    className="mt-1.5 shrink-0 text-rose-600 dark:text-rose-400"
                  />
                  <span className="text-[15px] leading-[2] text-gray-700 dark:text-slate-200">
                    {problem.text}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* BRIDGE */}
        <div className="my-10 flex flex-col items-center text-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-600 text-white shadow-md">
            <ArrowDown size={22} />
          </div>

          <h2 className="mt-4 text-2xl font-extrabold leading-[1.8] text-gray-900 dark:text-white sm:text-3xl">
            ان سب کا حل: چار سادہ باتیں
          </h2>

          <p className="mt-1 max-w-xl text-sm leading-7 text-gray-500 dark:text-slate-400 sm:text-base">
            <Bdi>MyOrbit</Bdi> میں یہی چار باتیں آسان بنا دی گئی ہیں۔
          </p>
        </div>

        {/* SOLUTIONS */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* 1 — Wallets */}
          <SolutionCard
            number={1}
            icon={Wallet}
            label="Wallets"
            title="جانیں کہ آپ کے پیسے کہاں کہاں ہیں"
            description="جہاں بھی آپ کی رقم موجود ہے، اس کا الگ Wallet بنائیں، تاکہ ایک ہی جگہ سب نظر آئے۔"
          >
            <div className="flex flex-wrap gap-2">
              {walletChips.map((c) => (
                <Chip key={c}>{c}</Chip>
              ))}
            </div>
          </SolutionCard>

          {/* 2 — Envelopes */}
          <SolutionCard
            number={2}
            icon={WalletCards}
            label="Envelopes"
            title="ہر رقم کا مقصد طے کریں"
            description="ہر Wallet کی رقم کو مختلف مقاصد میں بانٹ دیں، تاکہ پتا ہو کہ کون سے پیسے کس کام کے لیے ہیں۔"
          >
            <div className="flex flex-wrap gap-2">
              {envelopeChips.map((c) => (
                <Chip key={c}>{c}</Chip>
              ))}
            </div>
          </SolutionCard>

          {/* 3 — Amount Types */}
          <SolutionCard
            number={3}
            icon={ShieldCheck}
            label="Amount Types"
            title="ہر رقم کی قسم مقرر کریں"
            description="ہر رقم کو ایک قسم دیں، تاکہ فوراً معلوم ہو کہ اصل میں کتنے پیسے خرچ کیے جا سکتے ہیں۔"
          >
            <ul className="space-y-2">
              {amountTypes.map((t) => (
                <li key={t.name} className="flex items-center gap-3">
                  <Bdi
                    className={`w-24 shrink-0 rounded-lg px-2.5 py-1 text-center text-xs font-bold ${t.style}`}
                  >
                    {t.name}
                  </Bdi>
                  <span className="text-sm leading-[1.9] text-gray-600 dark:text-slate-300">
                    {t.desc}
                  </span>
                </li>
              ))}
            </ul>
          </SolutionCard>

          {/* 4 — Expense List */}
          <SolutionCard
            number={4}
            icon={ClipboardList}
            label="Expense List"
            title="اخراجات کی فہرست پہلے سے بنائیں"
            description="مہینے کے شروع میں ہی ضروری اخراجات کی فہرست بنا لیں۔ جو خرچ پہلے سے درج نہیں تھا، اسے روزانہ کی بنیاد پر لکھتے جائیں۔"
          >
            <div className="flex flex-wrap gap-2">
              <Chip>پہلے سے فہرست</Chip>
              <Chip>روزانہ اندراج</Chip>
              <Chip>آنے والے اخراجات</Chip>
            </div>
          </SolutionCard>
        </div>

        {/* CLOSING */}
        <div className="mt-14 text-center">
          <h2 className="text-2xl font-extrabold leading-[1.9] text-gray-900 dark:text-white sm:text-3xl">
            یہ تھا <Bdi>MyOrbit</Bdi> کا بنیادی مقصد!
          </h2>

          <p className="mx-auto mt-2 max-w-xl text-base leading-[2.1] text-gray-600 dark:text-slate-300">
            اب آئیے ایک ایک سہولت کو تفصیل سے دیکھتے ہیں۔
          </p>
        </div>
      </div>
    </section>
  );
}