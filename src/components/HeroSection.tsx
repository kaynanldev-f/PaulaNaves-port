"use client";
import { motion } from "framer-motion";
import heroImage from "@/src/assets/hero-culture.jpg";

export default function HeroSection() {
  return (
    <section className="bg-hero relative min-h-screen flex items-end bg-warm-dark overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <motion.img
          src={heroImage.src}
          alt="Arte geométrica abstrata em tons terrosos"
          className="w-full h-full object-cover opacity-100"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        />
        <div />
      </div>

      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-6 md:px-12 lg:px-20 py-8">
        <span className="text-white-text font-display text-xl font-bold tracking-tight">
          Paula Naves
        </span>
        <div className="hidden md:flex items-center gap-8 text-sm text-white-text/70">
          <a href="#sobre" className="hover:text-white-text transition-colors">
            Sobre
          </a>
          <a
            href="#servicos"
            className="hover:text-white-text transition-colors"
          >
            Serviços
          </a>
          <a
            href="#contato"
            className="hover:text-white-text transition-colors"
          >
            Contato
          </a>
        </div>
      </nav>

      {/* Content */}
      <div className="relative z-10 w-full px-6 md:px-12 lg:px-20 pb-20 md:pb-32">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl"
        >
          <p className="text-primary font-display text-sm md:text-base font-semibold tracking-widest uppercase mb-4">
            Projetista · Analista · Gestora Cultural
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white-text tracking-tight leading-[0.95]">
            Cultura como <br />
            <span className="text-primary">motor</span> de <br />
            transformação.
          </h1>
          <p className="mt-8 text-white-text/60 text-lg md:text-xl max-w-xl leading-relaxed font-body">
            Consultoria, formação e gestão de projetos culturais com metodologia
            própria que articula cultura, economia criativa e desenvolvimento
            social.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <a
              href="#contato"
              className="inline-flex items-center justify-center bg-primary text-white-text px-8 py-4 rounded-lg font-display font-semibold text-sm tracking-wide hover:scale-[1.03] transition-transform"
            >
              Entre em contato
            </a>
            <a
              href="#servicos"
              className="inline-flex items-center justify-center border border-white-text/20 text-white-text px-8 py-4 rounded-lg font-display font-semibold text-sm tracking-wide hover:bg-white-text/5 transition-colors"
            >
              Ver serviços
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
