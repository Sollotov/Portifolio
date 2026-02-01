import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Star, ExternalLink } from 'lucide-react';

const Store: React.FC = () => {
  const products = [
    {
      id: 1,
      title: 'Em Breve...',
      description: 'Aqui será adicionado itens em promoções ',
      price: 0,
      rating: 10,
      image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgE66oLW6wH5IMHx1GHHT7NHU8JF4MwXwDuCPypCKfzcIxkdMTgJpM0Q2L4MxqN17h7GzyQLdm8Nhsmo9ReC6jtKI-0KNlEONU6_pdktOBCLGVLZRkwW9Bk8FJcbCVgFieM-BZLRzMfoho/s1600/Em+breve.jpg',
      category: 'Componentes',
      features: ['Atualizações automáticas', 'Melhores preços', 'Loja 100% confiáveis', 'Descontos exclusivos'],
    },
    // {
    //   id: 2,
    //   title: 'UI Kit - Dashboard',
    //   description: 'Kit completo de UI para dashboard com temas escuro e claro',
    //   price: 35,
    //   rating: 4.8,
    //   image: 'https://images.pexels.com/photos/590020/pexels-photo-590020.jpeg?auto=compress&cs=tinysrgb&w=800',
    //   category: 'UI Kit',
    //   features: ['20+ Telas', 'Tema Escuro/Claro', 'Arquivo Figma', 'Código React'],
    // },
    // {
    //   id: 3,
    //   title: 'Pacote de Ícones - Moderno',
    //   description: '200+ ícones modernos em múltiplos formatos',
    //   price: 19,
    //   rating: 4.7,
    //   image: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=800',
    //   category: 'Ícones',
    //   features: ['200+ Ícones', 'Formato SVG', 'Múltiplos Estilos', 'Licença Comercial'],
    // },
    // {
    //   id: 4,
    //   title: 'Template Landing Page',
    //   description: 'Template moderno de landing page para produtos SaaS',
    //   price: 29,
    //   rating: 4.9,
    //   image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
    //   category: 'Template',
    //   features: ['Design Responsivo', 'React + Tailwind', 'Animações', 'SEO Otimizado'],
    // },
    // {
    //   id: 5,
    //   title: 'Pacote de Identidade Visual',
    //   description: 'Serviço completo de design de identidade visual',
    //   price: 299,
    //   rating: 5.0,
    //   image: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=800',
    //   category: 'Serviço',
    //   features: ['Design de Logo', 'Manual da Marca', 'Paleta de Cores', 'Tipografia'],
    // },
    // {
    //   id: 6,
    //   title: 'Mockups de App Mobile',
    //   description: 'Templates de mockup de alta qualidade para apps mobile',
    //   price: 25,
    //   rating: 4.6,
    //   image: 'https://images.pexels.com/photos/3184328/pexels-photo-3184328.jpeg?auto=compress&cs=tinysrgb&w=800',
    //   category: 'Mockups',
    //   features: ['10+ Mockups', 'Alta Resolução', 'Smart Objects', 'Múltiplos Dispositivos'],
    // },
  ];

  const handlePurchase = (product: any) => {
    // Em uma aplicação real, isso integraria com um processador de pagamento
    alert(`Redirecionando para comprar ${product.title}...`);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-16 min-h-screen"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Loja Digital
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Produtos digitais premium, templates e recursos de design para acelerar seus projetos
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group bg-card/50 backdrop-blur-sm rounded-lg overflow-hidden border border-gray-700 hover:border-primary transition-all duration-300"
            >
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-primary text-white rounded-full text-sm font-medium">
                    {product.category}
                  </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-semibold">{product.title}</h3>
                  <div className="flex items-center">
                    <Star size={16} className="text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-400 ml-1">{product.rating}</span>
                  </div>
                </div>
                
                <p className="text-gray-400 mb-4">{product.description}</p>
                
                <div className="space-y-2 mb-4">
                  {product.features.map((feature) => (
                    <div key={feature} className="flex items-center text-sm text-gray-300">
                      <div className="w-1.5 h-1.5 bg-secondary rounded-full mr-2" />
                      {feature}
                    </div>
                  ))}
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-primary">
                    R${product.price}
                  </div>
                  <button
                    onClick={() => handlePurchase(product)}
                    className="flex items-center px-4 py-2 bg-primary hover:bg-purple-600 rounded-lg font-semibold transition-colors transform hover:scale-105"
                  >
                    <ShoppingCart size={16} className="mr-2" />
                    Comprar
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20 text-center bg-gradient-to-r from-primary/20 to-secondary/20 rounded-lg p-12"
        >
          <h2 className="text-3xl font-bold mb-4">
            Trabalho Personalizado Disponível
          </h2>
          <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
            Precisa de algo específico? Estou disponível para projetos de desenvolvimento personalizado e trabalhos de design.
          </p>
          <a
            href="#contato"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-primary to-secondary hover:from-purple-600 hover:to-green-600 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105"
          >
            <ExternalLink size={20} className="mr-2" />
            Entre em Contato
          </a>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Store;