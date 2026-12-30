import { FaCertificate, FaGraduationCap } from "react-icons/fa";
import type { IconType } from "react-icons";

export interface Certification {
  title: string;
  year: number;
  description: string;
  icon: IconType;
}

export const certifications: Certification[] = [
  {
    title: "Curso de Endodontia Avançada",
    year: 2023,
    description: "Aprofundamento em técnicas modernas de tratamento de canal.",
    icon: FaCertificate,
  },
  {
    title: "Certificação em Radiologia Odontológica",
    year: 2023,
    description: "Capacitação para uso de radiologia aplicada à odontologia.",
    icon: FaGraduationCap,
  },
  {
    title: "Palestra sobre Técnicas Modernas em Odontologia",
    year: 2024,
    description: "Atualização profissional com foco em novas tecnologias.",
    icon: FaCertificate,
  },
];
