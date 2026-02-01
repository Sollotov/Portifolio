import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, Filter } from 'lucide-react';
import  App  from '../assets/app.png';
import  Loja  from '../assets/loja.png';
import  Delivery  from '../assets/delivery.png';
import  Design  from '../assets/design.png';

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [filter, setFilter] = useState('todos');

  const projects = [
    {
      id: 1,
      title: 'Delivery',
      category: 'web',
      description: 'Aplicativo de delivery com rastreamento em tempo real e avaliações de usuários',
      image: Delivery,
      technologies: ['React JS', 'Tailwind CSS', 'Vite'],
      longDescription: 'Fique atento para o lançamento do nosso aplicativo de delivery inovador, projetado para facilitar suas encomendas diárias com uma interface amigável e recursos avançados.',
    },
    {
      id: 2,
      title: 'Store',
      category: 'web',
      description: 'Site de e-commerce moderno com carrinho de compras e integração de pagamento',
      image: Loja,
      technologies: ['React JS', 'Tailwind CSS', 'Vite'],
      liveUrl: 'https://discord.gg/YQt8gRcYnh',
      githubUrl: 'https://github.com/Sollotov',
      longDescription: 'Seu próximo projeto de e-commerce estará disponível em breve. Fique atento para atualizações!',
    },
    {
      id: 3,
      title: 'Dashboard apps',
      category: 'web',
      description: 'Dashboard administrativo com visualizações de dados e gerenciamento de usuários',
      image: App,
      technologies: ['React JS', 'Tailwind CSS', 'Vite'],
      longDescription: 'Em breve, lançaremos um dashboard administrativo completo, projetado para facilitar o gerenciamento de dados e usuários com uma interface intuitiva e recursos avançados.',
    },
    {
      id: 4,
      title: 'Portifólios de Design',
      category: 'web',
      description: 'Portfólio de design responsivo para mostrar trabalhos criativos',
      image: Design,
      technologies: ['React JS', 'Tailwind CSS', 'Vite'],
      longDescription: 'Em breve, lançaremos um portfólio de design responsivo, perfeito para mostrar seus trabalhos criativos com estilo e funcionalidade excepcionais.',
    },
    // {
    //   id: 5,
    //   title: 'Design de Identidade Visual',
    //   category: 'design',
    //   description: 'Pacote completo de identidade visual incluindo logo, cores e diretrizes',
    //   image: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=800',
    //   technologies: ['Figma', 'Adobe Illustrator', 'Photoshop'],
    //   liveUrl: '#',
    //   githubUrl: '#',
    //   longDescription: 'Um sistema completo de identidade visual incluindo design de logo, paleta de cores, tipografia e diretrizes de marca para uma startup de tecnologia.',
    // },
    // {
    //   id: 6,
    //   title: 'App Bancário Mobile',
    //   category: 'app',
    //   description: 'Aplicativo bancário móvel seguro com autenticação biométrica',
    //   image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800',
    //   technologies: ['React Native', 'Node.js', 'MongoDB', 'JWT'],
    //   liveUrl: '#',
    //   githubUrl: '#',
    //   longDescription: 'Um aplicativo bancário móvel seguro com autenticação biométrica, histórico de transações e gerenciamento de conta em tempo real.',
    // },
  ];

  const categories = [
    { id: 'todos', label: 'Todos os Projetos' },
    { id: 'web', label: 'Apps Web' },
    { id: 'app', label: 'Apps Mobile' },
    { id: 'design', label: 'Design' },
  ];

  const filteredProjects = filter === 'todos' 
    ? projects 
    : projects.filter(project => project.category === filter);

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
            Meus Projetos
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Uma coleção dos meus trabalhos recentes mostrando várias tecnologias e abordagens de design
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
                  ? 'bg-primary text-white'
                  : 'bg-card text-gray-300 hover:bg-gray-700'
              }`}
            >
              <Filter size={16} className="inline mr-2 text-secondary" />
              {category.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="bg-card/50 backdrop-blur-sm rounded-lg overflow-hidden border border-gray-700 hover:border-primary transition-all duration-300">
                  <div className="relative overflow-hidden aspect-video">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                    <p className="text-gray-400 mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm"
                        >
                          {tech}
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

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-card rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-2 bg-black/50 rounded-lg hover:bg-black/70 transition-colors"
                >
                  <X size={24} />
                </button>
              </div>
              <div className="p-8">
                <h2 className="text-3xl font-bold mb-4">{selectedProject.title}</h2>
                <p className="text-gray-300 mb-6 text-lg">{selectedProject.longDescription}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedProject.technologies.map((tech: string) => (
                    <span
                      key={tech}
                      className="px-4 py-2 bg-primary/20 text-primary rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-6 py-3 bg-primary hover:bg-purple-600 rounded-lg font-semibold transition-colors"
                    >
                      <ExternalLink size={20} className="mr-2" />
                      Demo ao Vivo
                    </a>
                  )}
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-semibold transition-colors"
                    >
                      <Github size={20} className="mr-2 text-secondary" />
                      Ver Código
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Projects;
