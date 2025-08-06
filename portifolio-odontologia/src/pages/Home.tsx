import { useEffect } from 'react';
import { FaTooth, FaGraduationCap, FaCertificate } from 'react-icons/fa';
// @ts-ignore
import AOS from 'aos';
import 'aos/dist/aos.css';
import IgorOdonto from '../assets/IgorOdonto1.jpg';
import IgorPerfil from '../assets/Igor.png';


export default function Home() {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true
        });
    }, []);

    return (
        <main>

            <section
                style={{
                    position: 'relative',
                    height: '60vh',
                    backgroundImage: `url(${IgorOdonto})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            >
                <div
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: 'rgba(0, 0, 0, 0.5)',
                        backdropFilter: 'blur(6px)',
                        WebkitBackdropFilter: 'blur(6px)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        padding: '2rem',
                        textAlign: 'center',
                    }}
                >
                    <div data-aos="zoom-in">
                        <h1 className="display-4 fw-bold">
                            Conheça o Igor, futuro dentista da USP
                        </h1>
                        <p className="lead">
                            Apaixonado por odontologia, em sua jornada para se tornar especialista em Endodontia.
                        </p>
                    </div>
                </div>
            </section>

            {/* Sobre */}
            <section className="container py-5">
                <h2 className="fw-bold mb-4 text-primary" data-aos="fade-up">Sobre ele</h2>
                <div className="row align-items-center">
                    <div className="col-md-5" data-aos="fade-right">
                        <img
                            src={IgorPerfil}
                            alt="Foto do Igor"
                            className="img-fluid rounded shadow"
                        />
                    </div>
                    <div className="col-md-7" data-aos="fade-left">
                        <p>
                            Igor está cursando odontologia na USP, faltando 1 ano e 6 meses para se formar. Desde o começo da faculdade,
                            ele se destacou por sua dedicação e interesse em técnicas modernas de tratamento dentário. Já escolheu sua especialidade:
                            <strong> Endodontia</strong>.
                        </p>
                        <p>
                            Além disso, Igor participou de várias palestras e cursos que o ajudaram a aprimorar suas habilidades clínicas e teóricas.
                            Ele acredita que a odontologia é uma arte que une ciência e cuidado com as pessoas.
                        </p>
                    </div>
                </div>
            </section>

            {/* Especialidade */}
            <section className="bg-light py-5">
                <div className="container text-center">
                    <h2 className="fw-bold mb-4 text-primary" data-aos="fade-up">Especialidade</h2>
                    <div data-aos="zoom-in">
                        <FaTooth size={48} className="mb-3 text-primary" />
                        <p className="lead mx-auto" style={{ maxWidth: '900px' }}>
                            A Endodontia é a especialidade focada no tratamento dos canais radiculares, tratando e salvando dentes comprometidos.
                            Igor é apaixonado por essa área e está sempre buscando as técnicas mais modernas para garantir saúde e conforto aos seus pacientes.
                        </p>
                    </div>
                </div>
            </section>

            <section className="container py-5">
                <h2 className="fw-bold mb-4 text-primary" data-aos="fade-up">Certificações & Palestras</h2>
                <div className="row row-cols-1 row-cols-md-3 g-4">
                    <div className="col" data-aos="zoom-in" data-aos-delay="100">
                        <div className="card h-100 shadow-sm border-0 card-hover">
                            <div className="card-body text-center">
                                <FaCertificate size={32} className="mb-3 text-primary" />
                                <h5 className="card-title">Curso de Endodontia Avançada</h5>
                                <p className="card-text">Aprofundamento em técnicas modernas de tratamento de canal. (2023)</p>
                            </div>
                        </div>
                    </div>

                    <div className="col" data-aos="zoom-in" data-aos-delay="200">
                        <div className="card h-100 shadow-sm border-0 card-hover">
                            <div className="card-body text-center">
                                <FaGraduationCap size={32} className="mb-3 text-primary" />
                                <h5 className="card-title">Palestra Técnicas Modernas</h5>
                                <p className="card-text">Atualização profissional com foco em novas tecnologias odontológicas. (2024)</p>
                            </div>
                        </div>
                    </div>

                    <div className="col" data-aos="zoom-in" data-aos-delay="300">
                        <div className="card h-100 shadow-sm border-0 card-hover">
                            <div className="card-body text-center">
                                <FaCertificate size={32} className="mb-3 text-primary" />
                                <h5 className="card-title">Certificação em Radiologia</h5>
                                <p className="card-text">Capacitação para uso de radiologia aplicada à odontologia. (2023)</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
