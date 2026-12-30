import { FaTooth, FaSyringe, FaNotesMedical, FaMicroscope } from "react-icons/fa";
import type { IconType } from "react-icons";

export interface Treatment {
  title: string;
  description: string;
  icon: IconType;
}

export const focusArea = "Endodontia";

export const treatments: Treatment[] = [
  {
    title: "Tratamento de Canal",
    description:
      "Procedimento voltado à preservação de dentes com comprometimento da polpa, buscando devolver função e saúde ao elemento dental.",
    icon: FaTooth,
  },
  {
    title: "Retratamento Endodôntico",
    description:
      "Nova abordagem de canais já tratados anteriormente, quando há necessidade de reavaliação do caso.",
    icon: FaSyringe,
  },
  {
    title: "Urgência Endodôntica",
    description:
      "Avaliação de quadros de dor de origem pulpar, com foco em diagnóstico cuidadoso antes de qualquer conduta.",
    icon: FaNotesMedical,
  },
  {
    title: "Diagnóstico e Planejamento",
    description:
      "Análise clínica e de imagem para planejamento criterioso do tratamento mais adequado a cada caso.",
    icon: FaMicroscope,
  },
];
