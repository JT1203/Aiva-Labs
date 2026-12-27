import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[78vh] items-center bg-[#0E0E11] pt-24 pb-20">
      <div className="mx-auto max-w-2xl px-6 space-y-6">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C6F135]">
          Error 404
        </p>
        <h1 className="font-display text-5xl font-bold tracking-[-0.035em] text-[#F3F3EE] sm:text-7xl">
          Page not found
        </h1>
        <p className="text-base leading-relaxed text-[#9E9EA6]">
          The page you are looking for may have moved or does not exist. Return
          to the AIVA Labs experience or start a project enquiry.
        </p>
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            href="/"
            className="inline-flex h-11 items-center gap-2 rounded-[2px] border border-[#F3F3EE]/25 px-6 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#F3F3EE] transition-colors hover:bg-[#F3F3EE] hover:text-[#0E0E11]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-11 items-center gap-2 rounded-[2px] bg-[#C6F135] px-6 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#0E0E11] transition-colors hover:bg-[#F3F3EE]"
          >
            Start a project
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
