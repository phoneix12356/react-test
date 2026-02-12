import {
  Home,
  Lightbulb,
  MessageSquare,
  Calendar,
  Layers,
  Globe,
  BarChart3,
  Settings,
  HelpCircle,
  Gift,
  User,
} from "lucide-react";

const icons = [
  { icon: Home, label: "Home" },
  { icon: Lightbulb, label: "Ideas" },
  { icon: MessageSquare, label: "Messages" },
  { icon: Calendar, label: "Calendar" },
  { icon: Layers, label: "Layers" },
  { icon: Globe, label: "Globe" },
  { icon: BarChart3, label: "Analytics" },
  { icon: Settings, label: "Settings" },
];

export default function Sidebar() {
  return (
    <div className="w-12 bg-[#0a1628] flex flex-col items-center py-2 shrink-0 border-r border-white/[0.06]">
      <div className="w-full flex flex-col items-center gap-0.5 flex-1">
        {icons.map((item, index) => (
          <button
            key={index}
            className={`
              w-full h-9 flex items-center justify-center rounded-md
              text-blue-400/45 transition-all duration-150
              hover:text-yellow-400/80
              relative group
              ${index === 0 ? "bg-blue-600/20 text-blue-600" : ""}
            `}
            title={item.label}
          >
            <div className="w-0.5 h-6 rounded-r-xl absolute left-0 group-hover:bg-yellow-400/80"></div>
            <item.icon size={20} />
          </button>
        ))}
      </div>

      <div className="flex flex-col items-center gap-0.5 pt-2 border-t border-white/[0.06]">
        <button
          className="w-9 h-9 flex items-center justify-center rounded-md text-white/45 transition-all duration-150 
          group hover:text-yellow-400/80"
          title="Help"
        >
          <div className="w-0.5 h-6 rounded-r-xl absolute left-0 group-hover:bg-yellow-400/80"></div>

          <HelpCircle size={20} />
        </button>
        <button
          className="w-9 h-9 flex items-center justify-center rounded-md text-white/45 transition-all duration-150 group     hover:text-yellow-400/80"
          title="What's New"
        >
          <div className="w-0.5 h-6 rounded-r-xl absolute left-0 group-hover:bg-yellow-400/80"></div>

          <Gift size={20} />
        </button>
        <button
          className="w-9 h-9 flex items-center justify-center rounded-md text-white/45 transition-all duration-150 group   hover:text-yellow-400/80"
          title="Profile"
        >
          <div className="w-0.5 h-6 rounded-r-xl absolute left-0 group-hover:bg-yellow-400/80"></div>

          <User size={20} />
        </button>
      </div>
    </div>
  );
}
