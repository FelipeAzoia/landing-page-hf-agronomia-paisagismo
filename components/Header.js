"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 50);
    }
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 transition-colors duration-300 ${
        scrolled ? "bg-cream shadow-sm" : "bg-transparent"
      }`}
    >
      <Image
        src="/logo.png"
        alt="Humberto Ferracioli - Agronomia & Paisagismo"
        width={180}
        height={40}
        className="h-9 w-auto"
      />

      <nav
        className={`hidden md:flex items-center gap-8 text-sm font-medium transition-colors ${
          scrolled ? "text-green-dark" : "text-white"
        }`}
      >
        <a href="#sobre" className="hover:text-green-light transition">Sobre</a>
        <a href="#servicos" className="hover:text-green-light transition">Serviços</a>
        <a href="#portfolio" className="hover:text-green-light transition">Portfólio</a>
        <a
          href="#orcamento"
          className="bg-green-light text-green-dark px-5 py-2.5 rounded-full font-semibold hover:bg-green-dark hover:text-white transition"
        >
          Solicitar Orçamento →
        </a>
      </nav>
    </header>
  );
}