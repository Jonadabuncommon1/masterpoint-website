import { whatsappLink } from "@/lib/whatsapp";

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappLink("Hello Masterpoint, I would like to make an enquiry.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="animate-whatsapp-pulse fixed bottom-5 right-5 z-40 flex size-[60px] items-center justify-center rounded-full shadow-lg transition-transform hover:scale-110 active:scale-95 sm:bottom-8 sm:right-8 sm:size-[76px]"
    >
      <img
        src="/images/figma/imgLogosWhatsappIcon1.svg"
        alt="Chat on WhatsApp"
        className="size-full"
      />
    </a>
  );
}
