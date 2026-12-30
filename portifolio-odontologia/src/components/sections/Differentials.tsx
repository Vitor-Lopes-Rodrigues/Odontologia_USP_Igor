import {
  FaCommentDots,
  FaHandHoldingHeart,
  FaHeartbeat,
  FaClipboardList,
  FaUserCheck,
} from "react-icons/fa";
import SectionHeading from "../ui/SectionHeading";

const principles = [
  {
    title: "Atendimento humanizado",
    description:
      "Cada paciente é ouvido com atenção, antes de qualquer conduta clínica.",
    icon: FaHandHoldingHeart,
  },
  {
    title: "Atenção individualizada",
    description:
      "Nenhum caso é tratado de forma padronizada — o plano considera a realidade de cada pessoa.",
    icon: FaUserCheck,
  },
  {
    title: "Comunicação transparente",
    description:
      "Explicações claras sobre diagnóstico e possibilidades de tratamento, sem termos técnicos desnecessários.",
    icon: FaCommentDots,
  },
  {
    title: "Planejamento e cuidado",
    description:
      "Decisões clínicas pautadas por avaliação criteriosa e planejamento, não por pressa.",
    icon: FaClipboardList,
  },
  {
    title: "Compromisso com a saúde bucal",
    description:
      "Foco na saúde a longo prazo do paciente, e não apenas na resolução pontual de um sintoma.",
    icon: FaHeartbeat,
  },
];

export default function Differentials() {
  return (
    <section id="diferenciais" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Compromisso"
          title="Princípios do atendimento"
        />

        <div className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {principles.map(({ title, description, icon: Icon }, index) => (
            <div
              key={title}
              className="flex gap-4"
              data-aos="fade-up"
              data-aos-delay={index * 80}
            >
              <Icon
                size={24}
                className="mt-1 shrink-0 text-champagne"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-display text-lg text-forest">{title}</h3>
                <p className="mt-1 text-sm text-ink-soft leading-relaxed">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
