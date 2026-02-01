import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Monitor, Keyboard, Headphones, Camera, ChevronLeft, ChevronRight } from 'lucide-react';

const Setup: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('todos');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const setupItems = [
    {
      id: 1,
      name: 'Computador',
      category: 'computador',
      description: 'Minha máquina principal de desenvolvimento',
      image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcS5Px86kGdR-HcS94nfQeEvVhoma7PX_AYW5CdMn95wl8QtkhDvz-tRlbQ5xWBqhRa3TA30iDqWRQHmrPKLd9jDV6NHM4Jt73-My0J6mHmrktY0qMffPHp5VQ',
      specs: ['Ryzen 778003d', '32GB RAM', '1TB SSD', 'RTX 4060ti', 'B520M Aorus Elite','Font 750w'],
      price: 'R$ 15.499',
    },
    {
      id: 2,
      name: 'Horizon Z PRO 27"',
      category: 'monitor',
      description: 'Monitor 4K perfeito para trabalhos de design e programação',
      image: 'https://media.pichau.com.br/media/catalog/product/cache/2f958555330323e505eba7ce930bdf27/m/c/mcr-hznp240s-bl024_1.jpg',
      specs: ['1ms','244Hz', '27 polegadas' ],
      price: 'R$ 1.259',
    },
    {
      id: 3,
      name: 'Akko 5075B-PLUS',
      category: 'perifericos',
      description: 'Teclado mecânico personalizado com switches Switch Crystal',
      image: 'https://www.kabum.com.br/_next/image?url=https%3A%2F%2Fimages4.kabum.com.br%2Fprodutos%2Ffotos%2F575644%2Fteclado-mecanico-gamer-akko-5075b-plus-rgb-switch-crystal-n-key-layout-75-ansi-dragon-ball-super-goku_1721399470_gg.jpg&w=640&q=75',
      specs: ['Switch Crystal', 'Layout 75%', 'Cabo removível', 'Dragon Ball Super Goku'],
      price: 'R$ 946',
    },
    {
      id: 4,
      name: 'Logitech G Pro X Superlight 2',
      category: 'perifericos',
      description: 'Mouse ergonômico perfeito para longas sessões de programação',
      image: 'https://www.kabum.com.br/_next/image?url=https%3A%2F%2Fimages4.kabum.com.br%2Fprodutos%2Ffotos%2F495544%2Fmouse-gamer-sem-fio-logitech-g-pro-x-superlight-2-com-lightspeed-sensor-hero-2-com-32k-dpi-e-bateria-recarregavel-preto-910-006629_1696607229_gg.jpg&w=640&q=75',
      specs: ['Design Ergonômico', 'Sem Fio', 'Scroll de Precisão', 'Multi-dispositivo'],
      price: 'R$ 865',
    },
    {
      id: 5,
      name: 'HyperX QuadCast 2',
      category: 'audio',
      description: 'Qualidade de estúdio com alta resolução, capturando detalhes e sutilezas da voz.',
      image: 'https://www.kabum.com.br/_next/image?url=https%3A%2F%2Fimages6.kabum.com.br%2Fprodutos%2Ffotos%2F638956%2Fmicrofone-hyperx-quadcast-2-compativel-com-pc-mac-e-consoles-cardioide-led-vermelho-preto-872v1aa_1727358030_gg.jpg&w=640&q=75',
      specs: ['Cancelamento Ativo de Ruído', 'Sensor de toque para silenciar', 'volume e padrões polares.'],
      price: 'R$ 1.029',
    },
    {
      id: 6,
      name: 'Fone De Ouvido Kz Zsn Pro',
      category: 'audio',
      description: 'Fones de ouvido intra-auriculares com excelente isolamento acústico',
      image: 'https://www.kabum.com.br/_next/image?url=https%3A%2F%2Fimages9.kabum.com.br%2Fprodutos%2Ffotos%2Fsync_mirakl%2F406879%2Fxlarge%2FFone-De-Ouvido-Kz-Zsn-Pro-Driver-Din-mico-Sem-Mic-24ohms-Cinza_1743884451.jpg&w=640&q=75',
      specs: ['Driver Dinâmico', 'Sem Mic', '24ohms', 'Cinza'],
      price: 'R$ 120',
    },
  ];

  const workspaceImages = [
    'https://i.pinimg.com/1200x/7e/05/8d/7e058d01d8ee1303f1eeb7d92a7b3c0c.jpg',
    'https://i.pinimg.com/1200x/6a/9d/9d/6a9d9d1ad1c80aac45914996fa4104db.jpg',
    'https://i.pinimg.com/1200x/f7/26/62/f72662c9ccf1c7d437827a374cb8d38e.jpg',
  ];

  const categories = [
    { id: 'todos', label: 'Todos os Itens', icon: Monitor },
    { id: 'computador', label: 'Computador', icon: Monitor },
    { id: 'monitor', label: 'Monitor', icon: Camera },
    { id: 'perifericos', label: 'Periféricos', icon: Keyboard },
    { id: 'audio', label: 'Áudio', icon: Headphones },
    // { id: 'mobiliario', label: 'Mobiliário', icon: Mouse },
  ];

  const filteredItems = selectedCategory === 'todos' 
    ? setupItems 
    : setupItems.filter(item => item.category === selectedCategory);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % workspaceImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + workspaceImages.length) % workspaceImages.length);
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
            Meu Setup
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            As ferramentas e equipamentos que uso para criar experiências digitais incríveis
          </p>
        </motion.div>

        {/* Workspace Gallery */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mb-16"
        >
          <div className="relative h-96 rounded-lg overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentImageIndex}
                src={workspaceImages[currentImageIndex]}
                alt="Workspace"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>
            
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 bg-black/50 rounded-full hover:bg-black/70 transition-colors"
            >
              <ChevronLeft size={24} />
            </button>
            
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 bg-black/50 rounded-full hover:bg-black/70 transition-colors"
            >
              <ChevronRight size={24} />
            </button>
            
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
              {workspaceImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                  selectedCategory === category.id
                    ? 'bg-primary text-white'
                    : 'bg-card text-gray-300 hover:bg-gray-700'
                }`}
              >
                <Icon size={16} className="mr-2 text-secondary" />
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Setup Items Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-card/50 backdrop-blur-sm rounded-lg overflow-hidden border border-gray-700 hover:border-primary transition-all duration-300"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-48 object-cover hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-primary text-white rounded-full text-sm font-medium">
                      {item.price}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{item.name}</h3>
                  <p className="text-gray-400 mb-4">{item.description}</p>
                  
                  <div className="space-y-2">
                    {item.specs.map((spec) => (
                      <div key={spec} className="flex items-center text-sm text-gray-300">
                        <div className="w-1.5 h-1.5 bg-secondary rounded-full mr-2" />
                        {spec}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">2TB</div>
            <div className="text-gray-400">Armazenamento Total</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">32GB</div>
            <div className="text-gray-400">Memória RAM</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">4K</div>
            <div className="text-gray-400">Resolução do Monitor</div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Setup;