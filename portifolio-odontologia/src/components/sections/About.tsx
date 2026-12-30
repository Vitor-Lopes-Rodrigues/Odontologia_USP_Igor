import igorFousp from "../../assets/igor-fousp.webp";
import { certifications } from "../../data/certifications";
import SectionHeading from "../ui/SectionHeading";

export default function About() {
  return (
    <section id="sobre" className="py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
        <div
          className="order-2 md:order-1 relative mx-auto w-full max-w-md"
          data-aos="fade-right"
        >
          <img
            src={igorFousp}
            alt="Igor em atividade clínica supervisionada na Faculdade de Odontologia da USP"
            className="w-full rounded-2xl object-cover shadow-lg"
          />
        </div>

        <div
          className="order-1 md:order-2 flex flex-col gap-6"
          data-aos="fade-left"
        >
          <SectionHeading
            eyebrow="Sobre"
            title="Trajetória e formação"
            align="left"
          />
          <p className="text-ink-soft leading-relaxed">
            Formado em Odontologia pela Universidade de São Paulo (USP), com
            registro no CRO em processo de emissão. Ao longo da graduação,
            participou de atividades clínicas supervisionadas, palestras e
            cursos voltados ao aprimoramento técnico e ao cuidado humanizado
            dos pacientes.
          </p>
          <p className="text-ink-soft leading-relaxed">
            Tem como foco de interesse a Endodontia, área dedicada à
            preservação de dentes comprometidos. Acredita que a odontologia
            une técnica e ciência ao cuidado com as pessoas, e busca construir
            uma prática pautada pela comunicação transparente, pelo
            planejamento cuidadoso e pelo respeito ao tempo de cada paciente.
          </p>

          <div className="mt-2 border-t border-champagne/30 pt-6">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-champagne">
              Formação complementar
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              {certifications.map(({ title, year, icon: Icon }) => (
                <li key={title} className="flex items-start gap-3">
                  <Icon
                    size={16}
                    className="mt-1 shrink-0 text-forest"
                    aria-hidden="true"
                  />
                  <span className="text-sm text-ink-soft">
                    {title}{" "}
                    <span className="text-ink-soft/70">({year})</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
