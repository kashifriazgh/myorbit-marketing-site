
import type { ReactNode } from "react";
import {
  Wallet,
  WalletCards,
  ShoppingBasket,
  House,
  PiggyBank,
  HandCoins,
  Layers3,
  ShieldCheck,
  Target,
  Sparkles,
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

const envelopes = [
  {
    name: "روزمرہ کے اخراجات",
    amount: "25,000",
    type: "Spendable",
    note: "اپنے استعمال کے لیے",
    icon: ShoppingBasket,
    color: "text-emerald-700 dark:text-emerald-400",
    dot: "bg-emerald-500",
  },
  {
    name: "گھر کے بل اور ضروریات",
    amount: "45,000",
    type: "Reserve",
    note: "ضروری اخراجات کے لیے",
    icon: House,
    color: "text-amber-700 dark:text-amber-400",
    dot: "bg-amber-500",
  },
  {
    name: "شادی کے لیے بچت",
    amount: "50,000",
    type: "Savings",
    note: "مستقبل کے مقصد کے لیے",
    icon: PiggyBank,
    color: "text-blue-700 dark:text-blue-400",
    dot: "bg-blue-500",
  },
  {
    name: "بھائی کی امانت",
    amount: "30,000",
    type: "Amanat",
    note: "کسی دوسرے کی رقم",
    icon: HandCoins,
    color: "text-purple-700 dark:text-purple-400",
    dot: "bg-purple-500",
  },
];

const moneyTypes = [
  {
    name: "Spendable",
    amount: "25,000",
    description: "فوری خرچ کے لیے",
    color: "bg-emerald-500",
    light: "bg-emerald-50 dark:bg-emerald-500/10",
    text: "text-emerald-800 dark:text-emerald-300",
    width: "16.67%",
  },
  {
    name: "Reserve",
    amount: "45,000",
    description: "ضروری اخراجات",
    color: "bg-amber-500",
    light: "bg-amber-50 dark:bg-amber-500/10",
    text: "text-amber-800 dark:text-amber-300",
    width: "30%",
  },
  {
    name: "Savings",
    amount: "50,000",
    description: "مستقبل کی بچت",
    color: "bg-blue-500",
    light: "bg-blue-50 dark:bg-blue-500/10",
    text: "text-blue-800 dark:text-blue-300",
    width: "33.33%",
  },
  {
    name: "Amanat",
    amount: "30,000",
    description: "کسی دوسرے کی رقم",
    color: "bg-purple-500",
    light: "bg-purple-50 dark:bg-purple-500/10",
    text: "text-purple-800 dark:text-purple-300",
    width: "20%",
  },
];

function EnvelopePreview() {
  return (
    <div
      dir="rtl"
      className="relative mx-auto w-full max-w-[480px]"
    >
      <div className="absolute -inset-5 rounded-[40px] bg-emerald-200/40 blur-3xl dark:bg-emerald-500/10" />

      <div className="relative overflow-hidden rounded-3xl border border-gray-200 bg-white p-4 shadow-[0_20px_65px_-25px_rgba(15,80,55,0.22)] sm:p-5 dark:border-slate-800 dark:bg-slate-900">

        {/* Wallet header */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-700 text-white">
              <Wallet size={21} />
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-gray-900 dark:text-white">
                <Bdi>Bank Al Habib</Bdi>
              </p>
              <p className="mt-1 text-xs text-gray-500 dark:text-slate-400">
                <Bdi>4 Envelopes</Bdi>
              </p>
            </div>
          </div>

          <div className="shrink-0 text-left">
            <p className="text-lg font-extrabold text-gray-950 dark:text-white sm:text-xl">
              <Bdi>Rs. 150,000</Bdi>
            </p>
            <p className="text-xs text-gray-500 dark:text-slate-400">
              کل رقم
            </p>
          </div>
        </div>

        {/* Amount distribution */}
        <div className="mt-5">
          <div
            dir="ltr"
            className="flex h-2.5 overflow-hidden rounded-full bg-gray-100 dark:bg-slate-800"
          >
            {moneyTypes.map((item) => (
              <div
                key={item.name}
                className={item.color}
                style={{ width: item.width }}
              />
            ))}
          </div>

          {/* Money type cards */}
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            {moneyTypes.map((item) => (
              <div
                key={item.name}
                className={`rounded-2xl border border-gray-100 p-3 dark:border-slate-700 ${item.light}`}
              >
                <div className="flex items-center gap-1.5">
                  <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${item.color}`} />
                  <span className={`text-xs font-bold ${item.text}`}>
                    <Bdi>{item.name}</Bdi>
                  </span>
                </div>

                <p className={`mt-2 text-lg font-extrabold tabular-nums ${item.text}`}>
                  <Bdi>Rs. {item.amount}</Bdi>
                </p>

                <p className={`mt-1 text-[11px] leading-relaxed ${item.text} opacity-80`}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Envelope list */}
        <div className="mt-5 border-t border-gray-100 pt-4 dark:border-slate-800">
          <div className="mb-3 flex items-center justify-between gap-2">
            <p className="text-sm font-bold text-gray-900 dark:text-white">
              اس <Bdi>Wallet</Bdi> کے <Bdi>Envelopes</Bdi>
            </p>

            <span className="shrink-0 rounded-full bg-gray-100 px-2.5 py-1 text-[11px] font-semibold text-gray-600 dark:bg-slate-800 dark:text-slate-300">
              <Bdi>4 Envelopes</Bdi>
            </span>
          </div>

          <div className="space-y-2">
            {envelopes.map((item) => {
              const Icon = item.icon;
              const type = moneyTypes.find(
                (money) => money.name === item.type
              );

              return (
                <div
                  key={item.name}
                  className="flex items-center justify-between gap-3 rounded-xl border border-gray-100 bg-gray-50/80 p-3 dark:border-slate-800 dark:bg-slate-800/60"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-2.5">
                    <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${type?.light} ${type?.text}`}>
                      <Icon size={17} />
                    </div>

                    <div className="min-w-0 flex-1">
                      {/* Urdu label: prevent clipping and allow wrapping */}
                      <p className="py-0.5 text-xs font-bold leading-[1.9] text-gray-800 sm:text-sm dark:text-slate-100">
                        {item.name}
                      </p>

                      <div className="mt-1 flex items-center gap-1.5">
                        <span className={`h-2 w-2 shrink-0 rounded-full ${item.dot}`} />
                        <span className={`text-[10px] font-semibold leading-relaxed ${item.color}`}>
                          <Bdi>{item.type}</Bdi>
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="shrink-0 text-sm font-bold text-gray-900 dark:text-white">
                    <Bdi>Rs. {item.amount}</Bdi>
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer insight */}
        <div className="mt-4 rounded-xl border border-emerald-100 bg-emerald-50 p-3 dark:border-emerald-500/20 dark:bg-emerald-500/10">
          <p className="text-xs leading-[1.9] text-emerald-900 dark:text-emerald-200">
            ہر <Bdi>Envelope</Bdi> کی رقم اور حیثیت الگ رکھیں، تاکہ آپ کو معلوم رہے کہ کون سی رقم کس مقصد کے لیے ہے۔
          </p>
        </div>
      </div>
    </div>
  );
}

export default function EnvelopeSection() {
  return (
    <section
      id="features"
      dir="rtl"
      lang="ur"
      className="font-urdu relative isolate overflow-hidden bg-white px-4 py-16 sm:px-6 sm:py-20 lg:py-24 dark:bg-[#040d1a]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/4 -z-10 h-80 w-80 rounded-full bg-emerald-100/50 blur-3xl dark:bg-emerald-500/10"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">

        {/* Section content */}
        <div className="flex flex-col items-start text-right">

          {/* Section label */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
            <WalletCards size={16} />
            <Bdi>Wallets & Envelopes</Bdi>
          </div>

          {/* Main heading */}
          <h2 className="max-w-xl text-2xl font-extrabold leading-[2] text-gray-950 sm:text-3xl sm:leading-[1.9] lg:text-[38px] dark:text-white">
            اپنے پیسوں کو مختلف مقاصد کے لیے تقسیم کریں۔
          </h2>

          {/* Highlighted envelope concept */}
          <div className="mt-5 w-full max-w-xl rounded-2xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50 to-teal-50 px-5 py-5 text-center shadow-sm dark:border-emerald-500/20 dark:from-emerald-500/10 dark:to-teal-500/5">

            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-emerald-700 shadow-sm ring-1 ring-emerald-200/70 dark:bg-slate-900 dark:text-emerald-300 dark:ring-emerald-500/20">
              <Layers3 size={25} strokeWidth={1.8} />
            </div>

            <p className="text-lg font-extrabold leading-[1.9] text-emerald-800 sm:text-xl dark:text-emerald-300">
              <Bdi>Envelopes</Bdi> میں الگ الگ رکھیں۔
            </p>

            <p className="mx-auto mt-2 max-w-md text-sm leading-[2] text-gray-600 dark:text-slate-300">
              ڈیجیٹل دور سے پہلے، مختلف مقاصد کے لیے الگ لفافوں میں رقم رکھنا ایک عام طریقہ تھا۔ <Bdi>MyOrbit</Bdi> اسی روایت کو ڈیجیٹل شکل دیتا ہے۔
            </p>
          </div>

          {/* Benefit-focused description */}
          <p className="mt-6 max-w-xl text-base leading-[2.1] text-gray-600 sm:text-lg dark:text-slate-300">
            جب تمام رقم ایک ساتھ رکھی ہو تو یہ بھولنا آسان ہے کہ کون سے پیسے کہاں خرچ کرنے ہیں۔ رقم کو مقصد کے مطابق الگ رکھنے سے آپ غیر ارادی خرچ اور مالی الجھن سے بچ سکتے ہیں۔
          </p>

          {/* Real-life examples */}
          <div className="mt-6 w-full max-w-xl">
            <p className="mb-3 text-sm font-bold text-gray-800 dark:text-slate-200">
              مثلاً، آپ الگ رکھ سکتے ہیں:
            </p>

            <div className="flex flex-wrap gap-2">
              {[
                "گھر کے بل",
                "راشن",
                "بچوں کی فیس",
                "شادی کی بچت",
                "ہنگامی ضرورت",
                "روزمرہ خرچ",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-gray-200 bg-gray-50 px-3.5 py-2 text-sm font-medium text-gray-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Two key benefits */}
          <div className="mt-7 grid w-full max-w-xl gap-3 sm:grid-cols-2">
            <div className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                <ShieldCheck size={19} />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900 dark:text-white">
                  غیر ضروری خرچ سے بچیں
                </p>
                <p className="mt-1 text-xs leading-[1.9] text-gray-500 dark:text-slate-400">
                  مخصوص کام کے لیے رکھی رقم غلطی سے خرچ نہ ہو۔
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400">
                <Target size={19} />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900 dark:text-white">
                  ہر مقصد کا الگ حساب
                </p>
                <p className="mt-1 text-xs leading-[1.9] text-gray-500 dark:text-slate-400">
                  ہر ضرورت کے لیے مختص رقم ہمیشہ واضح رہے۔
                </p>
              </div>
            </div>
          </div>

          {/* Closing message */}
          <div className="mt-7 w-full max-w-xl rounded-xl border border-emerald-100 bg-emerald-50/70 px-4 py-3 dark:border-emerald-500/20 dark:bg-emerald-500/10">
            <p className="text-center text-sm font-bold leading-[2] text-emerald-900 dark:text-emerald-200">
              ہر رقم کا اپنا مقصد، ہر پیسے کا الگ حساب۔
            </p>
          </div>
        </div>

        {/* App preview with "App ka Khaaka" label */}
        <div className="w-full">
          <div className="mx-auto max-w-[520px] rounded-[2rem] border-2 border-dashed border-emerald-200/80 p-3 pt-5 sm:p-5 sm:pt-6 dark:border-emerald-500/20">

            <div className="mb-4 flex items-center justify-center">
  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/90 px-4 py-2 text-sm font-bold text-emerald-800 shadow-sm dark:border-emerald-500/30 dark:bg-slate-900 dark:text-emerald-200">
    <Sparkles size={15} className="shrink-0" />
    <span>App کا ایک خاکہ</span>
  </div>
</div>

            <EnvelopePreview />
          </div>
        </div>
      </div>
    </section>
  );
}
