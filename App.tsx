
import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Facebook, Instagram, Linkedin, Code, Layout, Cpu, Target, Users, 
  ArrowRight, Github, Mail, MapPin, ChevronRight, CheckCircle, Phone, Video,
  Terminal, Monitor, Figma, Quote, BarChart, FileText
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECTS, EXPERIENCES, SKILLS, SERVICES, BLOG_POSTS, TESTIMONIALS } from './constants';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('HOME');
  const [scrollProgress, setScrollProgress] = useState(0);

  const SOCIAL_LINKS = {
    facebook: "https://www.facebook.com/twaqi.hasan",
    instagram: "https://www.instagram.com/twaqi",
    linkedin: "#" 
  };

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.pageYOffset / totalScroll) * 100;
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const navLinks = [
    { name: 'HOME', id: 'HOME' },
    { name: 'FEATURES', id: 'FEATURES' },
    { name: 'PORTFOLIO', id: 'PORTFOLIO' },
    { name: 'RESUME', id: 'RESUME' },
    { name: 'SKILLS', id: 'SKILLS' },
    { name: 'BLOG', id: 'BLOG' },
    { name: 'CONTACT', id: 'CONTACT' },
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'code': return <Code className="w-8 h-8" />;
      case 'layout': return <Layout className="w-8 h-8" />;
      case 'cpu': return <Cpu className="w-8 h-8" />;
      case 'target': return <Target className="w-8 h-8" />;
      case 'users': return <Users className="w-8 h-8" />;
      case 'zap': return <Video className="w-8 h-8" />;
      case 'bar-chart': return <BarChart className="w-8 h-8" />;
      case 'search': return <FileText className="w-8 h-8" />;
      default: return <Code className="w-8 h-8" />;
    }
  };

  const handlePageChange = (pageId: string) => {
    setCurrentPage(pageId);
    setIsMenuOpen(false);
  };

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  const Hero = () => (
    <div className="flex flex-col-reverse lg:flex-row items-center gap-10 lg:gap-20 py-10 lg:py-20 min-h-[80vh]">
      <div className="lg:w-7/12">
        <div className="tracking-[3px] uppercase text-[14px] font-medium text-[#c4cfde] mb-6 font-montserrat">WELCOME TO MY WORLD</div>
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight font-montserrat">
          Hi, I'm <span className="text-[#00d166]">Twaqi Hasan</span><br />
          <span className="text-3xl md:text-5xl">a Computer Specialist.</span>
        </h1>
        <p className="text-lg text-[#c4cfde] leading-8 max-w-2xl mb-12 opacity-80">
          Passionate Science student based in Dhaka, seeking part-time professional opportunities. 
          Expert in documentation, fast typing, and basic video editing. 
          I focus on delivering high-quality results with teamwork and effective communication.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-10">
          <div>
            <h4 className="text-[14px] tracking-widest uppercase font-medium text-white mb-6 font-montserrat">FIND WITH ME</h4>
            <div className="flex gap-5">
              <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" className="inbio-card w-14 h-14 flex items-center justify-center text-white hover:text-[#00d166] transition-all"><Facebook size={20} /></a>
              <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="inbio-card w-14 h-14 flex items-center justify-center text-white hover:text-[#00d166] transition-all"><Instagram size={20} /></a>
              <a href={SOCIAL_LINKS.linkedin} className="inbio-card w-14 h-14 flex items-center justify-center text-white hover:text-[#00d166] transition-all"><Linkedin size={20} /></a>
            </div>
          </div>
          <div>
            <h4 className="text-[14px] tracking-widest uppercase font-medium text-white mb-6 font-montserrat">BEST SKILL ON</h4>
            <div className="flex gap-5">
              <div title="Documentation" className="inbio-card w-14 h-14 flex items-center justify-center text-[#00d166]"><FileText size={20} /></div>
              <div title="Video Editing" className="inbio-card w-14 h-14 flex items-center justify-center text-[#00d166]"><Video size={20} /></div>
              <div title="Fast Typing" className="inbio-card w-14 h-14 flex items-center justify-center text-[#00d166]"><Monitor size={20} /></div>
            </div>
          </div>
        </div>
      </div>
      <div className="lg:w-5/12 w-full flex justify-center lg:justify-end">
        <div className="relative group max-w-md w-full">
          <div className="inbio-card w-full aspect-[4/5] overflow-hidden rounded-2xl border border-[#32363b] relative z-10">
            <img 
              src="https://lh3.googleusercontent.com/d/1al2IKmE1Hx2fyaV3SIcotGjSlmqlvUqA" 
              alt="Twaqi Hasan" 
              className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110" 
            />
          </div>
          <div className="absolute -bottom-6 -right-4 p-6 inbio-card hidden md:block z-20 border border-[#32363b]">
            <span className="text-[#00d166] font-bold text-lg block font-montserrat">Science Background</span>
            <span className="text-[10px] uppercase tracking-widest font-bold opacity-60">Academic Focus</span>
          </div>
        </div>
      </div>
    </div>
  );

  const Features = () => (
    <div className="py-20 border-t border-[#121415]">
      <div className="text-center mb-16">
        <span className="text-[#00d166] tracking-[2px] font-medium uppercase font-montserrat">FEATURES</span>
        <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 uppercase font-montserrat">What I Do</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES.map((service) => (
          <div key={service.id} className="inbio-card p-10 group cursor-default">
            <div className="text-[#00d166] mb-8 transition-transform group-hover:-translate-y-2">
              {getIcon(service.icon)}
            </div>
            <h3 className="text-2xl font-bold text-white mb-6 font-montserrat">{service.title}</h3>
            <p className="leading-7 opacity-80">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );

  const Portfolio = () => (
    <div className="py-20 border-t border-[#121415]">
      <div className="text-center mb-16">
        <span className="text-[#00d166] tracking-[2px] font-medium uppercase font-montserrat">VISIT MY WORK AND PROJECTS</span>
        <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 uppercase font-montserrat">My Portfolio</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {PROJECTS.map((project) => (
          <div key={project.id} className="inbio-card p-8 group cursor-pointer">
            <div className="overflow-hidden rounded-xl mb-6 aspect-video">
              <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>
            <div className="flex justify-between items-center mb-4">
              <span className="text-[#00d166] text-[12px] font-medium tracking-widest uppercase font-montserrat">{project.category}</span>
              <div className="flex items-center space-x-2 text-xs opacity-60">
                <Target size={14} /> <span>{project.tags[0]}</span>
              </div>
            </div>
            <h3 className="text-xl font-bold text-white mb-4 group-hover:text-[#00d166] transition-colors font-montserrat">
              {project.title} <ArrowRight size={18} className="inline ml-1" />
            </h3>
          </div>
        ))}
      </div>
    </div>
  );

  const Resume = () => (
    <div className="py-20 border-t border-[#121415]">
      <div className="text-center mb-16">
        <span className="text-[#00d166] tracking-[2px] font-medium uppercase font-montserrat">EDUCATIONAL BACKGROUND</span>
        <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 uppercase font-montserrat">My Resume</h2>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-10">
          <h3 className="text-3xl font-bold text-white mb-10 border-l-4 border-[#00d166] pl-6 uppercase font-montserrat">Education</h3>
          {EXPERIENCES.map((exp) => (
            <div key={exp.id} className="inbio-card p-10 relative">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h4 className="text-2xl font-bold text-white font-montserrat">{exp.role}</h4>
                  <span className="text-sm opacity-60 mt-1 block">{exp.company}</span>
                </div>
                <span className="px-4 py-1 inbio-btn-accent text-xs font-bold rounded-md font-montserrat">{exp.duration}</span>
              </div>
              <ul className="space-y-3 opacity-80">
                {exp.achievements.map((a, idx) => (
                  <li key={idx} className="text-sm">• {a}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="space-y-10">
          <h3 className="text-3xl font-bold text-white mb-10 border-l-4 border-[#00d166] pl-6 uppercase font-montserrat">Goals</h3>
          <div className="inbio-card p-10">
            <h4 className="text-2xl font-bold text-white mb-6 font-montserrat">Career Objective</h4>
            <p className="opacity