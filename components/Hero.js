import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center px-8 md:px-16">
      <Image
        src="/hero-tree.jpg"
        alt="Árvore ao pôr do sol"
        fill
        priority
        className="object-cover -z-10"
      />
      <div className="absolute inset-0 bg-black/40 -z-10" />

      <div className="max-w-xl text-white">
        <p className="text-green-light text-sm font-semibold tracking-wider mb-4">
          HÁ MAIS DE 20 ANOS CUIDANDO DO VERDE
        </p>
        <h1 className="font-serif text-5xl md:text-6xl leading-tight mb-6">
          Agronomia e paisagismo{" "}
          <em className="italic font-normal">com excelência técnica</em>
        </h1>
        <p className="text-white/80 mb-8 leading-relaxed">
          Soluções completas em agronomia e paisagismo, com atuação em laudos técnicos, poda e
          supressão de árvores, tratamento fitossanitário, controle de pragas e doenças,
          consultoria agronômica e projetos paisagísticos. Atendimento em toda a Grande São
          Paulo, interior e litoral paulista.
        </p>
        <div className="flex flex-wrap gap-4">
          
        <a  
            href="#orcamento"
            className="bg-green-light text-green-dark px-6 py-3 rounded-full font-semibold hover:bg-white transition"
          >
            Solicitar Orçamento
          </a>
          
        <a
          href="#servicos"
          className="border border-white text-white px-6 py-3 rounded-full font-semibold hover:bg-white hover:text-green-dark transition"
        >
          Nossos Serviços ↓
        </a>
      </div>
      </div>
    </section>
  );
}