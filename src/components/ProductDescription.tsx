import React from 'react';
import { motion } from 'framer-motion';

const ProductDescription = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white">
            Revolução na <span className="text-green-400">Agricultura</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-4xl mx-auto">
            O T100 Agricultural Drone, uma criação revolucionária doze anos em desenvolvimento, possui uma carga útil máxima de 100 kg. Sua eficiência operacional é dobrada, suportando múltiplos cenários de aplicação, incluindo pulverização, espalhamento e tarefas de elevação. Com sistemas de segurança líderes da indústria e algoritmos avançados, oferece desempenho de segurança incomparável e uma experiência operacional inteligente.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductDescription;