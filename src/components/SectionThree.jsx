import {
  Mail,
  Eye,
  MoreHorizontal,
  ChevronDown,
  Bold,
  Italic,
  Underline,
  Image,
  Paperclip,
  Code,
  CornerUpRight,
  Square,
  ArrowUpRight,
  Send,
  X,
} from "lucide-react";
import { sectionThreeData } from "../Data.js";
function ReplyComposer() {
  return (
    <div className="px-5 border-b border-[#e2e8f0]">
      <div className="flex border-b border-[#e2e8f0]">
        <button className="px-4 py-2.5 text-[13px] font-medium text-[#2563eb] border-b-2 border-[#2563eb] mb-px font-semibold">
          Public Reply
        </button>
        <button className="px-4 py-2.5 text-[13px] font-medium text-[#64748b] border-b-2 border-transparent mb-px transition-all duration-150 hover:text-[#1a2332]">
          Private Comment
        </button>
      </div>

      <div className="py-3">
        <div className="flex items-center gap-2 pb-2 border-b border-[#e2e8f0] flex-wrap">
          <span className="text-xs text-[#64748b] font-medium">To:</span>
          <div className="flex items-center gap-1.5 bg-[#e8f0fe] rounded-full py-0.5 pl-0.5 pr-2 text-xs text-[#1a2332]">
            <div className="w-5 h-5 rounded-full overflow-hidden flex-shrink-0">
              <img
                src="https://ui-avatars.com/api/?name=AW&size=20&background=3b82f6&color=fff&rounded=true"
                alt="AW"
                className="w-full h-full block"
              />
            </div>
            <span className="text-xs">Allison Westervelt &lt;awestervelt@email.com&gt;</span>
            <X size={12} className="text-[#94a3b8] cursor-pointer transition-colors hover:text-[#1a2332]" />
          </div>
          <span className="ml-auto text-xs text-[#2563eb] font-medium cursor-pointer">
            Cc
          </span>
        </div>

        <div className="py-2">
          <textarea
            placeholder="Add a reply..."
            className="w-full min-h-[56px] border-none outline-none text-[13px] text-[#1a2332] resize-y font-inherit leading-normal placeholder:text-[#94a3b8]"
          />
        </div>

        <div className="flex items-center justify-between pt-1.5 border-t border-[#e2e8f0]">
          <div className="flex items-center gap-0.5">
            <button className="w-[30px] h-[30px] flex items-center justify-center rounded text-[#64748b] transition-all hover:bg-[#f1f5f9] hover:text-[#1a2332]">
              <Bold size={16} />
            </button>
            <button className="w-[30px] h-[30px] flex items-center justify-center rounded text-[#64748b] transition-all hover:bg-[#f1f5f9] hover:text-[#1a2332]">
              <Italic size={16} />
            </button>
            <button className="w-[30px] h-[30px] flex items-center justify-center rounded text-[#64748b] transition-all hover:bg-[#f1f5f9] hover:text-[#1a2332]">
              <Underline size={16} />
            </button>
            <button className="w-[30px] h-[30px] flex items-center justify-center rounded text-[#64748b] transition-all hover:bg-[#f1f5f9] hover:text-[#1a2332]">
              <Image size={16} />
            </button>
            <button className="w-[30px] h-[30px] flex items-center justify-center rounded text-[#64748b] transition-all hover:bg-[#f1f5f9] hover:text-[#1a2332]">
              <Paperclip size={16} />
            </button>
            <button className="w-[30px] h-[30px] flex items-center justify-center rounded text-[#64748b] transition-all hover:bg-[#f1f5f9] hover:text-[#1a2332]">
              <Code size={16} />
            </button>
            <button className="w-[30px] h-[30px] flex items-center justify-center rounded text-[#64748b] transition-all hover:bg-[#f1f5f9] hover:text-[#1a2332]">
              <CornerUpRight size={16} />
            </button>
            <button className="w-[30px] h-[30px] flex items-center justify-center rounded text-[#64748b] transition-all hover:bg-[#f1f5f9] hover:text-[#1a2332]">
              <Square size={16} />
            </button>
            <button className="w-[30px] h-[30px] flex items-center justify-center rounded text-[#64748b] transition-all hover:bg-[#f1f5f9] hover:text-[#1a2332]">
              <ArrowUpRight size={16} />
            </button>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-[#64748b] font-medium">Add to KB</span>
            <input type="checkbox" className="w-3.5 h-3.5 accent-[#2563eb]" />
            <button className="w-8 h-8 flex items-center justify-center bg-[#2563eb] text-white rounded-md transition-colors hover:bg-[#1d4ed8]">
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


function MessageAttachment({ filename, timestamp }) {
  return (
    <div className="flex flex-col border border-[#e2e8f0] rounded-md overflow-hidden w-40">
      <div className="h-14 bg-[#f1f5f9] flex items-center justify-center text-xl">
        📎
      </div>
      <div className="p-1.5 px-2 flex flex-col gap-px">
        <span className="text-[11px] font-semibold text-[#1a2332] truncate">
          {filename}
        </span>
        <span className="text-[10px] text-[#94a3b8]">{timestamp}</span>
      </div>
    </div>
  );
}


function MessageItem({ message }) {
  const senderInitials = message.sender
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <div className="flex gap-3">
      <div className="flex-shrink-0">
        <img
          src={`https://ui-avatars.com/api/?name=${senderInitials}&size=36&background=e8eef4&color=2563eb&rounded=true`}
          alt={message.sender}
          className="w-9 h-9 rounded-full"
        />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-0.5">
          <div className="flex items-center gap-2.5">
            <span className="font-semibold text-[13px] text-[#1a2332]">
              {message.sender}
            </span>
            <span className="text-[11px] text-[#94a3b8]">
              {message.timestamp}
            </span>
          </div>
          <ChevronDown size={14} className="text-[#94a3b8] cursor-pointer" />
        </div>

        {message.recipient && (
          <div className="text-[11px] text-[#94a3b8] mb-2">
            To {message.recipient}
          </div>
        )}

        <p className="text-[13px] text-[#1a2332] leading-relaxed mb-2.5">
          {message.body}
        </p>

        {message.attachments && message.attachments.length > 0 && (
          <div className="flex gap-3 flex-wrap">
            {message.attachments.map((filename, idx) => (
              <MessageAttachment
                key={idx}
                filename={filename}
                timestamp={message.timestamp}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}


export default function SectionThree() {
  const { header, messages } = sectionThreeData;

  return (
    <div className="flex-1 bg-white flex flex-col overflow-y-auto min-w-0">
      <div className="pt-4 pr-5 pb-3 pl-5 border-b border-[#e2e8f0]">
        <h1 className="text-lg font-bold text-[#1a2332] mb-2 leading-tight">
          {header.title}
        </h1>

        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2 text-xs text-[#64748b]">
            <span className="text-xs">🔒</span>
            <span className="text-[#2563eb] font-medium">{header.ticketId}</span>
            <span className="text-[#e2e8f0]">|</span>
            <span className="text-[#94a3b8]">{header.timestamp}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <button className="text-[#64748b] p-1 rounded transition-colors duration-150 hover:bg-[#f1f5f9]">
              <Mail size={16} />
            </button>
            <button className="text-[#64748b] p-1 rounded transition-colors duration-150 hover:bg-[#f1f5f9]">
              <Eye size={16} />
            </button>
            <span className="text-xs text-[#64748b] font-medium">2</span>
            <button className="text-[#64748b] p-1 rounded transition-colors duration-150 hover:bg-[#f1f5f9]">
              <MoreHorizontal size={16} />
            </button>
            <div className="flex ml-1">
              <img
                src="https://ui-avatars.com/api/?name=CK&size=28&background=27ae60&color=fff&rounded=true"
                alt="CK"
                className="w-7 h-7 rounded-full border-2 border-white -ml-1.5 first:ml-0"
              />
              <img
                src="https://ui-avatars.com/api/?name=AH&size=28&background=3b82f6&color=fff&rounded=true"
                alt="AH"
                className="w-7 h-7 rounded-full border-2 border-white -ml-1.5 first:ml-0"
              />
            </div>
          </div>
        </div>
      </div>

      <ReplyComposer />

      <div className="px-5 py-4 flex flex-col gap-5">
        {messages.map((msg, idx) => (
          <MessageItem key={idx} message={msg} />
        ))}
      </div>
    </div>
  );
}