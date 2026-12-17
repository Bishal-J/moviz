import { ChevronDown } from "lucide-react";
import { useState } from "react";

interface BoxProps {
  boxTitle: string;
  boxSubTitle: string;
  children: React.ReactNode;
}

export default function Box({ boxTitle, boxSubTitle, children }: BoxProps) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <section className="min-h-96 overflow-hidden rounded border border-white/10 bg-slate-900/60 shadow-xl shadow-black/20 backdrop-blur-sm transition-colors hover:border-white/15">
      <div className="flex items-center justify-between border-b border-white/10 bg-white/2 px-5 py-4">
        <div className="min-w-0">
          <h2 className="truncate text-base font-semibold text-white">
            {boxTitle}
          </h2>

          <p className="mt-1 text-xs text-slate-300/90">{boxSubTitle}</p>
        </div>

        <button
          type="button"
          aria-label={isOpen ? `Collapse ${boxTitle}` : `Expand ${boxTitle}`}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
          className="ml-4 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-400 transition-all duration-200 hover:border-white/20 hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-amber-400/40"
        >
          <ChevronDown
            size={18}
            strokeWidth={2}
            aria-hidden="true"
            className={`transition-transform duration-200 ${
              isOpen ? "rotate-0" : "-rotate-90"
            }`}
          />
        </button>
      </div>

      {isOpen && <div className="min-h-80">{children}</div>}
    </section>
  );
}
