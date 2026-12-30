import { FaInstagram } from "react-icons/fa";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "../../config/site";
import SectionHeading from "../ui/SectionHeading";
import WhatsAppButton from "../ui/WhatsAppButton";

export default function Contact() {
  return (
    <section id="contato" className="py-20 sm:py-28">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-8 px-6 text-center">
        <SectionHeading
          eyebrow="Contato"
          title="Vamos conversar"
          description="Dúvidas, orientações ou interesse em agendar uma avaliação: o contato inicial é feito diretamente pelo WhatsApp ou Instagram."
        />

        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <WhatsAppButton label="Chamar no WhatsApp" />
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-forest px-6 py-3 text-sm font-medium text-forest transition-colors duration-300 hover:bg-forest hover:text-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne"
          >
            <FaInstagram size={18} aria-hidden="true" />
            {INSTAGRAM_HANDLE}
          </a>
        </div>

        <p className="text-sm text-ink-soft">
          Atendimento em processo de estruturação — endereço e horários serão
          divulgados assim que o registro profissional (CRO) for emitido.
        </p>
      </div>
    </section>
  );
}
