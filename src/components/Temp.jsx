import { X, ChevronDown, ChevronRight, Plus, Tag } from "lucide-react";
import { sectionFourData } from "../Data.js";

function PropertyRow({ label, children, extra }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-[11px] font-semibold text-[#64748b]">{label}</span>
      {extra && (
        <span className="self-end -mt-[18px] text-[11px] text-[#2563eb] font-medium cursor-pointer">
          {extra}
        </span>
      )}
      <div className="flex">{children}</div>
    </div>
  );
}

function PropertyDropdown({ value, iconSrc }) {
  return (
    <button className="flex items-center gap-1.5 px-2.5 py-1.5 border border-[#e2e8f0] rounded-md bg-white text-xs text-[#1a2332] w-full transition-colors duration-150 hover:border-[#2563eb]">
      {iconSrc && (
        <img
          src={iconSrc}
          alt=""
          className="w-5 h-5 rounded-full flex-shrink-0"
        />
      )}
      <span>{value}</span>
      <ChevronDown
        size={14}
        className="ml-auto text-[#94a3b8] flex-shrink-0"
      />
    </button>
  );
}

function CollapsibleSection({ label, count }) {
  return (
    <button className="w-full flex items-center justify-between px-4 py-3 text-[11px] font-bold text-[#64748b] tracking-wide uppercase border-b border-[#e2e8f0] transition-colors duration-150 hover:bg-[rgba(37,99,235,0.04)]">
      <div className="flex items-center gap-2">
        <span>{label}</span>
        {count !== undefined && (
          <span className="text-[11px] font-semibold text-[#2563eb]">
            {count}
          </span>
        )}
      </div>
      <ChevronRight size={14} />
    </button>
  );
}

export default function TicketPropertiesPanel() {
  const { fields, collapsibleSections } = sectionFourData;
  const getAvatarUrl = (name) => {
    const initials = name
      .split(" ")
      .map((n) => n[0])
      .join("");
    return `https://ui-avatars.com/api/?name=${initials}&size=20&background=3b82f6&color=fff&rounded=true`;
  };

  return (
    <div className="w-[240px] bg-[#f8fafc] border-l border-[#e2e8f0] flex flex-col flex-shrink-0 overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-[#e2e8f0]">
        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold bg-[#2563eb] text-white">
          To Do
          <ChevronDown size={14} />
        </button>
        <button className="text-[#94a3b8] p-1 rounded transition-colors duration-150 hover:bg-[#e2e8f0] hover:text-[#1a2332]">
          <X size={18} />
        </button>
      </div>

      <div className="px-4 py-3 flex flex-col gap-3.5">
        {fields.map((field, idx) => {
          if (field.label === "Tags") {
            return (
              <PropertyRow key={idx} label={field.label}>
                <div className="flex">
                  <button className="flex items-center gap-1 text-xs text-[#64748b] py-1 px-0 transition-colors duration-150 hover:text-[#2563eb]">
                    <Tag size={12} />
                    Add Tag
                    <Plus size={12} />
                  </button>
                </div>
              </PropertyRow>
            );
          }

          const showAvatar = field.label === "Assigned To" || field.label === "Reporter";
          const iconSrc = showAvatar ? getAvatarUrl(field.value) : undefined;

          return (
            <PropertyRow
              key={idx}
              label={field.label}
              extra={field.action}
            >
              <PropertyDropdown value={field.value} iconSrc={iconSrc} />
            </PropertyRow>
          );
        })}
      </div>

      <div className="border-t border-[#e2e8f0] mt-2">
        {collapsibleSections.map((section, idx) => (
          <CollapsibleSection
            key={idx}
            label={section.title}
            count={section.count}
          />
        ))}
      </div>
    </div>
  );
}