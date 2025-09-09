import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { FaBriefcase } from 'react-icons/fa';

export default function SocialLinks({ contact }) {
  return (
    <div className="flex items-center gap-2">
      {/* GitHub */}
      <a
        href={contact.github}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-gray-700/40 to-gray-800/30 border border-gray-500/50 backdrop-blur-md hover:bg-gray-800 hover:text-white hover:shadow-[0_0_15px_rgba(75,85,99,0.8)] hover:border-gray-400 transition-all duration-300 group hover:scale-110 hover:-translate-y-0.5 active:scale-95"
        title="GitHub"
      >
        <FaGithub className="w-3 h-3 text-gray-300 group-hover:text-white transition-colors duration-300" />
      </a>

      {/* LinkedIn */}
      <a
        href={contact.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600/40 to-blue-700/30 border border-blue-500/50 backdrop-blur-md hover:bg-blue-600 hover:text-white hover:shadow-[0_0_15px_rgba(59,130,246,0.8)] hover:border-blue-400 transition-all duration-300 group hover:scale-110 hover:-translate-y-0.5 active:scale-95"
        title="LinkedIn"
      >
        <FaLinkedin className="w-3 h-3 text-blue-300 group-hover:text-white transition-colors duration-300" />
      </a>

      {/* Upwork */}
      <a
        href={contact.upwork}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-green-600/40 to-green-700/30 border border-green-500/50 backdrop-blur-md hover:bg-green-600 hover:text-white hover:shadow-[0_0_15px_rgba(34,197,94,0.8)] hover:border-green-400 transition-all duration-300 group hover:scale-110 hover:-translate-y-0.5 active:scale-95"
        title="Upwork"
      >
        <FaBriefcase className="w-3 h-3 text-green-300 group-hover:text-white transition-colors duration-300" />
      </a>

      {/* Email - Mobile Only */}
      <a
        href={`mailto:${contact.email}`}
        className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-red-500/40 to-red-600/30 border border-red-400/50 backdrop-blur-md hover:bg-red-500 hover:text-white hover:shadow-[0_0_15px_rgba(239,68,68,0.8)] hover:border-red-400 transition-all duration-300 group hover:scale-110 hover:-translate-y-0.5 active:scale-95 md:hidden"
        title="Email"
      >
        <FaEnvelope className="w-3 h-3 text-red-300 group-hover:text-white transition-colors duration-300" />
      </a>
    </div>
  );
} 