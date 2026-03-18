"use client";

import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section
      id="sobre"
      className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-background"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
        <motion.div
          className="lg:col-span-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-primary font-display text-sm font-semibold tracking-widest uppercase mb-4">
            Sobre
          </p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground tracking-tight leading-tight">
            Experiência que conecta cultura e impacto.
          </h2>
        </motion.div>

        <motion.div
          className="lg:col-span-8 space-y-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-lg text-muted-foreground leading-relaxed">
            Atuo como projetista, analista e gestora cultural, com experiência
            nas diversas linguagens artísticas e na estruturação de iniciativas
            no campo da cultura.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Ofereço consultoria, formação, elaboração de projetos culturais,
            gestão de projetos, além de processos de monitoramento, medição de
            resultados e avaliação de impacto.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Meu trabalho é desenvolvido a partir de{" "}
            <strong className="text-foreground">metodologia própria</strong>,
            que articula cultura, economia criativa e desenvolvimento econômico
            e social, contribuindo para a qualificação de iniciativas culturais
            e para a sustentabilidade de projetos e organizações.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
