
import type { ReactNode } from "react";
import {
  Wallet,
  ShieldCheck,
  PiggyBank,
  HandCoins,
  ArrowLeftRight,
  CircleCheck,
  Sparkles,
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

const moneyTypes = [
  {
    name: "Spendable",
    title: "قابلِ خرچ رقم",
    amount: "18,500",
    description: "آپ کے اپنے پیسے جو آپ جب چاہیں خرچ کر سکتے ہیں۔",
    example: "روزمرہ کے اخراجات",
    icon: Wallet,
    color: "text-emerald-700 dark:text-emerald-400",
    iconBg: "bg-emerald-100 dark:bg-emerald-500/15",
    cardBg: "bg-emerald-50/70 dark:bg-emerald-500/[0.06]",
    border: "border-emerald-200 dark:border-emerald-500/20",
    dot: "bg-emerald-500",
    amountColor: "text-emerald-800 dark:text-emerald-300",
  },
  {
    name: "Reserve",
    title: "مختص رقم",
    amount: "30,000",
    description: "آپ کے اپنے پیسے جو کسی خاص ضرورت یا آنے والے خرچ کے لیے رکھے گئے ہیں۔",
    example: "بجلی کا بل",
    icon: ShieldCheck,
    color: "text-amber-700 dark:text-amber-400",
    iconBg: "bg-amber-100 dark:bg-amber-500/15",
    cardBg: "bg-amber-50/70 dark:bg-amber-500/[0.06]",
    border: "border-amber-200 dark:border-amber-500/20",
    dot: "bg-amber-500",
    amountColor: "text-amber-800 dark:text-amber-300",
  },
  {
    name: "Savings",
    title: "بچت",
    amount: "50,000",
    description: "مستقبل کے منصوبوں اور طویل مدتی مقاصد کے لیے محفوظ رقم۔",
    example: "شادی کے لیے بچت",
    icon: PiggyBank,
    color: "text-blue-700 dark:text-blue-400",
    iconBg: "bg-blue-100 dark:bg-blue-500/15",
    cardBg: "bg-blue-50/70 dark:bg-blue-500/[0.06]",
    border: "border-blue-200 dark:border-blue-500/20",
    dot: "bg-blue-500",
    amountColor: "text-blue-800 dark:text-blue-300",
  },
  {
    name: "Amanat",
    title: "امانت",
    amount: "20,000",
    description: "وہ رقم جو آپ کے پاس موجود ہے، لیکن کسی دوسرے شخص کی ملکیت ہے۔",
    example: "بھائی کی رقم",
    icon: HandCoins,
    color: "text-purple-700 dark:text-purple-400",
    iconBg: "bg-purple-100 dark:bg-purple-500/15",
    cardBg: "bg-purple-50/70 dark:bg-purple-500/[0.06]",
    border: "border-purple-200 dark:border-purple-500/20",
    dot: "bg-purple-500",
    amountColor: "text-purple-800 dark:text-purple-300",
  },
];

function MoneyTypeCard({
  item,
}: {
  item: (typeof moneyTypes)[number];
}) {
  const Icon = item.icon;

  return (
    <div
      className={`rounded-2xl border p-4 sm:p-5 ${item.border} ${item.cardBg}`}
    >
      {/* Type heading */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.iconBg} ${item.color}`}
          >
            <Icon size={21} />
          </div>

          <div>
            <h3 className="text-base font-bold text-gray-900 dark:text-white">
              {item.title}
            </h3>
            <p className={`text-xs font-semibold ${item.color}`}>
              <Bdi>{item.name}</Bdi>
            </p>
          </div>
        </div>

        <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${item.dot}`} />
      </div>

      {/* Amount preview */}
      <div className="mt-5">
        <p className={`text-xl font-extrabold tabular-nums ${item.amountColor}`}>
          <Bdi>Rs. {item.amount}</Bdi>
        </p>
      </div>

      {/* Description */}
      <p className="mt-3 min-h-[58px] text-sm leading-7 text-gray-600 dark:text-slate-300">
        {item.description}
      </p>

      {/* Example envelope */}
      <div className="mt-4 flex items-center gap-2 rounded-xl bg-white/80 px-3 py-2.5 dark:bg-slate-900/60">
        <div className={`h-2 w-2 shrink-0 rounded-full ${item.dot}`} />
        <span className="text-xs text-gray-600 dark:text-slate-300">
          مثال: <strong className="font-semibold text-gray-800 dark:text-slate-100">{item.example}</strong>
        </span>
      </div>
    </div>
  );
}

