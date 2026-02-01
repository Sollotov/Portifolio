import React from "react";
import { motion } from "framer-motion";
import { Github, Twitter, Instagram, Mail } from "lucide-react";

const Footer: React.FC = () => {
  const socialLinks = [
    { icon: Github, href: "https://github.com/Wesleyyxs", label: "GitHub" },
    { icon: Twitter, href: "https://x.com/solotovreis", label: "Twitter" },
    {
      icon: Instagram,
      href: "https://www.instagram.com/wesleyy.xs/",
      label: "Instagram",
    },
    { icon: Mail, href: "mailto:wesleyymedeiros0@gmail.com", label: "Email" },
  ];

  return (
    <footer className="bg-black border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-gray-400">© Wesley 2026 🤞</p>
          </div>
          <div className="flex space-x-4">
            {socialLinks.map((link) => {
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
        </div>
      </div>
    </footer>
  );
};

export default Footer;
