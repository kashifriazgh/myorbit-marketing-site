
"use client";

import {
  HeartHandshake,
  Sparkles,
  ArrowUpRight,
  CheckCircle2,
  Server,
  Database,
  Wrench,
} from "lucide-react";

import { CONTACT_HREF, DEMO_URL } from "@/lib/constants";

export default function Pricing() {
  return (
    <section
      id="pricing"
      dir="rtl"
      lang="ur"
      className="font-urdu relative isolate overflow-hidden bg-gradient-to-b from-white to-emerald-50/70 px-4 py-16 sm:px-6 sm:py-20 dark:from-gray-950 dark:to-emerald-950/20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-10 -z-10 h-72 w-72 rounded-full bg-emerald-200/30 blur-3xl dark:bg-emerald-500/10"
      />

      <div className="mx-auto max-w-4xl">
        {/* Heading */}
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
            <HeartHandshake size={16} />
            MyOrbit کو آگے بڑھانے میں ہمارا ساتھ دیں
          </div>

          <h2 className="text-3xl font-extrabold leading-[1.8] text-gray-950 sm:text-4xl dark:text-white">
            آغاز آپ کی مرضی سے،
            <span className="block text-emerald-700 dark:text-emerald-400">
              بہتری آپ کے تعاون سے!
            </span>
          </h2>

          <p className="mt-4 text-base leading-[2.1] text-gray-600 sm:text-lg dark:text-gray-300">
            MyOrbit استعمال کرنا شروع کرنے کے لیے کوئی ابتدائی ادائیگی
            ضروری نہیں۔ آپ سائن اپ کریں اور ایپ کو آزمانا شروع کریں۔
            البتہ اسے مسلسل بہتر بنانے اور اس کی سروسز جاری رکھنے کے لیے
            آپ کا تعاون ہمارے لیے بہت اہم ہے۔
          </p>
        </div>

        {/* Pricing card */}
        <div className="mx-auto max-w-2xl overflow-hidden rounded-[28px] border border-emerald-200 bg-white shadow-xl shadow-emerald-900/5 dark:border-emerald-500/20 dark:bg-gray-900">
          <div className="p-6 sm:p-9">
            {/* Price heading */}
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                <HeartHandshake size={29} />
              </div>

              <span className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800 dark:bg-amber-500/10 dark:text-amber-300">
                تعارفی قیمت
              </span>

              <h3 className="mt-4 text-xl font-extrabold text-gray-900 dark:text-white">
                MyOrbit کے لیے ایک مرتبہ تعاون
              </h3>

              <div className="mt-3 flex items-center justify-center gap-2">
                <span className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">
                  Rs.
                </span>
                <span className="text-6xl font-extrabold tracking-tight text-gray-950 dark:text-white">
                  300
                </span>
              </div>

              <p className="mt-2 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                صرف ایک مرتبہ، کوئی ماہانہ یا سالانہ فیس نہیں
              </p>
            </div>

            <div className="my-7 h-px bg-gray-100 dark:bg-gray-800" />

            {/* Why support matters */}
            <div className="text-right">
              <h4 className="text-base font-extrabold leading-8 text-gray-900 dark:text-white">
                آپ کا تعاون کہاں استعمال ہوگا؟
              </h4>

              <p className="mt-1 text-sm leading-[2] text-gray-600 dark:text-gray-400">
                MyOrbit کو چلانے اور مزید بہتر بنانے کے لیے ہمیں مختلف
                تکنیکی سروسز اور مسلسل ڈیولپمنٹ پر کام کرنا ہوتا ہے۔
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                <div className="flex items-center gap-3 rounded-2xl bg-gray-50 p-3 dark:bg-gray-800/70 sm:flex-col sm:items-center sm:text-center">
                  <Database
                    size={21}
                    className="shrink-0 text-emerald-600 dark:text-emerald-400"
                  />
                  <span className="text-sm font-bold leading-7 text-gray-800 dark:text-gray-200">
                    ڈیٹا بیس اور ڈیٹا کی حفاظت
                  </span>
                </div>

                <div className="flex items-center gap-3 rounded-2xl bg-gray-50 p-3 dark:bg-gray-800/70 sm:flex-col sm:items-center sm:text-center">
                  <Server
                    size={21}
                    className="shrink-0 text-emerald-600 dark:text-emerald-400"
                  />
                  <span className="text-sm font-bold leading-7 text-gray-800 dark:text-gray-200">
                    Hosting اور دیگر سروسز
                  </span>
                </div>

                <div className="flex items-center gap-3 rounded-2xl bg-gray-50 p-3 dark:bg-gray-800/70 sm:flex-col sm:items-center sm:text-center">
                  <Wrench
                    size={21}
                    className="shrink-0 text-emerald-600 dark:text-emerald-400"
                  />
                  <span className="text-sm font-bold leading-7 text-gray-800 dark:text-gray-200">
                    اپ ڈیٹس اور تکنیکی معاونت
                  </span>
                </div>
              </div>
            </div>

            {/* Positive sustainability note */}
            <div className="mt-7 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 dark:border-emerald-500/20 dark:bg-emerald-500/5">
              <div className="flex items-start gap-3">
                <Sparkles
                  size={20}
                  className="mt-1 shrink-0 text-emerald-600 dark:text-emerald-400"
                />
                <p className="text-sm leading-[2] text-gray-700 dark:text-gray-300">
                  آپ کا تعاون ہمیں MyOrbit میں مزید بہتری، نئی اپ ڈیٹس
                  اور بہتر تکنیکی معاونت فراہم کرنے کا حوصلہ اور وسائل
                  دیتا ہے۔ مناسب مالی تعاون نہ ملنے کی صورت میں مستقبل
                  کی اپ ڈیٹس اور براہِ راست تکنیکی معاونت جاری رکھنا
                  ہمارے لیے مشکل ہو سکتا ہے۔
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <a
                href={CONTACT_HREF}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700"
              >
                رابطہ کریں
                <ArrowUpRight size={17} />
              </a>

              <a
                href={DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-gray-200 bg-white px-5 py-3.5 text-sm font-bold text-gray-700 transition hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
              >
                <bdi dir="ltr" className="font-sans tracking-normal">
                  See Live Demo
                </bdi>
                <ArrowUpRight size={17} />
              </a>
            </div>
          </div>

          {/* Bottom reassurance */}
          <div className="border-t border-gray-100 bg-gray-50/80 px-5 py-4 text-center dark:border-gray-800 dark:bg-gray-800/40">
            <p className="flex items-center justify-center gap-2 text-xs font-semibold leading-7 text-gray-600 dark:text-gray-300">
              <CheckCircle2
                size={16}
                className="shrink-0 text-emerald-600 dark:text-emerald-400"
              />
              ابھی سائن اپ کریں، MyOrbit استعمال کرنا شروع کریں۔
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
