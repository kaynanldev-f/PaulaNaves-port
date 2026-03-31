"use client";

import emailjs from "emailjs-com";
import { motion } from "framer-motion";
import {
  Instagram,
  Linkedin,
  Youtube,
  Mail,
  Phone,
  ExternalLink,
} from "lucide-react";
import { useState } from "react";

const socials = [
  {
    icon: Instagram,
    label: "Instagram",
    href: "https://www.instagram.com/paulanaves.projetos",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/paula-navess/",
  },
  {
    icon: Youtube,
    label: "YouTube",
    href: "https://www.youtube.com/@paulanaves",
  },
  {
    icon: ExternalLink,
    label: "MapaMt",
    href: "https://mapas.mt.gov.br/agente/60/?utm_source=chatgpt.com&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAc3J0YwZhcHBfaWQMMjU2MjgxMDQwNTU4AAGnq8BrvjUZQwOj98h7lFPPCycXRoOt8mRCm0dp0MgJpCPy-QTJvL42I44PN_c_aem_j7fGBp313s6VoTjSMXTUng#info",
  },
];

const ContactSection = () => {
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: any) {
    e.preventDefault();
    setLoading(true);

    const form = e.target;

    emailjs
      .sendForm(
        "service_zfxlgrm",
        "template_wfdln27",
        form,
        "7cEMqRrrbcjsQCINW",
      )
      .then(() => {
        alert("Mensagem enviada com sucesso!");
        form.reset();
      })
      .catch((error) => {
        alert("Erro ao enviar.");
        console.log(error);
      });

    setLoading(false);
  }

  return (
    <section
      id="contato"
      className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-background"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
        <motion.div
          className="lg:col-span-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-primary font-display text-sm font-semibold tracking-widest uppercase mb-4">
            Contato
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground tracking-tight leading-tight mb-8">
            Vamos construir algo juntos.
          </h2>

          <div className="space-y-4 mb-10">
            <a
              href="https://api.whatsapp.com/send?phone=5565992426838&text=Ol%C3%A1%2C%20tudo%20bem%3F"
              className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors group"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Phone className="w-4 h-4 text-primary" />
              </div>
              <span className="text-lg">(65) 99242-6838</span>
            </a>
            <a
              href="https://mailto:paulanaves@gmail.com"
              className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors group"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Mail className="w-4 h-4 text-primary" />
              </div>
              <span className="text-lg">paulanaves@gmail.com</span>
            </a>
          </div>

          <div className="flex gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="w-12 h-12 rounded-xl border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-colors"
              >
                <s.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="lg:col-span-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-display font-medium text-foreground mb-2">
                Nome
              </label>
              <input
                type="text"
                name="name"
                className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                placeholder="Seu nome"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-display font-medium text-foreground mb-2">
                E-mail
              </label>
              <input
                type="email"
                name="email"
                className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                placeholder="seu@email.com"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-display font-medium text-foreground mb-2">
                Mensagem
              </label>
              <textarea
                name="message"
                rows={4}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all resize-none"
                placeholder="Como posso ajudar?"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-primary text-primary-foreground px-8 py-4 rounded-lg font-display font-semibold text-sm tracking-wide hover:scale-[1.02] transition-transform"
            >
              Enviar mensagem
            </button>
          </form>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="max-w-6xl mx-auto mt-24 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <span>© 2026 Paula Naves. Todos os direitos reservados.</span>
        <a
          href="https://www.paulanaves.com.br"
          className="hover:opacity-70 transition-colors"
        >
          paulanaves.com.br
        </a>
      </div>
    </section>
  );
};

export default ContactSection;
