import { FaWhatsapp } from "react-icons/fa";
import Button from "./Button";
import { WHATSAPP_URL } from "../../config/site";

interface WhatsAppButtonProps {
  variant?: "primary" | "outline";
  className?: string;
  label?: string;
}

export default function WhatsAppButton({
  variant = "primary",
  className = "",
  label = "Falar no WhatsApp",
}: WhatsAppButtonProps) {
  return (
    <Button
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      variant={variant}
      className={className}
      aria-label={label}
    >
      <FaWhatsapp aria-hidden="true" size={18} />
      {label}
    </Button>
  );
}
