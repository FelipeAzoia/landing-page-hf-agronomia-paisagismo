import { FileText, Scissors, FlaskConical, Bug, Sprout, Trees } from "lucide-react";

const services = [
  {
    icon: FileText,
    title: "Laudos Técnicos",
    description:
      "Laudos para supressão e poda de árvores com documentação completa, atendendo todas as exigências legais e ambientais dos órgãos competentes.",
  },
  {
    icon: Scissors,
    title: "Poda e Supressão",
    description:
      "Execução de poda e supressão de árvores com equipe especializada, equipamentos de segurança e técnicas que preservam a saúde vegetal.",
  },
  {
    icon: FlaskConical,
    title: "Tratamento Fitossanitário",
    description:
      "Diagnóstico e tratamento de doenças e pragas em árvores e plantas, com produtos registrados e aplicação técnica monitorada.",
  },
  {
    icon: Bug,
    title: "Controle de Pragas",
    description:
      "Manejo integrado de pragas urbanas e rurais, com métodos preventivos e curativos que respeitam o equilíbrio do ecossistema.",
  },
  {
    icon: Sprout,
    title: "Consultoria Agronômica",
    description:
      "Consultoria técnica especializada para empresas, condomínios e produtores, abrangendo manejo de solo, nutrição vegetal e planejamento agrícola.",
  },
  {
    icon: Trees,
    title: "Paisagismo",
    description:
      "Projetos paisagísticos residenciais e corporativos que aliam estética, funcionalidade e sustentabilidade, do conceito à execução completa.",
  },
];

export default function Services() {
  return (
    <section id="servicos" className="px-8 md:px-16 py-24 bg-green-dark/[0.03]">
      <p className="text-green-medium text-sm font-semibold tracking-wider mb-4">
        O QUE FAZEMOS
      </p>
      <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-12 max-w-2xl">
        Soluções completas em <em className="italic font-normal">agronomia e paisagismo</em>
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {services.map((service, i) => {
          const Icon = service.icon;
          return (
            <div
              key={i}
              className="bg-white rounded-xl p-8 hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 flex items-center justify-center bg-green-light/20 rounded-lg mb-5">
                <Icon className="w-6 h-6 text-green-medium" strokeWidth={1.75} />
              </div>
              <h3 className="font-serif text-lg mb-3">{service.title}</h3>
              <p className="text-sm text-green-dark/70 leading-relaxed">
                {service.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}