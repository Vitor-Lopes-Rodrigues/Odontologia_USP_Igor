import { FaCertificate, FaGraduationCap } from 'react-icons/fa';

const certificacoes = [
    {
        titulo: "Curso de Endodontia Avançada",
        ano: 2023,
        descricao: "Aprofundamento em técnicas modernas de tratamento de canal."
    },
    {
        titulo: "Certificação em Radiologia Odontológica",
        ano: 2023,
        descricao: "Capacitação para uso de radiologia aplicada à odontologia."
    },
    {
        titulo: "Palestra sobre Técnicas Modernas em Odontologia",
        ano: 2024,
        descricao: "Atualização profissional com foco em novas tecnologias."
    }
];

export default function Certificacoes() {
    return (
        <main className="container py-5">
            <h1 className="mb-4 fw-bold text-primary">Certificações & Palestras</h1>
            <div className="row row-cols-1 row-cols-md-3 g-4">
                {certificacoes.map(({ titulo, ano, descricao }, idx) => (
                    <div key={idx} className="col">
                        <div className="card h-100 shadow-sm border-0">
                            <div className="card-body">
                                {(idx % 2 === 0) ? (
                                    <FaCertificate size={32} className="mb-3 text-primary" />
                                ) : (
                                    <FaGraduationCap size={32} className="mb-3 text-primary" />
                                )}
                                <h5 className="card-title">{titulo}</h5>
                                <p className="card-text">{descricao} ({ano})</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
}
