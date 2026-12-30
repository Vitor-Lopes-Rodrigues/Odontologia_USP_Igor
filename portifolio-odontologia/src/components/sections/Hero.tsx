import igorPerfil from "../../assets/igor-perfil.webp";
import { PROFESSIONAL_NAME, PROFESSIONAL_TITLE } from "../../config/site";
import WhatsAppButton from "../ui/WhatsAppButton";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="flex min-h-screen items-center bg-gradient-to-b from-sand/60 to-cream pt-28 pb-16"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
        <div className="flex flex-col gap-6" data-aos="fade-up">
          <span className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-champagne">
            {PROFESSIONAL_TITLE}
          </span>
          <h1 className="font-display text-4xl font-medium leading-tight text-forest sm:text-5xl">
            {PROFESSIONAL_NAME}
          </h1>
          <p className="font-display text-xl italic text-ink">
            Cuidado odontológico com atenção, técnica e humanidade.
          </p>
          <p className="max-w-lg text-ink-soft leading-relaxed">
            Formado em Odontologia pela Universidade de São Paulo, com foco em
            Endodontia. Em processo de registro no CRO, dedicado a construir
            uma prática orientada pela escuta, pelo cuidado individualizado e
            pela atenção aos detalhes.
          </p>
          <div>
            <WhatsAppButton label="Agendar uma conversa" />
          </div>
        </div>

        <div
          className="relative mx-auto w-full max-w-sm"
          data-aos="fade-left"
        >
          <div className="absolute -inset-3 rounded-[2rem] border border-champagne/60" />
          <img
            src={igorPerfil}
            alt={`Retrato de ${PROFESSIONAL_NAME}`}
            className="relative w-full rounded-[2rem] object-cover shadow-xl"
            width={900}
            height={900}
          />
        </div>
      </div>
    </section>
  );
}
