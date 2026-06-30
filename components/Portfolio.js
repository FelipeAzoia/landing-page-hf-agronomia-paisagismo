import Image from "next/image";

const projects = [
  { tag: "Supressão", title: "Supressão Residencial", subtitle: "Condomínio Parque das Flores", image: "/portfolio-1.jpg" },
  { tag: "Paisagismo", title: "Paisagismo Corporativo", subtitle: "Edifício Torres do Vale", image: "/portfolio-2.jpg" },
  { tag: "Laudo", title: "Laudo Técnico Ambiental", subtitle: "Rodovia SP-270 — Trecho Oeste", image: "/portfolio-3.jpg" },
  { tag: "Poda", title: "Poda de Grande Porte", subtitle: "Praça Central — São Bernardo", image: "/portfolio-4.jpg" },
  { tag: "Fitossanitário", title: "Tratamento Fitossanitário", subtitle: "Indústria Soluções Químicas Ltda", image: "/portfolio-5.jpg" },
  { tag: "Consultoria", title: "Consultoria Agronômica", subtitle: "Fazenda Experimental — Mogi das Cruzes", image: "/portfolio-6.jpg" },
  { tag: "Paisagismo", title: "Jardinagem Condominial", subtitle: "Residencial Villa Verde", image: "/portfolio-7.jpg" },
  { tag: "Fitossanitário", title: "Controle de Pragas Urbanas", subtitle: "Shopping Center Metropolitana", image: "/portfolio-8.jpg" },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="px-8 md:px-16 py-24">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
        <div>
          <p className="text-green-medium text-sm font-semibold tracking-wider mb-4">
            PORTFÓLIO
          </p>
          <h2 className="font-serif text-4xl md:text-5xl leading-tight">
            Projetos que <em className="italic font-normal">falam por nós</em>
          </h2>
        </div>
        <p className="text-green-dark/70 max-w-xs">
          Uma seleção dos nossos trabalhos mais recentes em laudos, poda, paisagismo e
          tratamentos fitossanitários.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {projects.map((project, i) => (
          <div
            key={i}
            className="relative rounded-xl overflow-hidden h-64 group cursor-pointer"
          >
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <span className="absolute top-3 right-3 bg-white/90 text-green-dark text-xs font-medium px-3 py-1 rounded-full">
              {project.tag}
            </span>
            <div className="absolute bottom-0 left-0 right-0 text-white p-4">
              <p className="font-semibold text-sm">{project.title}</p>
              <p className="text-xs text-white/80">{project.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}