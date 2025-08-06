import IgorOdonto1 from '../assets/IgorOdonto1.jpg';

export default function Sobre() {
    return (
        <main>
            {/* Hero com imagem */}
            <section
                style={{
                    backgroundImage: `url(${IgorOdonto1})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    height: '40vh',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    paddingLeft: '2rem',
                }}
            >
                <h1 className="display-4 fw-bold">Sobre o Igor</h1>
            </section>

            <section id="sobre" className="container py-5">
                <h2 className="fw-bold mb-4 text-primary">Quem é o Igor?</h2>
                <p>
                    Igor Lopes Rodrigues é estudante de Odontologia na Universidade de São Paulo (USP).
                    Com previsão de formatura em 1 ano e meio, já escolheu sua especialidade: implantodontia.
                    Desde cedo demonstra paixão pela área da saúde, tendo participado de palestras, congressos
                    e projetos acadêmicos voltados ao cuidado humanizado e técnico.
                </p>

                <p>
                    É uma pessoa dedicada, que alia conhecimento técnico à empatia no atendimento aos pacientes.
                </p>
            </section>
        </main>
    );
}
