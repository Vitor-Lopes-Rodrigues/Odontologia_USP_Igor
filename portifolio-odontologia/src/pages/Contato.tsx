import 'aos/dist/aos.css';
// @ts-ignore
import AOS from 'aos';
import { useEffect } from 'react';
import './Contato.css';
import bgImage from '../assets/bg-contato.jpg';

export default function Contato() {
    useEffect(() => {
        AOS.init({ duration: 1000 });
    }, []);

    return (
        <div
            className="contato-page d-flex align-items-center justify-content-center"
            style={{
                backgroundImage: `url(${bgImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                minHeight: '100vh',
                padding: '3rem 1rem',
                position: 'relative',
            }}
        >
            {/* Overlay escuro para contraste */}
            <div className="overlay"></div>

            <main
                className="container bg-white rounded-4 shadow p-5 position-relative"
                style={{ maxWidth: '600px', zIndex: 1 }}
                data-aos="fade-up"
            >
                <h1 className="mb-4 fw-bold text-primary text-center">Entre em Contato</h1>

                <p className="text-center mb-4">Quer falar com o Igor? Use os canais abaixo ou envie uma mensagem.</p>

                <ul className="list-unstyled fs-5 mb-4">
                    <li><strong>Email:</strong> igor.exemplo@email.com</li>
                    <li><strong>Telefone:</strong> (11) 99999-9999</li>
                    <li><strong>LinkedIn:</strong> <a href="https://linkedin.com/in/Igor" target="_blank" rel="noreferrer">linkedin.com/in/Igor</a></li>
                </ul>

                <form onSubmit={e => e.preventDefault()}>
                    <div className="mb-3">
                        <label htmlFor="nome" className="form-label">Nome</label>
                        <input type="text" id="nome" className="form-control shadow-sm" placeholder="Seu nome" required />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="email" className="form-label">Email</label>
                        <input type="email" id="email" className="form-control shadow-sm" placeholder="seu@email.com" required />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="mensagem" className="form-label">Mensagem</label>
                        <textarea id="mensagem" className="form-control shadow-sm" rows={4} placeholder="Escreva sua mensagem..." required></textarea>
                    </div>
                    <div className="text-center">
                        <button type="submit" className="btn btn-primary px-4 py-2 shadow-sm">Enviar</button>
                    </div>
                </form>
            </main>
        </div>
    );
}
