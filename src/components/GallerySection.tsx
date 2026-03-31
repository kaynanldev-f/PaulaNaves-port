"use client";

import { motion } from "framer-motion";
export default function GallerySection() {
  return (
    <>
      <section id="gallery" className="py-24 md:py-32 px-6 md:px-12 lg:px-20 ">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-6xl mx-auto grid grid-cols-3 grid-rows-3 gap-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="bg1 bg-red-800 col-span-2 row-span-1 h-40 rounded-2xl"
          >
            1
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="bg2 bg-red-200 col-span-1 row-span-2 rounded-2xl"
          >
            2
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="bg3 bg-blue-800 col-span-2 h-40 rounded-2xl"
          >
            3
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="bg4 bg-blue-200 col-span-3 h-40 rounded-2xl"
          >
            4
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}
