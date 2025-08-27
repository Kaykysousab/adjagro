import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-gray-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="text-2xl font-bold text-green-400">DJI</div>
            <div className="ml-2 text-sm text-gray-300">AGRICULTURE</div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#produtos" className="text-gray-300 hover:text-white transition-colors">Produtos</a>
            <a href="#recursos" className="text-gray-300 hover:text-white transition-colors">Recursos</a>
            <a href="#especificacoes" className="text-gray-300 hover:text-white transition-colors">Especificações</a>
            <a href="#suporte" className="text-gray-300 hover:text-white transition-colors">Suporte</a>
            <a href="#sobre" className="text-gray-300 hover:text-white transition-colors">Sobre Nós</a>
            <a href="#contato" className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded transition-colors">Contato</a>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-black/95 backdrop-blur-md"
        >
          <div className="px-2 pt-2 pb-3 space-y-1">
            <a href="#produtos" className="block px-3 py-2 text-gray-300 hover:text-white">Produtos</a>
            <a href="#recursos" className="block px-3 py-2 text-gray-300 hover:text-white">Recursos</a>
            <a href="#especificacoes" className="block px-3 py-2 text-gray-300 hover:text-white">Especificações</a>
            <a href="#suporte" className="block px-3 py-2 text-gray-300 hover:text-white">Suporte</a>
            <a href="#sobre" className="block px-3 py-2 text-gray-300 hover:text-white">Sobre Nós</a>
            <a href="#contato" className="block px-3 py-2 bg-orange-500 text-white rounded mx-3">Contato</a>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Header;