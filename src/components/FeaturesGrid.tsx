import React from 'react';
import { motion } from 'framer-motion';

const FeaturesGrid = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const features = [
    {
      value: "100L",
      title: "Tanque de Pulverização",
      description: "40 L/min Taxa de Fluxo",
      gradient: "from-blue-900 to-blue-800",
      textColor: "text-blue-300"
    },
    {
      value: "150L",
      title: "Tanque de Espalhamento",
      description: "400 kg/min Taxa de Fluxo",
      gradient: "from-green-900 to-green-800",
      textColor: "text-green-300"
    },
    {
      value: "LiDAR +",
      title: "Sistema Penta-Vision",
      description: "+ Radar de Ondas Milimétricas",
      gradient: "from-purple-900 to-purple-800",
      textColor: "text-purple-300"
    },
    {
      value: "20",
      title: "m/s Velocidade Máxima",
      description: "de Operação",
      gradient: "from-orange-900 to-orange-800",
      textColor: "text-orange-300"
    },
    {
      value: "Ultra-Fast",
      title: "Carregamento",
      description: "Rápido e Eficiente",
      gradient: "from-red-900 to-red-800",
      textColor: "text-red-300"
    },
    {
      value: "100",
      title: "kg Elevação",
      description: "Capacidade Máxima",
      gradient: "from-yellow-900 to-yellow-800",
      textColor: "text-yellow-300"
    }
  ];

  return (
    <section id="recursos" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Recursos <span className="text-green-400">Avançados</span>
          </h2>
          <p className="text-xl text-gray-300">Tecnologia de ponta para máxima eficiência</p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              variants={fadeInUp} 
              whileHover={{ scale: 1.05, y: -10 }}
              className={`bg-gradient-to-br ${feature.gradient} p-8 rounded-xl shadow-2xl`}
            >
              <div className={`text-6xl font-bold ${feature.textColor} mb-4`}>
                {feature.value}
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">{feature.title}</h3>
              <p className="text-gray-300">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesGrid;