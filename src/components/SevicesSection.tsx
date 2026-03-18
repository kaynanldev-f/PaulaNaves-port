"use client";

import { motion } from "framer-motion";

interface ServiceCategory {
  title: string;
  color: string;
  items: string[];
}

const categories: ServiceCategory[] = [
  {
    title: "Nível Estratégico e Conceitual",
    color: "bg-primary-10",
    items: [
      "Desenvolvimento de Políticas Públicas e Planejamento Cultural",
      "Desenvolvimento de metodologias para projetos e processos",
    ],
  },
  {
    title: "Concepção e Viabilização",
    color: "bg-primary",
    items: [
      "Elaboração de projetos culturais",
      "Captação de recursos e estruturação de parcerias",
    ],
  },
  {
    title: "Apoio Técnico, Execução e Capacidades",
    color: "bg-olive",
    items: [
      "Gestão e execução de projetos culturais",
      "Assessoria para instalação de laboratórios, hub, acessibilidade e fomento à economia criativa",
      "Comunicação e estratégias de divulgação e engajamento cultural",
      "Formação em Produção Cultural",
    ],
  },
  {
    title: "Fechamento, Controle e Avaliação",
    color: "bg-primary-20",
    items: [
      "Prestação de contas e gestão administrativa de projetos",
      "Análise, avaliação e monitoramento de resultados e impacto",
    ],
  },
];

export default function ServicesSection() {
  return (
    <section
      id="servicos"
      className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-dark-text"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16"
        >
          <p className="text-primary font-display text-sm font-semibold tracking-widest uppercase mb-4">
            Serviços
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white-text tracking-tight leading-tight max-w-2xl">
            Catálogo de serviços especializados em cultura.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="bg-white-text/5 border border-white-text/10 rounded-2xl p-8 hover:bg-white-text/[0.07] transition-colors"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-3 h-3 rounded-full ${cat.color}`} />
                <h3 className="font-display font-bold text-white-text text-lg tracking-tight">
                  {cat.title}
                </h3>
              </div>
              <ul className="space-y-3">
                {cat.items.map((item) => (
                  <li
                    key={item}
                    className="text-white-text/60 text-sm leading-relaxed pl-6 relative before:content-[''] before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:rounded-full before:bg-white-text/20"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
