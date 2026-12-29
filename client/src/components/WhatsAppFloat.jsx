import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

export default function WhatsAppFloat() {
  const whatsappUrl = "https://wa.me/message/JHEUDATG6V4HO1";
  const android = /Android/i.test(navigator.userAgent);
  const mobile = android || /iPhone|iPad|iPod/i.test(navigator.userAgent)
    || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  // Let Android resolve the short link to either WhatsApp app.
  const appUrl = android
    ? whatsappUrl.replace("https:", "intent:") +
      "#Intent;scheme=https;S.browser_fallback_url=" + encodeURIComponent(whatsappUrl) + ";end"
    : whatsappUrl;
  const [open, setOpen] = useState(false);
  const container = useRef(null);
  const trigger = useRef(null);

  useEffect(() => {
    if (!open) return;
    function dismiss(event) {
      if (!container.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open]);

  function close() {
    setOpen(false);
    trigger.current?.focus();
  }

  return (
    <div
      ref={container}
      className="fixed bottom-5 right-5 z-40"
      onKeyDown={(event) => {
        if (open && event.key === "Escape") close();
      }}
    >
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls="church-chat"
        aria-label="Chat with Christ Followers Church on WhatsApp"
        title="Christ Followers Church"
        onClick={() => setOpen(!open)}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg transition hover:opacity-90"
      >
      <svg
        viewBox="0 0 32 32"
        width="26"
        height="26"
        fill="white"
        aria-hidden="true"
      >
        <path d="M19.11 17.53c-.27-.14-1.6-.79-1.84-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.31.2-.58.07-.27-.14-1.12-.41-2.14-1.31-.79-.7-1.32-1.56-1.47-1.83-.15-.27-.02-.41.12-.55.12-.12.27-.31.41-.47.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.47-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.47h-.52c-.18 0-.47.07-.72.34-.25.27-.95.93-.95 2.27 0 1.34.98 2.64 1.12 2.82.14.18 1.93 2.95 4.67 4.14.65.28 1.15.45 1.54.58.65.21 1.24.18 1.71.11.52-.08 1.6-.66 1.82-1.29.23-.63.23-1.17.16-1.29-.07-.11-.25-.18-.52-.32z" />

        <path d="M26.67 5.33A13.16 13.16 0 0 0 16.01 1C8.83 1 3 6.83 3 14.01c0 2.29.6 4.53 1.74 6.5L3 31l10.79-1.7a12.98 12.98 0 0 0 6.22 1.58h.01c7.18 0 13.01-5.83 13.01-13.01 0-3.48-1.36-6.76-3.36-9.54zM20.01 28.6h-.01c-1.98 0-3.92-.53-5.61-1.53l-.4-.24-6.4 1.01 1.02-6.24-.26-.41a11.3 11.3 0 0 1-1.74-6.02C6.61 8.04 10.62 4 16.01 4c3.03 0 5.88 1.18 8.02 3.33a11.28 11.28 0 0 1 3.32 8.03c0 5.39-4.04 13.24-7.34 13.24z" />
      </svg>
      </button>
      <section
        id="church-chat"
        hidden={!open}
        aria-labelledby="church-chat-title"
        className="absolute bottom-full right-0 mb-3 w-80 max-w-[calc(100vw-2.5rem)] max-h-[calc(100dvh-6rem)] overflow-auto rounded-2xl bg-white shadow-xl ring-1 ring-black/10"
      >
        <div className="flex items-center justify-between bg-[#075E54] py-2 pl-5 pr-2 text-white">
          <h2 id="church-chat-title" className="font-semibold">Christ Followers Church</h2>
          <button type="button" onClick={close} aria-label="Close chat" className="rounded-full p-3 hover:bg-white/15">
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <div className="p-5">
          <p className="mb-4 text-sm text-slate-700">Welcome! How can we help you today?</p>
          <a
            href={appUrl}
            target={mobile ? "_self" : "_blank"}
            rel="noopener noreferrer"
            onClick={android ? undefined : close}
            className="block rounded-full bg-[#087563] px-4 py-3 text-center text-sm font-semibold text-white hover:bg-[#075E54]"
          >
            Start WhatsApp Chat
          </a>
          {android && (
            <a
              href={whatsappUrl}
              className="mt-3 block text-center text-sm text-slate-700 underline"
            >
              Use the standard WhatsApp link
            </a>
          )}
        </div>
      </section>
    </div>
  );
}
