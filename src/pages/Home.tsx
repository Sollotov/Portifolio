import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Twitter,
  Github,
  Linkedin,
  Mail,
  Instagram,
  Youtube,
  Twitch,
} from "lucide-react";
import { Link } from "react-router-dom";

const Home: React.FC = () => {
  const technologies = [
    { name: "React" },
    { name: "TypeScript" },
    { name: "JavaScript" },
    { name: "Node.js" },
    { name: "Tailwind CSS" },
    { name: "Figma" },
    { name: "Git" },
    { name: "MongoDB" },
    { name: "PostgreSQL" },
  ];
  const socialLinkshome = [
    { icon: Github, href: "https://github.com/Sollotov", label: "GitHub" },
    { icon: Twitter, href: "https://x.com/solotovreis", label: "Twitter" },
    {
      icon: Linkedin,
      href: "https://discord.gg/AwVtG8Fm6G",
      label: "LinkedIn",
    },
    { icon: Mail, href: "mailto:wesleyymedeiros0@gmail.com", label: "Email" },
    {
      icon: Instagram,
      href: "https://www.instagram.com/wesleyy.xs/",
      label: "Instagram",
    },
    {
      icon: Youtube,
      href: "https://www.youtube.com/@solotovreis",
      label: "YouTube",
    },
    { icon: Twitch, href: "https://www.twitch.tv/solotovmlk", label: "Twitch" },
    // Add more social links as needed
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-16"
    >
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-black">
        <div className="absolute inset-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32">
          <div className="text-center">
            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="text-4xl  text-white-500  md:text-2xl lg:text-6xl font-bold mb-8"
            >
              Olá, eu sou{" "}
              <a
                href=""
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-500 "
              >
                Wesley
              </a>
            </motion.h1>

            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto"
            >
              Desenvolvedor FrontEnd & Designer criando experiências digitais
              bonitas e funcionais que fazem a diferença.
            </motion.p>
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link
                to="/projetos"
                className="inline-flex items-center px-8 py-4 border border-gray-600 hover:border-gray-500 rounded-lg font-semibold transition-all duration-400 transform hover:scale-105"
              >
                Ver Meu Trabalho
                <ArrowRight className="ml-2 text-white" size={20} />
              </Link>
              <a
                href="https://discord.gg/AwVtG8Fm6G"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-8 py-4 border border-gray-600 hover:border-gray-500 rounded-lg font-semibold transition-all duration-400 transform hover:scale-105"
              >
                Minha Comunidade
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <div className="flex space-x-4 justify-center mb-6 ">
              {socialLinkshome.map((link) => {
                const Icon = link.icon;
                return (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg border border-gray-800  text-gray-400 hover:text-gray-200 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon size={20} className="text-secondary" />
                  </motion.a>
                );
              })}
            </div>

            <h2 className="text-3xl md:text-3xl font-bold mb-4">
              Tecnologias & Ferramentas
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Tecnologias e ferramentas que uso para dar vida às ideias
            </p>
          </motion.div>

          {/* Infinite Scroll Animation */}
          <div className="overflow-hidden">
            <motion.div
              className="flex space-x-8 animate-scroll-left"
              style={{ width: "calc(100% + 2rem)" }}
            >
              {[...technologies, ...technologies].map((tech, index) => (
                <motion.div
                  key={`${tech.name}-${index}`}
                  className="flex-shrink-0 flex items-center space-x-3 bg-backgraund backdrop-blur-sm rounded-lg px-4 py-2 border border-gray-600"
                  whileHover={{ scale: 1.05 }}
                >
                  <span className="text-lg font-medium whitespace-nowrap">
                    {tech.name}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Home;
