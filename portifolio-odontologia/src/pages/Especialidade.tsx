import { FaTooth } from 'react-icons/fa';

export default function Especialidade() {
    return (
        <main className="container py-5">
            <h1 className="mb-4 fw-bold text-primary">Especialidade</h1>
            <div className="d-flex align-items-center gap-4">
                <FaTooth size={64} className="text-primary" />
                <div>
                    <h2>Endodontia</h2>
                    <p>
                        Especialidade focada no tratamento dos canais radiculares, essencial para salvar dentes comprometidos.
                        Igor escolheu essa área por acreditar que pode transformar vidas com tratamentos modernos e eficazes.
                    </p>
                </div>
            </div>
        </main>
    );
}
