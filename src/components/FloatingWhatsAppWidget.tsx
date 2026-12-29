import React, { useState } from 'react';
import { Send, X } from 'lucide-react';
import { openTelegramApp, openWhatsAppApp } from '../utils/deepLinks';

const QUICK_PROMPTS = [
  'Request BenardFX Bot Access',
  'View Verified Track Record',
  'Capital / Prop Allocation',
];

type ActiveChannel = 'whatsapp' | 'telegram' | null;

const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={`${className} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.17-3.12.82.83-3.04-.2-.32a8.188 8.188 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24M8.53 7.33c-.16 0-.43.06-.66.31-.22.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.13.17 1.75 2.67 4.24 3.74.59.26 1.06.41 1.42.53.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.1-.22-.16-.47-.29-.25-.12-1.47-.73-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.98-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43z" />
  </svg>
);

const TelegramIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={`${className} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
  </svg>
);

export const FloatingWhatsAppWidget: React.FC = () => {
  const [activeChannel, setActiveChannel] = useState<ActiveChannel>(null);
  const [message, setMessage] = useState(
    "Hi Benard, I'd like to inquire about the BenardFX Trading Bot & Portfolio."
  );

  const toggleChannel = (channel: Exclude<ActiveChannel, null>) => {
    setActiveChannel((prev) => (prev === channel ? null : channel));
  };

  const handleSend = (e: React.FormEvent, channel: Exclude<ActiveChannel, null>) => {
    e.preventDefault();
    const text = message.trim() || 'Hi Benny, I would like to connect.';
    if (channel === 'telegram') {
      openTelegramApp(text);
    } else {
      openWhatsAppApp(text);
    }
    setActiveChannel(null);
  };

  const renderComposeBox = (channel: Exclude<ActiveChannel, null>) => {
    const isTelegram = channel === 'telegram';
    return (
      <div className="w-[310px] sm:w-[340px] bg-white rounded-3xl shadow-[0_24px_60px_-15px_rgba(15,23,42,0.35)] border border-slate-200 overflow-hidden">
        <div
          className={`px-5 py-4 flex items-center justify-between text-white ${
            isTelegram ? 'bg-[#1D8CC2]' : 'bg-[#075E54]'
          }`}
        >
          <div className="flex items-center gap-3">
            <span
              className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                isTelegram ? 'bg-white text-[#229ED9]' : 'bg-[#25D366] text-slate-950'
              }`}
            >
              {isTelegram ? (
                <TelegramIcon className="w-5 h-5" />
              ) : (
                <WhatsAppIcon className="w-5 h-5" />
              )}
            </span>
            <div>
              <p className="text-sm font-bold leading-tight">
                {isTelegram ? 'BenardFX Telegram' : 'BenardFX WhatsApp'}
              </p>
              <p className="text-[11px] text-white/85 flex items-center gap-1.5 mt-0.5">
                <span
                  className={`w-2 h-2 rounded-full ${
                    isTelegram ? 'bg-sky-200' : 'bg-[#25D366]'
                  }`}
                />
                Online • Direct Desk
              </p>
            </div>
          </div>

          <button
            onClick={() => setActiveChannel(null)}
            aria-label="Close message box"
            className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={(e) => handleSend(e, channel)} className="p-4 space-y-3 bg-[#F0F2F5]">
          <div className="flex flex-wrap gap-1.5">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => setMessage(`Hi Benard, I'd like to inquire about: ${prompt}.`)}
                className="px-2.5 py-1 rounded-full bg-white hover:bg-slate-100 border border-slate-200 text-[10px] font-semibold text-slate-700 transition-colors cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>

          <textarea
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={`Write your message for ${isTelegram ? 'Telegram' : 'WhatsApp'}...`}
            className="w-full rounded-2xl bg-white border border-slate-200 p-3 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-slate-900 resize-none"
          />

          <button
            type="submit"
            className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer ${
              isTelegram
                ? 'bg-[#229ED9] hover:bg-[#1D8CC2] text-white'
                : 'bg-[#25D366] hover:bg-[#20BD5A] text-slate-950'
            }`}
          >
            <Send className="w-3.5 h-3.5" />
            {isTelegram ? 'Send on Telegram' : 'Send on WhatsApp'}
          </button>
        </form>
      </div>
    );
  };

  return (
    <>
      {/* Bottom-Left Floating Telegram */}
      <div className="fixed bottom-5 left-5 sm:bottom-7 sm:left-7 z-50 flex flex-col items-start gap-3">
        {activeChannel === 'telegram' && renderComposeBox('telegram')}
        <button
          onClick={() => toggleChannel('telegram')}
          aria-label="Open Telegram message box"
          className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#229ED9] hover:bg-[#1D8CC2] text-white shadow-[0_12px_30px_-5px_rgba(34,158,217,0.65)] flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
        >
          {activeChannel === 'telegram' ? (
            <X className="w-6 h-6" />
          ) : (
            <TelegramIcon className="w-7 h-7" />
          )}
        </button>
      </div>

      {/* Bottom-Right Floating WhatsApp */}
      <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-50 flex flex-col items-end gap-3">
        {activeChannel === 'whatsapp' && renderComposeBox('whatsapp')}
        <button
          onClick={() => toggleChannel('whatsapp')}
          aria-label="Open WhatsApp message box"
          className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-slate-950 shadow-[0_12px_30px_-5px_rgba(37,211,102,0.65)] flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
        >
          {activeChannel === 'whatsapp' ? (
            <X className="w-6 h-6" />
          ) : (
            <WhatsAppIcon className="w-7 h-7" />
          )}
        </button>
      </div>
    </>
  );
};