function WalletBreakdownPreview() {
  return (
    <div className="w-full">
      {/* Demo label */}
      <div className="mb-4 flex items-center justify-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/90 px-4 py-2 text-sm font-bold text-emerald-800 shadow-sm dark:border-emerald-500/30 dark:bg-slate-900 dark:text-emerald-200">
          <Sparkles size={15} className="shrink-0" />
          <span>App کا ایک خاکہ</span>
        </div>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-slate-900">
        {/* Wallet header */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-700 text-white">
              <Wallet size={20} />
            </div>

            <div>
              <p className="text-sm font-bold text-gray-900 dark:text-white">
                <Bdi>Bank Al Habib</Bdi>
              </p>
            </div>
          </div>

          <div className="text-left">
            <p className="text-lg font-extrabold text-gray-900 dark:text-white">
              <Bdi>Rs. 118,500</Bdi>
            </p>
            <p className="text-[11px] text-gray-500 dark:text-slate-400">
              کل رقم
            </p>
          </div>
        </div>

        {/* Distribution */}
        <div
          dir="ltr"
          className="mt-5 flex h-2.5 overflow-hidden rounded-full bg-gray-100 dark:bg-slate-800"
        >
          <div className="w-[15.61%] bg-emerald-500" />
          <div className="w-[25.32%] bg-amber-500" />
          <div className="w-[42.19%] bg-blue-500" />
          <div className="w-[16.88%] bg-purple-500" />
        </div>

        {/* Breakdown list */}
        <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-4">
          {moneyTypes.map((item) => (
            <div key={item.name} className="flex items-center gap-2">
              <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${item.dot}`} />
              <div className="min-w-0">
                <p className="text-xs text-gray-500 dark:text-slate-400">
                  <Bdi>{item.name}</Bdi>
                </p>
                <p className="mt-0.5 text-sm font-bold text-gray-900 dark:text-white">
                  <Bdi>Rs. {item.amount}</Bdi>
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Explanation */}
        <div className="mt-5 flex items-start gap-2 rounded-xl bg-gray-50 p-3 dark:bg-slate-800">
          <CircleCheck
            size={17}
            className="mt-1 shrink-0 text-emerald-600 dark:text-emerald-400"
          />
          <p className="text-xs leading-6 text-gray-600 dark:text-slate-300">
            ایک ہی Wallet میں آپ کی اپنی قابلِ خرچ رقم،
            مختص رقم، بچت اور کسی دوسرے کی امانت الگ الگ
            رکھی جا سکتی ہے۔
          </p>
        </div>
      </div>
    </div>
  );
}

export default function MoneyTypesSection() {
  return (
    <section
      dir="rtl"
      lang="ur"
      className="font-urdu relative isolate overflow-hidden bg-[#F8FBF9] px-4 py-16 sm:px-6 sm:py-20 lg:py-24 dark:bg-[#040d1a]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 -z-10 h-80 w-80 rounded-full bg-emerald-100/50 blur-3xl dark:bg-emerald-500/10"
      />

      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
            <ShieldCheck size={15} />
            پیسوں کی چار بنیادی اقسام
          </div>

          <h2 className="text-3xl font-extrabold leading-[1.7] text-gray-950 sm:text-4xl dark:text-white">
            ہر رقم ایک جیسی نہیں ہوتی!
          </h2>

          <p className="mt-4 text-sm leading-8 text-gray-600 sm:text-base dark:text-slate-400">
            اپنے ہر Wallet یا Envelope کو ایک مخصوص حیثیت دیں،
            تاکہ آپ آسانی سے سمجھ سکیں کہ کتنی رقم خرچ کر سکتے ہیں،
            کتنی محفوظ ہے اور کتنی کسی دوسرے کی ہے۔
          </p>
        </div>

        {/* Four types */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {moneyTypes.map((item) => (
            <MoneyTypeCard key={item.name} item={item} />
          ))}
        </div>

        {/* Practical example */}
        <div className="mt-10 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div>
            <h3 className="text-2xl font-extrabold leading-[1.8] text-gray-900 dark:text-white">
              ایک ہی Wallet میں مختلف اقسام کی رقم!
            </h3>

            <p className="mt-4 text-sm leading-8 text-gray-600 dark:text-slate-400">
              فرض کریں آپ کے Bank میں ایک لاکھ سے زیادہ روپے
              موجود ہیں۔ ان میں سے کچھ خرچ کے لیے ہیں، کچھ
              ضروری بلوں کے لیے، کچھ بچت ہیں اور کچھ کسی
              دوسرے شخص کی امانت ہیں۔
            </p>

            <p className="mt-4 text-sm font-semibold leading-8 text-emerald-800 dark:text-emerald-300">
              ہر Wallet اور Envelope پر اس کی حیثیت واضح رکھیں،
              تاکہ آپ کی مالی صورتحال ہمیشہ سمجھ میں رہے۔
            </p>
          </div>

          <WalletBreakdownPreview />
        </div>
      </div>
    </section>
  );
}
