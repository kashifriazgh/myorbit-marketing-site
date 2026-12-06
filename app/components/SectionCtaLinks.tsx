import { ArrowUpRight, MessageSquare } from "lucide-react";
import { CONTACT_HREF, DEMO_URL } from "@/lib/constants";

/**
 * Reusable Urdu-compatible CTA pair linking to the live demo and ContactUs section.
 */
export default function SectionCtaLinks({
  className = "mt-7",
}: {
  className?: string;
}) {
  return (
    <div
      className={`flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center ${className}`}
    >
      <a
        href={DEMO_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-700/20 transition hover:-translate-y-0.5 hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
      >
        <bdi dir="ltr" className="font-sans tracking-normal">
          See Live Demo
        </bdi>
        <ArrowUpRight size={17} />
      </a>

      <a
        href={CONTACT_HREF}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition hover:border-emerald-300 hover:text-emerald-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-emerald-500/50 dark:hover:text-emerald-300"
      >
        <MessageSquare size={16} />
        <span>رابطہ کریں</span>
      </a>
    </div>
  );
}
