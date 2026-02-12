import { ChevronDown, MessageCircle, LayoutGrid } from "lucide-react";
import { sectionOneData } from "../Data.js";

export default function SectionOne() {

  return (
    <section
      className="w-45 rounded-tl-xl bg-[#f0f4f8] border-r border-[#e2e8f0] py-4 flex flex-col shrink-0 overflow-y-auto"
    >
      <div
        className="flex items-center gap-1.5 px-3.5 mb-2"
      >
        <ChevronDown size={14} />
        <span
          className="text-[10px] font-bold text-[#64748b] tracking-[0.08em] uppercase"
        >
          TICKET VIEWS
        </span>
      </div>

      <nav className="flex flex-col gap-px">
        {sectionOneData.map((view, index) => (
          <button
            key={index}
            className={`flex items-center justify-between py-1.75 px-3.5 text-[13px] text-[#1a2332] transition-colors duration-[0.12s] text-left hover:bg-[rgba(37,99,235,0.06)] ${view.active ? "bg-[#2563eb] text-white" : ""
              }`}
          >
            <span className="font-medium">{view.name}</span>
            <span
              className={`text-xs font-medium text-[#64748b] ${view.active
                ? "bg-[rgba(255,255,255,0.25)] text-white py-px px-2 rounded-[10px] text-[11px] font-semibold"
                : ""
                }`}
            >
              {view.count}
            </span>
          </button>
        ))}
      </nav>

      <div className="h-px bg-[#e2e8f0] mx-3.5 my-3" />

      <button className="flex items-center gap-2 py-1.75 px-3.5 text-xs font-semibold text-[#64748b] uppercase tracking-[0.04em] transition-colors duration-[0.12s] hover:text-[#1a2332]">
        <MessageCircle size={16} />
        <span>LIVE CHATS</span>
      </button>

      <button className="flex items-center gap-2 py-1.75 px-3.5 text-xs font-semibold text-[#64748b] uppercase tracking-[0.04em] transition-colors duration-[0.12s] hover:text-[#1a2332]">
        <LayoutGrid size={16} />
        <span>BOARDS</span>
      </button>
    </section>
  );
}