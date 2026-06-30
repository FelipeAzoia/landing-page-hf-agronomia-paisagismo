"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    rating: "5.0",
    quote:
      "Precisávamos de um tratamento fitossanitário emergencial em nossa área verde corporativa. A HF respondeu rapidamente, fez o diagnóstico preciso e resolveu o problema em tempo recorde. Atendimento de primeira.",
    name: "Roberto Nogueira",
    role: "Diretor Operacional — Indústria Soluções Químicas — Guarulhos",
  },
  {
    rating: "5.0",
    quote:
      "O projeto paisagístico do nosso condomínio ficou impecável. Equipe técnica, pontual e muito atenciosa com cada detalhe do espaço verde.",
    name: "Mariana Costa",
    role: "Síndica — Residencial Villa Verde",
  },
  {
    rating: "5.0",
    quote:
      "Contratamos a consultoria agronômica para nossa fazenda experimental e o resultado superou as expectativas. Profissionalismo do início ao fim.",
    name: "Eduardo Lima",
    role: "Gerente Agrícola — Mogi das Cruzes",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  function next() {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }

  function prev() {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }

  const testimonial = testimonials[current];

  return (
    <div className="px-8 md:px-16 pb-24">
      <p className="text-center text-green-medium text-sm font-semibold tracking-wider mb-2">
        DEPOIMENTOS
      </p>
      <h2 className="text-center font-serif text-3xl mb-12">
        O que dizem <em className="italic font-normal">nossos clientes</em>
      </h2>

      <div className="max-w-2xl mx-auto bg-white rounded-2xl p-12 text-center">
        <div className="inline-flex items-center gap-1 bg-green-dark text-white text-xs font-medium px-3 py-1.5 rounded-full mb-6">
          <Star className="w-3.5 h-3.5 fill-white" />
          {testimonial.rating}
        </div>

        <p className="font-serif italic text-lg leading-relaxed text-green-dark/90 mb-8">
          “{testimonial.quote}”
        </p>

        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-9 h-9 rounded-full bg-green-light/30 flex items-center justify-center text-green-dark font-semibold text-sm">
            {testimonial.name.charAt(0)}
          </div>
          <div className="text-left">
            <p className="font-semibold text-sm">{testimonial.name}</p>
            <p className="text-xs text-green-dark/60">{testimonial.role}</p>
          </div>
        </div>

        <div className="flex items-center justify-center gap-3">
          <button
            onClick={prev}
            className="w-8 h-8 flex items-center justify-center rounded-full border border-green-dark/20 hover:bg-green-dark/5 transition"
            aria-label="Depoimento anterior"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {testimonials.map((_, i) => (
            <span
              key={i}
              className={`h-2 rounded-full transition-all ${
                i === current ? "w-6 bg-green-dark" : "w-2 bg-green-dark/20"
              }`}
            />
          ))}

          <button
            onClick={next}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-green-dark text-white hover:bg-green-medium transition"
            aria-label="Próximo depoimento"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}