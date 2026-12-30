import { PROFESSIONAL_NAME } from "../../config/site";

export default function Footer() {
  return (
    <footer className="bg-forest text-cream/80">
      <div className="mx-auto max-w-6xl px-6 py-8 text-center text-sm">
        <p>
          © {new Date().getFullYear()} {PROFESSIONAL_NAME}. Todos os direitos
          reservados.
        </p>
      </div>
    </footer>
  );
}
