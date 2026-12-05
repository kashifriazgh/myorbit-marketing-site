
"use client";

import type { ReactNode } from "react";
import {
  BrainCircuit,
  Sparkles,
  Wallet,
  CalendarClock,
  ShoppingBag,
  CheckCircle2,
  Lightbulb,
} from "lucide-react";

/* ---------- English text and numbers inside Urdu content ---------- */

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

/* ---------- AI Preview ---------- */

function AIPreview() {
  return (
    <div dir="rtl" className="relative mx-auto w-full max-w-[500px]">
      <div className="absolute -inset-5 rounded-[40px] bg-emerald-200/40 blur-3xl dark:bg-emerald-500/10" />

      <div className="relative">
        {/* Preview label */}
        <div className="mb-4 flex items-center justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/90 px-4 py-2 text-sm font-bold text-emerald-800 shadow-sm dark:border-emerald-500/30 dark:bg-slate-900 dark:text-emerald-200">
            <Sparkles
              size={16}
              className="text-emerald-600 dark:text-emerald-400"
            />
            ایپ کا ایک خاکہ
          </div>
        </div>

        <div className="space-y-4 rounded-3xl border border-gray-200 bg-slate-50 p-3 shadow-[0_20px_65px_-25px_rgba(16,185,129,0.2)] sm:p-4 dark:border-slate-800 dark:bg-slate-900">

          {/* AI header */}
          <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 dark:border-slate-700 dark:bg-slate-800/60">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                <BrainCircuit size={23} />
              </div>

              <div>
                <p className="font-sans font-extrabold text-gray-900 dark:text-white">
                  MyOrbit
                </p>
                <p className="mt-1 text-xs leading-6 text-gray-500 dark:text-slate-400">
                  آپ کا مالی معاون
                </p>
              </div>

              <div className="mr-auto flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                تصوراتی خاکہ
              </div>
            </div>
          </div>

          {/* Wishlist item */}
          <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 dark:border-slate-700 dark:bg-slate-800/60">
            <div className="mb-5 flex items-center gap-2 text-sm font-bold leading-7 text-gray-600 dark:text-slate-300">
              <ShoppingBag size={17} />
              آپ کی خواہشات کی فہرست
            </div>

            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-extrabold leading-7 text-gray-900 dark:text-white">
                  نئے جوتے
                </p>
                <p className="mt-1 text-xs leading-7 text-gray-500 dark:text-slate-400">
                  آپ کی پہلے سے محفوظ خواہش
                </p>
              </div>

              <Bdi className="shrink-0 text-lg font-extrabold tabular-nums text-gray-900 dark:text-white">
                Rs. 4,500
              </Bdi>
            </div>
          </div>

          {/* Financial position */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-3.5 sm:p-4 dark:border-emerald-500/20 dark:bg-emerald-500/10">
              <div className="mb-3 flex items-center gap-2 text-xs font-bold leading-7 text-emerald-800 dark:text-emerald-200">
                <Wallet size={16} className="shrink-0" />
                قابلِ خرچ رقم
              </div>

              <Bdi className="text-lg font-extrabold tabular-nums text-gray-900 sm:text-xl dark:text-white">
                Rs. 18,500
              </Bdi>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-3.5 sm:p-4 dark:border-slate-700 dark:bg-slate-800/60">
              <div className="mb-3 flex items-center gap-2 text-xs font-bold leading-7 text-gray-500 dark:text-slate-400">
                <CalendarClock size={16} className="shrink-0" />
                آنے والے اخراجات
              </div>

              <Bdi className="text-lg font-extrabold tabular-nums text-gray-900 sm:text-xl dark:text-white">
                Rs. 8,000
              </Bdi>
            </div>
          </div>

          {/* AI suggestion */}
          <div className="rounded-2xl border border-emerald-200 bg-white p-4 sm:p-5 dark:border-emerald-500/25 dark:bg-slate-800/60">

            <div className="mb-5 flex items-center gap-2 text-emerald-700 dark:text-emerald-300">
              <Sparkles size={18} />
              <span className="text-sm font-extrabold leading-7">
                مصنوعی ذہانت کا مشورہ
              </span>
            </div>

            <h3 className="mb-3 text-base font-extrabold leading-[2] text-gray-900 sm:text-lg dark:text-white">
              آپ کی محفوظ کی ہوئی خواہش پوری کرنے کا موقع ہے!
            </h3>

            <p className="text-sm leading-[2.1] text-gray-600 dark:text-slate-300">
              آپ کی موجودہ مالی صورتِ حال اور آنے والے ضروری اخراجات
              کو دیکھتے ہوئے، اب آپ نئے جوتے خریدنے کا ارادہ پورا کر سکتے ہیں۔
            </p>

            <div className="my-5 rounded-xl bg-emerald-50 p-4 dark:bg-emerald-500/10">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-bold leading-7 text-gray-600 dark:text-slate-300">
                  خریداری کے بعد باقی رقم
                </span>

                <Bdi className="text-base font-extrabold tabular-nums text-emerald-700 dark:text-emerald-300">
                  Rs. 6,000
                </Bdi>
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm font-bold leading-7 text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 size={17} className="shrink-0" />
              <span>یہ خریداری آپ کے بجٹ میں ہے</span>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="flex items-start gap-2 px-1 pt-1 text-xs leading-[2] text-gray-500 dark:text-slate-500">
            <Lightbulb size={15} className="mt-1 shrink-0" />
            <p>
              یہ مصنوعی ذہانت کی ایک مجوزہ سہولت کا تصوراتی خاکہ ہے۔
              تمام رقوم اور مشورے صرف مثال کے لیے ہیں۔
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Section ---------- */

export default function AISection() {
  return (
    <section
      id="ai"
      dir="rtl"
      lang="ur"
      className="font-urdu relative isolate overflow-hidden bg-white px-4 py-16 sm:px-6 sm:py-20 lg:py-24 dark:bg-[#040d1a]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/4 -z-10 h-80 w-80 rounded-full bg-emerald-100/50 blur-3xl dark:bg-emerald-500/10"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">

        {/* Section content */}
        <div className="flex flex-col items-start text-right">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
            <Sparkles size={16} />
            <Bdi>MyOrbit AI</Bdi>
          </div>

          <h2 className="max-w-xl text-[26px] font-extrabold leading-[2] text-gray-950 sm:text-3xl sm:leading-[1.9] lg:text-[36px] lg:leading-[1.8] dark:text-white">
            <span className="block text-emerald-700 dark:text-emerald-400">
              مصنوعی ذہانت
            </span>
            بہتر مالی فیصلوں میں آپ کا معاون۔
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-center text-base leading-[2.2] text-gray-600 sm:text-lg sm:leading-[2.1] dark:text-slate-300">
            آپ کی آمدنی، اخراجات اور مالی صورتِ حال کو سمجھ کر
            بہتر فیصلے کرنے میں مدد۔
          </p>

          {/* Development status */}
          <div className="mt-8 w-full rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5 sm:p-6 dark:border-emerald-500/20 dark:bg-emerald-500/[0.06]">
            <div className="mb-3 flex items-center gap-3">
              <BrainCircuit
                className="shrink-0 text-emerald-700 dark:text-emerald-300"
                size={22}
              />
              <h3 className="text-base font-extrabold leading-8 text-gray-900 sm:text-lg dark:text-white">
                اس پر کام جاری ہے
              </h3>
            </div>

            <p className="text-sm leading-[2] text-gray-600 sm:text-base dark:text-slate-300">
              مصنوعی ذہانت کی کچھ سہولیات پہلے سے موجود ہیں۔
              انہیں مزید بہتر بنانے اور مالی نظام کے ساتھ مربوط
              کرنے پر کام جاری ہے۔
            </p>
          </div>

          {/* Capabilities */}
          <div className="mt-9 w-full space-y-7">

            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                <Wallet size={20} />
              </div>

              <div className="min-w-0 space-y-1">
                <h3 className="text-sm font-extrabold leading-7 text-gray-900 dark:text-white">
                  آپ کی مالی صورتِ حال
                </h3>
                <p className="text-sm leading-[1.9] text-gray-600 dark:text-slate-400">
                  آمدنی، اخراجات، بچت اور آنے والی ادائیگیوں کا جائزہ۔
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                <ShoppingBag size={20} />
              </div>

              <div className="min-w-0 space-y-1">
                <h3 className="text-sm font-extrabold leading-7 text-gray-900 dark:text-white">
                  خریداری کے بہتر فیصلے
                </h3>
                <p className="text-sm leading-[1.9] text-gray-600 dark:text-slate-400">
                  آپ کی خواہشات اور موجودہ بجٹ کو مدِنظر رکھتے ہوئے رہنمائی۔
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                <Lightbulb size={20} />
              </div>

              <div className="min-w-0 space-y-1">
                <h3 className="text-sm font-extrabold leading-7 text-gray-900 dark:text-white">
                  مالی رہنمائی
                </h3>
                <p className="text-sm leading-[1.9] text-gray-600 dark:text-slate-400">
                  آپ کے مالی ریکارڈ کی بنیاد پر مفید مشورے۔
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* App preview */}
        <div className="w-full">
          <AIPreview />
        </div>

      </div>
    </section>
  );
}
