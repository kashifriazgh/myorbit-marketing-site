
import type { ReactNode } from "react";
import {
  ShoppingCart,
  CheckCircle2,
  MapPin,
  Building2,
  Smartphone,
  Banknote,
  UserRound,
  Wallet,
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

const locations = [
  {
    name: "Bank Al Habib",
    amount: "50,000",
    label: "بینک اکاؤنٹ",
    icon: Building2,
    color: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400",
  },
  {
    name: "Easypaisa",
    amount: "4,000",
    label: "موبائل Wallet",
    icon: Smartphone,
    color: "bg-green-50 text-green-700 dark:bg-green-500/10 dark:text-green-400",
  },
  {
    name: "Ammi کے پاس",
    amount: "5,000",
    label: "گھر میں موجود",
    icon: UserRound,
    color: "bg-purple-50 text-purple-700 dark:bg-purple-500/10 dark:text-purple-400",
  },
  {
    name: "Cash In Hand",
    amount: "8,000",
    label: "آپ کے پاس",
    icon: Banknote,
    color: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400",
  },
];

function PurchasePreview() {
  return (
    <div
      dir="rtl"
      className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 dark:border-slate-700 dark:bg-slate-900"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-bold text-gray-900 dark:text-white">
            کیا میں خرید سکتا ہوں؟
          </p>
          <p className="mt-1 text-xs text-gray-500 dark:text-slate-400">
            خریداری سے پہلے اپنی گنجائش جانیں
          </p>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
          <ShoppingCart size={20} />
        </div>
      </div>

      {/* Purchase input */}
      <div dir="ltr" className="mt-5 flex gap-2">
        <div className="flex flex-1 items-center justify-between rounded-xl border border-gray-200 px-3 py-3 dark:border-slate-700">
          <span className="text-xs text-gray-400">Rs.</span>
          <Bdi className="text-sm font-bold text-gray-900 dark:text-white">
            1,800
          </Bdi>
        </div>

        <div className="flex items-center rounded-xl bg-slate-900 px-5 text-sm font-bold text-white dark:bg-emerald-700">
          چیک کریں
        </div>
      </div>

      {/* Buffer */}
      <div className="mt-4 flex items-center justify-between gap-2">
        <p className="text-xs text-gray-500 dark:text-slate-400">
          حفاظتی رقم (Buffer)
        </p>

        <div dir="ltr" className="flex gap-1.5">
          {["0%", "5%", "10%", "15%"].map((value, i) => (
            <span
              key={value}
              className={`rounded-lg px-2.5 py-1.5 text-[11px] font-bold ${
                i === 2
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-100 text-gray-600 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              {value}
            </span>
          ))}
        </div>
      </div>

      {/* Result */}
      <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 dark:border-emerald-500/30 dark:bg-emerald-500/10">
        <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300">
          <CheckCircle2 size={18} />
          <p className="text-sm font-extrabold">
            جی ہاں، آپ خرید سکتے ہیں!
          </p>
        </div>

        <p className="mt-2 text-xs leading-7 text-emerald-900 dark:text-emerald-200">
          آپ <Bdi>Rs. 1,800</Bdi> کی خریداری کر سکتے ہیں۔
          تمام ضروری اخراجات اور حفاظتی رقم نکالنے کے بعد بھی
          آپ کے پاس <Bdi>Rs. 8,650</Bdi> محفوظ رہیں گے۔
        </p>
      </div>

      {/* Calculation */}
      <div className="mt-4 space-y-3">
        {[
          { label: "قابلِ خرچ رقم", amount: "15,150", negative: false },
          { label: "واجب الادا اخراجات", amount: "6,500", negative: true },
          { label: "واجب الادا قرض", amount: "0", negative: true },
          { label: "خریداری کی رقم", amount: "1,800", negative: true },
          { label: "حفاظتی رقم (10%)", amount: "1,800", negative: true },
        ].map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between gap-2 text-xs"
          >
            <span className="text-gray-600 dark:text-slate-400">
              {item.label}
            </span>

            <Bdi
              className={`font-bold ${
                item.negative
                  ? "text-red-600 dark:text-red-400"
                  : "text-gray-900 dark:text-white"
              }`}
            >
              {item.negative ? "− " : ""}Rs. {item.amount}
            </Bdi>
          </div>
        ))}

        <div className="flex items-center justify-between border-t border-gray-100 pt-3 dark:border-slate-700">
          <span className="text-sm font-bold text-gray-900 dark:text-white">
            باقی محفوظ رقم
          </span>

          <Bdi className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">
            Rs. 8,650
          </Bdi>
        </div>
      </div>
    </div>
  );
}

function AuditPreview() {
  return (
    <div
      dir="rtl"
      className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 dark:border-slate-700 dark:bg-slate-900"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-bold text-gray-900 dark:text-white">
            آپ کے پیسے کہاں ہیں؟
          </p>
          <p className="mt-1 text-xs text-gray-500 dark:text-slate-400">
            مختلف جگہوں پر موجود رقم
          </p>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
          <MapPin size={20} />
        </div>
      </div>

      {/* Total amount */}
      <div className="mt-5 rounded-2xl bg-gradient-to-br from-blue-700 to-blue-900 p-4 text-white">
        <p className="text-xs text-blue-100">
          تمام جگہوں پر موجود کل رقم
        </p>

        <div className="mt-2 text-left">
          <Bdi className="text-2xl font-extrabold tabular-nums">
            Rs. 67,000
          </Bdi>
        </div>

        <div className="mt-3 flex items-center gap-2 text-xs text-blue-100">
          <CheckCircle2 size={15} />
          <span>ہر جگہ موجود رقم کا مکمل حساب</span>
        </div>
      </div>

      {/* Location breakdown */}
      <div className="mt-5">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-sm font-bold text-gray-900 dark:text-white">
            رقم کہاں کہاں موجود ہے؟
          </p>

          <Bdi className="text-xs text-gray-400">
            4 Locations
          </Bdi>
        </div>

        <div className="space-y-2.5">
          {locations.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.name}
                className="flex items-center justify-between gap-3 rounded-xl border border-gray-100 bg-gray-50/70 p-3 dark:border-slate-700 dark:bg-slate-800/50"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${item.color}`}
                  >
                    <Icon size={18} />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-gray-900 dark:text-white sm:text-sm">
                      {item.name}
                    </p>

                    <p className="mt-1 text-[11px] text-gray-500 dark:text-slate-400">
                      {item.label}
                    </p>
                  </div>
                </div>

                <Bdi className="shrink-0 text-sm font-bold text-gray-900 dark:text-white">
                  Rs. {item.amount}
                </Bdi>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-4 flex items-center gap-2 rounded-xl bg-blue-50 p-3 text-xs leading-6 text-blue-900 dark:bg-blue-500/10 dark:text-blue-200">
        <Wallet size={17} className="shrink-0" />
        <p>
          Bank، Mobile Wallets، Cash اور دوسروں کے پاس موجود رقم۔
        </p>
      </div>
    </div>
  );
}

export default function PurchaseAuditSection() {
  return (
    <section
      dir="rtl"
      lang="ur"
      className="font-urdu relative isolate overflow-hidden bg-white px-4 py-16 sm:px-6 sm:py-20 lg:py-24 dark:bg-[#040d1a]"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/4 -z-10 h-80 w-80 rounded-full bg-emerald-100/40 blur-3xl dark:bg-emerald-500/5"
      />

      <div className="mx-auto max-w-6xl">
        {/* Main heading */}
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
            <Wallet size={15} />
            <Bdi>MyOrbit</Bdi>
          </span>

          <h2
            dir="ltr"
            className="mt-5 text-2xl font-extrabold leading-relaxed text-gray-950 sm:text-3xl lg:text-4xl dark:text-white"
          >
            Tools or Features that you may like in the app
          </h2>

          <p className="mt-3 text-sm text-gray-500 dark:text-slate-400 sm:text-base">
            آپ کے روزمرہ مالی معاملات کو آسان بنانے کے لیے
          </p>
        </div>

        {/* Two feature cards */}
        <div className="grid items-start gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Can I Purchase */}
          <div className="rounded-3xl border border-emerald-100 bg-emerald-50/40 p-3 sm:p-5 dark:border-emerald-500/20 dark:bg-emerald-500/[0.03]">
            <div className="mb-4 flex items-center gap-3 px-1">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">
                <ShoppingCart size={20} />
              </div>

              <div>
                <h3 className="text-base font-extrabold text-gray-900 dark:text-white">
                  خریدنے سے پہلے، اپنی گنجائش چیک کریں!
                </h3>

                <Bdi className="mt-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                  Can I Purchase?
                </Bdi>
              </div>
            </div>

            <PurchasePreview />
          </div>

          {/* Audit Money */}
          <div className="rounded-3xl border border-blue-100 bg-blue-50/40 p-3 sm:p-5 dark:border-blue-500/20 dark:bg-blue-500/[0.03]">
            <div className="mb-4 flex items-center gap-3 px-1">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400">
                <MapPin size={20} />
              </div>

              <div>
                <h3 className="text-base font-extrabold text-gray-900 dark:text-white">
                  آپ کے پیسے آخر ہیں کہاں؟
                </h3>

                <Bdi className="mt-1 text-[11px] font-semibold text-blue-700 dark:text-blue-400">
                  Audit Money
                </Bdi>
              </div>
            </div>

            <AuditPreview />
          </div>
        </div>
      </div>
    </section>
  );
}
