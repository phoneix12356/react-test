import { Search, SlidersHorizontal, Menu, ChevronDown } from "lucide-react";
import { sectionTwoData } from "../Data.js";

const avatarColorMap = {
  Avatar_User: "#2563eb",
  Avatar_User_Green: "#22c55e",
  Avatar_User_Tan: "#eab308",
};

function StatusBadge({ status }) {
  const isDone = status === "Done";
  return (
    <span
      className={`
        text-[10px] font-semibold px-2 py-0.5 rounded-[3px]
        ${isDone
          ? "bg-[#dcfce7] text-[#22c55e]"
          : "bg-[#dbeafe] text-[#2563eb]"
        }
      `}
    >
      {status}
    </span>
  );
}

function TicketCard({ ticket }) {
  const hasClock = ticket.indicators?.includes("Clock");
  const hasAlert = ticket.indicators?.includes("Alert_Red");

  const avatars = ticket.indicators
    ?.filter((ind) => ind.startsWith("Avatar_User"))
    .map((ind) => avatarColorMap[ind] || "#94a3b8"); // fallback gray

  const cardClasses = `
    px-4 py-2.5 border-b border-[#e2e8f0] cursor-pointer transition-colors duration-150
    hover:bg-[#f8fafc]
    ${ticket.isSelected ? "bg-[#e8f0fe] border-l-[3px] border-[#2563eb] pl-[13px]" : ""}
  `;

  return (
    <div className={cardClasses}>
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-2">
          <input type="checkbox" className="w-3.5 h-3.5" />
          <span className="text-[13px] font-semibold text-[#1a2332]">
            {ticket.title}
          </span>
        </div>
        <span className="text-[11px] text-[#94a3b8] whitespace-nowrap">
          {ticket.date}
        </span>
      </div>

      <div className="flex items-center justify-between pl-5.5">
        <div className="flex items-center gap-1.5">
          <input type="checkbox" className="w-3 h-3" />
          <span className="text-[11px] text-[#64748b] font-medium">
            {ticket.id}
          </span>
          <StatusBadge status={ticket.status} />
          {hasClock && (
            <span className="text-[12px] text-[#94a3b8]">⏱</span>
          )}
          {hasAlert && (
            <span className="text-[12px] text-[#f97316]">⚠</span>
          )}
        </div>
        <div className="flex">
          {avatars?.map((color, idx) => (
            <div
              key={idx}
              className="w-5.5 h-5.5 rounded-full border-2 border-white -ml-1 first:ml-0"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function SectionTwo() {
  return (
    <div className="w-85 bg-white border-r border-[#e2e8f0] flex flex-col shrink-0 overflow-hidden">
      <div className="flex items-center justify-between pt-3 pr-4 pb-2 pl-4">
        <div className="flex items-center gap-2 text-[#1a2332]">
          <Menu size={18} />
          <span className="text-[15px] font-semibold">My Tickets</span>
          <ChevronDown size={14} />
        </div>
        <div className="text-[#64748b]">
          <SlidersHorizontal size={16} />
        </div>
      </div>

      <div className="relative px-4 pb-2 pt-1">
        <Search
          size={14}
          className="absolute left-6.5 top-1/2 -translate-y-1/2 text-[#94a3b8]"
        />
        <input
          type="text"
          placeholder="Search tickets"
          className="w-full p-[7px_12px_7px_32px] border border-[#e2e8f0] rounded-md text-[13px] bg-white outline-none transition-colors duration-150 placeholder-[#94a3b8] focus:border-[#2563eb] focus:shadow-[0_0_0_2px_rgba(37,99,235,0.08)]"
        />
      </div>

      <div className="flex-1 overflow-y-auto">
        {sectionTwoData.map((ticket, index) => (
          <TicketCard key={index} ticket={ticket} />
        ))}
      </div>
    </div>
  );
}