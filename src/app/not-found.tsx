import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[78vh] items-center bg-[#05070B] pt-24 pb-20">
      <div className="mx-auto max-w-2xl px-6 text-center space-y-5">
        <p className="font-mono text-xs tracking-[0.2em] text-[#00D9FF] uppercase">
          Error 404
        </p>
        <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-[#F5F8FF] sm:text-5xl">
          Page not found
        </h1>
        <p className="text-base leading-relaxed text-[#8998AE]">
          The page you are looking for may have moved or does not exist. Return
          to the AIVA Labs experience or start a project enquiry.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
          <Link
            href="/"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-[#8998AE]/25 bg-[#0B1220] px-6 text-xs font-semibold tracking-[0.08em] text-[#F5F8FF] uppercase transition-colors hover:border-[#00D9FF]/55"
          >
            <ArrowLeft className="h-4 w-4 text-[#00D9FF]" aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[#087FFF] px-6 text-xs font-semibold tracking-[0.08em] text-[#F5F8FF] uppercase shadow-[0_0_24px_rgba(8,127,255,0.34)] transition-colors hover:bg-[#1A8BFF]"
          >
            Start a project
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
