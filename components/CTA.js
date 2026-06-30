import Image from "next/image";

export default function CTA() {
  const whatsappNumber = "5511976748573"; 
  const whatsappMessage = "Olá! Gostaria de solicitar um orçamento para serviços de agronomia e paisagismo.";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <section id="orcamento" className="min-h-screen grid md:grid-cols-2">
      <div className="relative h-80 md:h-auto">
        <Image
          src="/cta-garden.jpg"
          alt="Jardim transformado pela HF Agronomia & Paisagismo"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <h2 className="absolute bottom-8 left-8 right-8 font-serif text-3xl text-white leading-tight">
          Pronto para <em className="italic font-normal">transformar</em> seu espaço?
        </h2>
      </div>

      <div className="flex flex-col items-center justify-center text-center px-8 py-16 md:py-0">
        <h3 className="font-serif text-4xl md:text-5xl mb-6 max-w-lg leading-tight">
          Solicite seu <em className="italic font-normal">orçamento</em> sem compromisso
        </h3>
        <p className="text-green-dark/70 max-w-md mb-10 leading-relaxed text-lg">
          Conte para nós qual é a sua necessidade. Nossa equipe técnica avalia seu caso e
          retorna com uma proposta personalizada, rápida e transparente.
        </p>
        
        <a  
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-green-light text-green-dark px-8 py-4 rounded-full font-semibold text-lg hover:bg-green-dark hover:text-white transition"
        >
          Fale Conosco no WhatsApp
        </a>
        <p className="text-sm text-green-dark/50 mt-4">Resposta em até 24 horas úteis</p>
      </div>
    </section>
  );
}