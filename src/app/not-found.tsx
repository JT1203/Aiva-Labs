import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-[#F7F4EE] py-28 sm:py-36">
      <div className="mx-auto max-w-2xl px-6 text-center">
        <p className="text-xs font-medium text-[#1D4ED8]">Error 404</p>
        <h1 className="mt-4 font-display text-4xl font-medium tracking-[-0.03em] text-[#1F1B16] sm:text-5xl">
          Page not found
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#575046]">
          The page you are looking for may have moved or does not exist. Use the
          links below to return to the AIVA Labs homepage or start a project.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#1F1B16]/15 bg-white px-6 text-sm font-medium text-[#1F1B16] transition-colors duration-150 hover:border-[#1F1B16]/35"
          >
            <ArrowLeft className="h-4 w-4 text-[#575046]" strokeWidth={1.5} aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#1F1B16] px-6 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#332D25] active:scale-[0.98]"
          >
            Start a project
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
