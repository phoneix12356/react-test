import { Search, ChevronDown, HelpCircle, Gift } from "lucide-react";

export default function Header() {
  return (
    <header className="flex items-center justify-between h-12 bg-[#0f1d33] px-4 flex-shrink-0 border-b border-white/8">
      <div className="flex items-center gap-2.5">
        <div className="relative w-7 h-7 bg-[#2563eb] rounded-md flex items-center justify-center text-white font-bold text-sm">
          C
        </div>
        <span className="text-white font-semibold text-[15px]">Helpdesk</span>
      </div>

      <div className="flex-1 flex justify-center max-w-[420px] mx-auto">
        <div className="flex items-center gap-2 bg-white/8 border border-white/12 rounded-md py-1.5 px-4 w-full min-w-[280px]">
          <Search size={16} className="text-white/50" />
          <span className="text-white/40 text-[13px]">Search Capacity...</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button className="flex items-center gap-1.5 bg-[#2563eb] text-white px-4 py-1.5 rounded-md font-semibold text-[13px] transition-colors duration-150 hover:bg-[#1d4ed8]">
          <span>Create</span>
          <ChevronDown size={14} />
        </button>
        <button className="text-white/60 p-1.5 rounded transition-colors duration-150 hover:bg-white/10">
          <HelpCircle size={18} />
        </button>
        <button className="text-white/60 p-1.5 rounded transition-colors duration-150 hover:bg-white/10">
          <Gift size={18} />
        </button>
        <img
          src="https://ui-avatars.com/api/?name=CK&size=32&background=27ae60&color=fff&rounded=true"
          alt="User"
          className="w-8 h-8 rounded-full ml-1"
        />
      </div>
    </header>
  );
}
