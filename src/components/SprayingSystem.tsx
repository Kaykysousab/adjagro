import React from 'react';
import { motion } from 'framer-motion';
import { Droplets, Target } from 'lucide-react';

const SprayingSystem = () => {
  return (
    <section className="py-20 bg-black relative">
      <div className="absolute inset-0 opacity-20">
        <img 
          src="https://images.pexels.com/photos/1595104/pexels-photo-1595104.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop" 
          alt="Drone pulverizando" 
          className="w-full h-full object-cover" 
        />
      </div>
      <div className="relative z-10 max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-8 text-white">
            Operação <span className="text-blue-400">Eficiente</span>,<br />
            Desempenho <span className="text-green-400">Excepcional</span>.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-gray-900/80 backdrop-blur-md p-8 rounded-xl mb-12"
        >
          <p className="text-lg text-gray-300 leading-relaxed">
            O T100 vem equipado com um tanque de 100 L e aspersores centrífugos de atomização dupla, permitindo velocidades de voo mais rápidas, cobertura de pulverização mais ampla e maior eficiência operacional para aplicações de campo em larga escala. Os usuários de pomares podem escolher um conjunto opcional de aspersores de névoa, que atualiza as taxas de fluxo e os efeitos de atomização para penetrar em copas densas e alcançar a parte inferior das folhas em árvores altas e densamente cobertas, garantindo versatilidade e desempenho excepcionais em várias tarefas agrícolas.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl"
          >
            <div className="flex items-center mb-4">
              <Droplets className="text-orange-400 mr-3" size={32} />
              <h3 className="text-2xl font-bold text-orange-400">Aspersor de Névoa Resfriado a Água</h3>
            </div>
            <p className="text-gray-300">Gotículas finas para penetração superior em copas densas.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl"
          >
            <div className="flex items-center mb-4">
              <Target className="text-orange-400 mr-3" size={32} />
              <h3 className="text-2xl font-bold text-orange-400">Aspersor Centrífugo de Atomização Dupla</h3>
            </div>
            <p className="text-gray-300">Novo canal de fluxo para durabilidade e longevidade.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SprayingSystem;