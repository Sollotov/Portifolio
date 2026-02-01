import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Eye, Heart } from "lucide-react";

const Designs: React.FC = () => {
  const [selectedDesign, setSelectedDesign] = useState<any>(null);
  const [filter, setFilter] = useState("todos");

  const designs = [
    {
      id: 1,
      title: "Stream Pack",
      category: "web",
      description: "Todos os direits reservados a Nox Estudios",
      image:
        "https://cdn.discordapp.com/attachments/1109659436567515266/1467600078888767590/image.png?ex=6980f895&is=697fa715&hm=ed47e7d94f1e3e0725074d767f36718691728af71688347d205b014f95b35674&",
      tools: ["PhotoShop", "After Effects"],
      views: 1253,
      likes: 89,
      year: "2026",
      client: "Jotaene",
      projetoUrl:
        "https://x.com/WesleySimp71510/status/2017024875097985149?s=20",
      longDescription:
        "Enquanto isso, estou trabalhando em novos projetos empolgantes que serão lançados em breve.",
    },
    // {
    //   id: 2,
    //   title: 'Dashboard E-commerce',
    //   category: 'web',
    //   description: 'Dashboard de analytics para gerenciamento de loja online',
    //   image: 'https://images.pexels.com/photos/590020/pexels-photo-590020.jpeg?auto=compress&cs=tinysrgb&w=800',
    //   tools: ['Figma', 'Adobe XD', 'After Effects'],
    //   views: 2100,
    //   likes: 156,
    //   year: '2024',
    //   client: 'Empresa de Varejo',
    //   projetoUrl: '#',
    //   longDescription: 'Um design abrangente de dashboard de e-commerce que ajuda proprietários de lojas a gerenciar seus negócios de forma eficaz. Inclui analytics de vendas, gerenciamento de estoque e insights de clientes.',
    // },
    // {
    //   id: 3,
    //   title: 'Identidade Visual - TechFlow',
    //   category: 'branding',
    //   description: 'Identidade visual completa para empresa de tecnologia',
    //   image: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=800',
    //   tools: ['Illustrator', 'Photoshop', 'InDesign'],
    //   views: 980,
    //   likes: 124,
    //   year: '2023',
    //   client: 'TechFlow Inc.',
    //   projetoUrl: '#',
    //   longDescription: 'Um sistema completo de identidade visual incluindo design de logo, paleta de cores, tipografia e diretrizes de marca para uma empresa de tecnologia em crescimento.',
    // },
    // {
    //   id: 4,
    //   title: 'App de Rede Social',
    //   category: 'mobile',
    //   description: 'App de rede social com interface moderna',
    //   image: 'https://images.pexels.com/photos/3184328/pexels-photo-3184328.jpeg?auto=compress&cs=tinysrgb&w=800',
    //   tools: ['Figma', 'Protopie', 'Lottie'],
    //   views: 1680,
    //   likes: 203,
    //   year: '2024',
    //   client: 'Startup Social',
    //   projetoUrl: '#',
    //   longDescription: 'Um design moderno de aplicativo de rede social com foco na criação de conteúdo e construção de comunidade. O design enfatiza a narrativa visual e o engajamento do usuário.',
    // },
    // {
    //   id: 5,
    //   title: 'Site Portfólio',
    //   category: 'web',
    //   description: 'Site portfólio pessoal para profissional criativo',
    //   image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
    //   tools: ['Figma', 'Webflow', 'After Effects'],
    //   views: 1450,
    //   likes: 167,
    //   year: '2024',
    //   client: 'Agência Criativa',
    //   projetoUrl: '#',
    //   longDescription: 'Um design impressionante de site portfólio que apresenta trabalhos criativos de forma envolvente e interativa. Apresenta animações suaves e design responsivo.',
    // },
    // {
    //   id: 6,
    //   title: 'Coleção de Logos',
    //   category: 'branding',
    //   description: 'Coleção de designs de logo para vários clientes',
    //   image: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=800',
    //   tools: ['Illustrator', 'Photoshop'],
    //   views: 890,
    //   likes: 78,
    //   year: '2023',
    //   client: 'Vários Clientes',
    //   projetoUrl: '#',
    //   longDescription: 'Uma coleção curada de designs de logo criados para vários clientes em diferentes indústrias. Cada logo representa valores únicos de marca e posicionamento de mercado.',
    // },
  ];

  const categories = [
    { id: "todos", label: "Todos os Designs" },
    { id: "mobile", label: "UI Mobile" },
    { id: "web", label: "Web Design" },
    { id: "branding", label: "Branding" },
  ];

  const filteredDesigns =
    filter === "todos"
      ? designs
      : designs.filter((design) => design.category === filter);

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
            Portfólio de Design
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Uma vitrine do meu trabalho de design UI/UX, projetos de branding e
            explorações criativas
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setFilter(category.id)}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                filter === category.id
                  ? "bg-primary text-white"
                  : "bg-card text-gray-300 hover:bg-gray-700"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Designs Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredDesigns.map((design, index) => (
              <motion.div
                key={design.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
                onClick={() => setSelectedDesign(design)}
              >
                <div className="bg-card/50 backdrop-blur-sm rounded-lg overflow-hidden border border-gray-700 hover:border-primary transition-all duration-300">
                  <div className="relative overflow-hidden">
                    <img
                      src={design.image}
                      alt={design.title}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <div className="flex items-center justify-between text-white">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center">
                            <Eye size={16} className="mr-1 text-secondary" />
                            <span className="text-sm">{design.views}</span>
                          </div>
                          <div className="flex items-center">
                            <Heart size={16} className="mr-1 text-secondary" />
                            <span className="text-sm">{design.likes}</span>
                          </div>
                        </div>
                        <span className="text-sm bg-primary px-2 py-1 rounded">
                          {design.year}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2">
                      {design.title}
                    </h3>
                    <p className="text-gray-400 mb-4">{design.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {design.tools.map((tool) => (
                        <span
                          key={tool}
                          className="px-3 py-1 bg-secondary/20 text-secondary rounded-full text-sm"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Design Modal */}
      <AnimatePresence>
        {selectedDesign && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedDesign(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-card rounded-lg max-w-5xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <img
                  src={selectedDesign.image}
                  alt={selectedDesign.title}
                  className="w-full h-80 object-cover"
                />
                <button
                  onClick={() => setSelectedDesign(null)}
                  className="absolute top-4 right-4 p-2 bg-black/50 rounded-lg hover:bg-black/70 transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="p-8">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                  <div>
                    <h2 className="text-3xl font-bold mb-2">
                      {selectedDesign.title}
                    </h2>
                    <p className="text-gray-400 mb-4">
                      {selectedDesign.client}
                    </p>
                  </div>
                  <div className="flex items-center space-x-6 text-gray-400">
                    <div className="flex items-center">
                      <Eye size={20} className="mr-2 text-secondary" />
                      <span>{selectedDesign.views} visualizações</span>
                    </div>
                    <div className="flex items-center">
                      <Heart size={20} className="mr-2 text-secondary" />
                      <span>{selectedDesign.likes} curtidas</span>
                    </div>
                  </div>
                </div>

                <p className="text-gray-300 mb-6 text-lg leading-relaxed">
                  {selectedDesign.longDescription}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedDesign.tools.map((tool: string) => (
                    <span
                      key={tool}
                      className="px-4 py-2 bg-secondary/20 text-secondary rounded-full"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a
                    href={selectedDesign.projetoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="inline-flex items-center px-6 py-3 bg-primary hover:bg-purple-600 rounded-lg font-semibold transition-colors">
                      <ExternalLink size={20} className="mr-2" />
                      Ver Projeto Completo
                    </span>
                  </a>
                  <button className="inline-flex items-center px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-semibold transition-colors">
                    <Heart size={20} className="mr-2 text-secondary" />
                    Curtir Design
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Designs;
