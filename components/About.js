import Image from "next/image";

export default function About() {
    return (
    <section id="sobre" className="min-h-screen px-8 md:px-16 py-24 grid md:grid-cols-2 gap-16 items-center">
      <div>
        <p className="text-green-medium text-sm font-semibold tracking-wider mb-4">
          QUEM SOMOS
        </p>
        <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-6">
          Confiança construída{" "}
          <em className="italic font-normal">ao longo de duas décadas</em>
        </h2>
        <p className="text-green-dark/80 leading-relaxed mb-10">
          A <strong>HF Agronomia & Paisagismo</strong> nasceu da paixão pelo verde e do
          compromisso com a excelência técnica. Atuamos há mais de 20 anos na Grande São
          Paulo, interior e litoral paulista, atendendo empresas, condomínios e pessoas
          físicas com soluções completas em agronomia e paisagismo. Nossa equipe é formada
          por engenheiros agrônomos, técnicos especializados e paisagistas que unem
          conhecimento científico e sensibilidade estética em cada projeto.
        </p>

        <div className="flex gap-10 mb-10">
          <div>
            <p className="font-serif text-3xl text-green-light font-semibold">20+</p>
            <p className="text-sm text-green-dark/70">Anos de experiência</p>
          </div>
          <div>
            <p className="font-serif text-3xl text-green-light font-semibold">3.000+</p>
            <p className="text-sm text-green-dark/70">Projetos executados</p>
          </div>
          <div>
            <p className="font-serif text-3xl text-green-light font-semibold">800+</p>
            <p className="text-sm text-green-dark/70">Clientes atendidos</p>
          </div>
        </div>

        
        <a
          href="#servicos"
          className="inline-block bg-green-dark text-white px-6 py-3 rounded-full font-semibold hover:bg-green-medium transition"
        >
          Conheça nossos serviços →
        </a>
      </div>

      <div className="relative rounded-2xl overflow-hidden h-[480px]">
        <Image
          src="/team-photo.jpg"
          alt="Equipe HF Agronomia & Paisagismo em São Paulo"
          fill
          className="object-cover"
        />
        <span className="absolute top-4 left-4 bg-white/90 text-green-dark text-xs font-medium px-3 py-1 rounded-full">
          São Paulo — SP
        </span>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent text-white p-5">
          <p className="font-semibold text-sm">Consultoria Agronômica</p>
          <p className="text-xs text-white/80">Laudo Técnico Especializado</p>
        </div>
      </div>
    </section >
  );
}