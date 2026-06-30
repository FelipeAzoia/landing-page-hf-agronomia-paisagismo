import Image from "next/image";
import { FaInstagram, FaFacebook, FaLinkedin } from "react-icons/fa";
import { MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative mx-4 md:mx-8 mt-4 md:mt-8 mb-4 md:mb-8 rounded-3xl bg-black overflow-hidden">
      <span className="pointer-events-none select-none absolute bottom-10 left-0 right-0 text-center text-[3rem] md:text-[5.5rem] font-serif font-bold text-white/5 leading-none whitespace-nowrap">
        HF Agronomia & Paisagismo
      </span>
      
      <div className="relative grid md:grid-cols-4 gap-10 px-8 md:px-12 pt-16 pb-10">
        <div>
          <Image
            src="/logo.png"
            alt="Humberto Ferracioli - Agronomia & Paisagismo"
            width={240}
            height={54}
            className="h-14 w-auto mb-5"
          />
          <p className="text-white/60 text-base leading-relaxed max-w-xs">
            Excelência em agronomia e paisagismo há mais de 20 anos.
          </p>
        </div>

        <div>
          <p className="text-white font-semibold mb-4">Navegação</p>
          <ul className="space-y-3 text-sm text-white/60">
            <li><a href="#servicos" className="hover:text-green-light transition">Serviços</a></li>
            <li><a href="#portfolio" className="hover:text-green-light transition">Portfólio</a></li>
            <li><a href="#sobre" className="hover:text-green-light transition">Sobre Nós</a></li>
            <li><a href="#depoimentos" className="hover:text-green-light transition">Depoimentos</a></li>
            <li><a href="#orcamento" className="hover:text-green-light transition">Orçamento</a></li>
          </ul>
        </div>

        <div>
          <p className="text-white font-semibold mb-4">Redes Sociais</p>
          <ul className="space-y-3 text-sm text-white/60">
            <li>
              <a href="#" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-green-light transition">
                <FaInstagram className="w-4 h-4" /> Instagram
              </a>
            </li>
            <li>
              <a href="#" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-green-light transition">
                <FaFacebook className="w-4 h-4" /> Facebook
              </a>
            </li>
            <li>
              <a href="#" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-green-light transition">
                <FaLinkedin className="w-4 h-4" /> LinkedIn
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-white font-semibold mb-4">Contato</p>
          <p className="text-sm text-white/60 leading-relaxed mb-3">
            Atendemos em toda a Grande São Paulo, interior e litoral paulista.
          </p>
          
          <a
            href="https://wa.me/5511976748573"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-green-light font-medium hover:text-white transition"
          >
            <MessageCircle className="w-4 h-4" /> (11) 97674-8573
          </a>
        </div>
      </div>

      <div className="relative border-t border-white/10 px-8 md:px-12 py-6 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-white/40">
        <p>© 2026 HF Agronomia & Paisagismo. Todos os direitos reservados.</p>
        <p>CNPJ: 00.000.000/0001-00</p>
      </div>
    </footer>
  );
}