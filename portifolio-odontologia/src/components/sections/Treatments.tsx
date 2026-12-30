import { focusArea, treatments } from "../../data/treatments";
import SectionHeading from "../ui/SectionHeading";

export default function Treatments() {
  return (
    <section id="tratamentos" className="bg-sand/50 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Área de foco"
          title={focusArea}
          description={`Enquanto o registro profissional está em processo de emissão, estas são as áreas de estudo e interesse dentro da ${focusArea} que orientam a formação contínua.`}
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {treatments.map(({ title, description, icon: Icon }, index) => (
            <div
              key={title}
              className="flex flex-col gap-4 rounded-2xl bg-cream p-6 shadow-sm transition-shadow duration-300 hover:shadow-md"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <Icon size={28} className="text-champagne" aria-hidden="true" />
              <h3 className="font-display text-lg text-forest">{title}</h3>
              <p className="text-sm text-ink-soft leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
