import { CALL_LINK, WHATSAPP_LINK } from "@/data/properties";
import { Phone } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

export function MobileCTABar() {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 flex md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      data-ocid="mobile_cta_bar"
    >
      {/* Call */}
      <a
        href={CALL_LINK}
        className="flex-1 flex items-center justify-center gap-2 py-3.5 font-display font-600 text-sm tracking-wide"
        style={{ background: "#1C1C1C", color: "#F8F6F1" }}
        data-ocid="mobile_cta_bar.call_button"
        aria-label="Call Vasundhara Properties"
      >
        <Phone className="w-4 h-4" aria-hidden="true" />
        Call Now
      </a>

      {/* WhatsApp */}
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex items-center justify-center gap-2 py-3.5 font-display font-600 text-sm tracking-wide"
        style={{
          background: "linear-gradient(135deg, #C9A227, #E5C76B)",
          color: "#1C1C1C",
        }}
        data-ocid="mobile_cta_bar.whatsapp_button"
        aria-label="WhatsApp Vasundhara Properties"
      >
        <SiWhatsapp className="w-4 h-4" aria-hidden="true" />
        WhatsApp
      </a>
    </div>
  );
}
