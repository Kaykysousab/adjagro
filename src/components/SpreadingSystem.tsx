import React from 'react';
import { motion } from 'framer-motion';
import { Zap, TrendingUp, Settings } from 'lucide-react';

const SpreadingSystem = () => {
  const benefits = [
    {
      icon: <Zap className="text-green-400" size={48} />,
      title: "Capacidade Dobrada",
      description: "Dobro da capacidade de carga para maior eficiência"
    },
    {
      icon: <TrendingUp className="text-blue-400" size={48} />,
      title: "270% Mais Rápido",
      description: "Aumento de 270% na taxa de fluxo"
    },
    {
      icon: <Settings className="text-orange-400" size={48} />,
      title: "Alimentador Atualizado",
      description: "Novo alimentador de parafuso para vários grânulos"
    }
  ];

  return (
    <section id="especificacoes" className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-8 text-white">
            Cargas <span className="text-green-400">Maiores</span>, Fluxo <span className="text-blue-400">Mais Rápido</span>,<br />
            Melhor <span className="text-orange-400">Eficiência</span>
          </h2>
          <div className="bg-gray-900/80 backdrop-blur-md p-8 rounded-xl max-w-4xl mx-auto">
            <p className="text-lg text-gray-300 leading-relaxed">
              O Sistema de Espalhamento T100 foi totalmente atualizado, com o dobro da capacidade de carga e um aumento de 270% na taxa de fluxo. Equipado com um alimentador de parafuso totalmente novo, é adequado para vários grânulos e pode lidar com cenários de espalhamento em campos grandes, pomares, aquicultura e muito mais.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-xl text-center"
            >
              <div className="flex justify-center mb-4">
                {benefit.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{benefit.title}</h3>
              <p className="text-gray-300">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpreadingSystem;