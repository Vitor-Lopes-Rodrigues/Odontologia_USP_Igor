import SectionHeading from "../ui/SectionHeading";

const steps = [
  {
    title: "Primeiro contato",
    description: "Conversa inicial para entender a necessidade do paciente.",
  },
  {
    title: "Avaliação inicial",
    description: "Exame clínico e, quando necessário, análise de imagem.",
  },
  {
    title: "Planejamento do tratamento",
    description: "Apresentação clara das possibilidades e do plano proposto.",
  },
  {
    title: "Acompanhamento",
    description: "Retorno e atenção contínua ao longo do tratamento.",
  },
];

export default function PatientJourney() {
  return (
    <section className="bg-sand/50 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Experiência do paciente"
          title="Como funciona o atendimento"
        />

        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ title, description }, index) => (
            <li
              key={title}
              className="flex flex-col gap-3"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <span className="font-display text-3xl text-champagne">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display text-lg text-forest">{title}</h3>
              <p className="text-sm text-ink-soft leading-relaxed">
                {description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
