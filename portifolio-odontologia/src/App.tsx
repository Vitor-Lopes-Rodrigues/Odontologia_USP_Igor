import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Sobre from "./pages/Sobre";
import Especialidade from "../src/pages/Especialidade";
import Certificacoes from "./pages/Certificacoes";
import Contato from "./pages/Contato";
import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
    return (
        <div>
            <Header />
            <main className="min-h-screen">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/sobre" element={<Sobre />} />
                    <Route path="/especialidade" element={<Especialidade />} />
                    <Route path="/certificacoes" element={<Certificacoes />} />
                    <Route path="/contato" element={<Contato />} />
                </Routes>
            </main>
            <Footer />
        </div>
    );
}

export default App;
