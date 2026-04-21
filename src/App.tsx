/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  ExternalLink, 
  Download, 
  ChevronRight, 
  CheckCircle2, 
  Trophy, 
  Award, 
  GraduationCap, 
  Briefcase, 
  Code, 
  Layout, 
  Instagram, 
  BarChart3, 
  Palette, 
  Smartphone,
  Facebook,
  Globe,
  Menu,
  X
} from 'lucide-react';

// --- Types ---
interface Skill {
  name: string;
  category: 'Marketing' | 'Social' | 'Tools' | 'Soft';
}

interface Experience {
  role: string;
  company: string;
  period: string;
  description: string[];
  metrics?: { label: string; value: string }[];
}

interface Project {
  title: string;
  category: string;
  result: string;
  details: string;
  image?: string;
}

interface Certification {
  title: string;
  issuer: string;
}

interface Achievement {
  title: string;
  subtitle: string;
}

// --- Data ---
const SKILLS: Skill[] = [
  { name: 'SEO', category: 'Marketing' },
  { name: 'PPC', category: 'Marketing' },
  { name: 'Social Media Marketing', category: 'Marketing' },
  { name: 'Email Marketing', category: 'Marketing' },
  { name: 'Content Strategy', category: 'Marketing' },
  { name: 'Content Calendar', category: 'Social' },
  { name: 'Instagram & Reels', category: 'Social' },
  { name: 'Community Management', category: 'Social' },
  { name: 'Performance Optimization', category: 'Social' },
  { name: 'Canva', category: 'Tools' },
  { name: 'Figma', category: 'Tools' },
  { name: 'Google Analytics', category: 'Tools' },
  { name: 'HubSpot', category: 'Tools' },
  { name: 'SEMrush', category: 'Tools' },
  { name: 'Meta Business Suite', category: 'Tools' },
  { name: 'ManyChat', category: 'Tools' },
  { name: 'VN App', category: 'Tools' },
  { name: 'Google Trends', category: 'Tools' },
  { name: 'Creativity', category: 'Soft' },
  { name: 'Communication', category: 'Soft' },
  { name: 'Adaptability', category: 'Soft' },
  { name: 'Time Management', category: 'Soft' },
];

const EXPERIENCES: Experience[] = [
  {
    role: 'Social Media Intern',
    company: 'National Nutrition and Wellness Academy (@nnwa.official)',
    period: 'Jan 2026 – Present',
    description: [
      'Managing daily content creation for Instagram & Facebook.',
      'Developing UGC reels and high-engagement video content.',
      'Designing carousels and visual assets.',
      'Performing competitor analysis and strategy refinement.',
      'Optimizing captions and hashtags for reach.',
      'Tracking and reporting performance metrics.'
    ],
    metrics: [
      { label: 'Engagement Growth', value: 'Active' },
      { label: 'Content Consistency', value: '100%' },
    ]
  }
];

const PROJECTS: Project[] = [
  {
    title: 'Google Ads Campaign',
    category: 'Digital Marketing',
    result: '+30% ROI',
    details: 'Achieved a 25% reduction in CPC through targeted keyword optimization and A/B testing.'
  },
  {
    title: 'Website Content Strategy',
    category: 'Content Marketing',
    result: '+40% Traffic',
    details: 'Developed a comprehensive content strategy that drove significant website growth.'
  },
  {
    title: 'Social Media Growth (NNWA)',
    category: 'Social Media',
    result: 'UGC Focus',
    details: 'Implementing reels and engagement strategies to build a cohesive brand identity.'
  },
  {
    title: 'UI/UX Design Concepts',
    category: 'Design',
    result: 'Designathon',
    details: 'Participation in design sprints creating user-centric interfaces.'
  }
];

const CERTIFICATIONS: Certification[] = [
  { title: 'Google Ads Certification', issuer: 'Google' },
  { title: 'Excel for Beginners', issuer: 'Great Learning' },
  { title: 'Canva Essentials', issuer: 'Digital Academy' },
  { title: 'Build Website with AI', issuer: 'Online Learning' },
  { title: 'Intro to Generative AI Studio', issuer: 'Google Cloud' },
];

const ACHIEVEMENTS: Achievement[] = [
  { title: 'Rising Star', subtitle: '1st Semester Award' },
  { title: 'Digiscape', subtitle: '2nd Position' },
  { title: 'Case Quest', subtitle: 'Runner Up' },
  { title: '24hr Designathon', subtitle: 'Participant' },
  { title: 'Youth Carnival', subtitle: 'Volunteer' },
];

const EDUCATION = [
  {
    degree: 'BBA Digital Marketing',
    period: '2024–2028',
    institution: 'Inspiria Knowledge Campus'
  },
  {
    degree: 'Class 12',
    period: 'Completed',
    institution: 'Kendriya Vidyalaya, Raninagar'
  },
  {
    degree: 'Class 10',
    period: 'Completed',
    institution: 'Kendriya Vidyalaya, Raninagar'
  }
];

// --- Sub-components ---

const SectionTitle = ({ children, subtitle }: { children: React.ReactNode; subtitle?: string }) => (
  <div className="mb-12 text-center">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-4xl md:text-[42px] leading-[1.1] font-display font-bold text-theme-ink tracking-tight mb-4"
    >
      {children}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-purple-600 font-bold tracking-widest uppercase text-xs"
      >
        {subtitle}
      </motion.p>
    )}
    <motion.div 
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "circOut", delay: 0.2 }}
      className="h-1 w-16 bg-purple-500 mx-auto mt-6 rounded-full"
    />
  </div>
);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Work', href: '#work' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.a 
          href="#"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-display font-black text-theme-ink flex items-center gap-2"
        >
          <div className="w-10 h-10 bg-theme-accent rounded-xl flex items-center justify-center text-white text-xl shadow-md">RU</div>
          <span className="hidden md:block tracking-tight">Rishali.</span>
        </motion.a>

        <ul className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a 
                href={link.href}
                className="text-theme-ink font-semibold text-sm hover:text-theme-accent transition-colors tracking-wide"
              >
                {link.name}
              </a>
            </li>
          ))}
          <li>
            <a 
              href="#contact" 
              className="px-5 py-2.5 bg-theme-accent text-white rounded-xl font-bold text-sm hover:bg-purple-700 transition-all shadow-md hover:shadow-lg"
            >
              Let&apos;s Talk
            </a>
          </li>
        </ul>

        <button 
          className="md:hidden text-theme-ink"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/10"
          >
            <ul className="py-6 px-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-lg font-medium text-lavender-900 block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

interface SkillCardProps {
  skill: Skill;
}

const SkillCard: React.FC<SkillCardProps> = ({ skill }) => {
  const getIcon = (category: string) => {
    switch (category) {
      case 'Marketing': return <BarChart3 size={18} />;
      case 'Social': return <Instagram size={18} />;
      case 'Tools': return <Smartphone size={18} />;
      default: return <Palette size={18} />;
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -5 }}
      viewport={{ once: true }}
      className="px-4 py-3 glass rounded-xl flex items-center gap-3 group cursor-default transition-all hover:bg-white/50 shadow-xs"
    >
      <div className="text-purple-500 group-hover:text-theme-accent group-hover:scale-110 transition-all">
        {getIcon(skill.category)}
      </div>
      <span className="font-bold text-theme-ink text-xs uppercase tracking-wider">{skill.name}</span>
    </motion.div>
  );
};

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        whileHover={{ y: -10 }}
        viewport={{ once: true }}
        onClick={() => setIsOpen(true)}
        className="glass rounded-[32px] overflow-hidden group cursor-pointer h-full flex flex-col"
      >
        <div className="h-48 bg-linear-to-br from-purple-100 to-violet-200 relative">
          <div className="absolute inset-0 flex items-center justify-center text-white/50 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity">
            <ExternalLink size={32} />
          </div>
          <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold text-theme-accent uppercase tracking-widest">
            {project.category}
          </div>
        </div>
        <div className="p-8 flex-1 flex flex-col">
          <div className="mb-4">
            <h3 className="text-xl font-display font-bold text-theme-ink group-hover:text-theme-accent transition-colors mb-2 tracking-tight">
              {project.title}
            </h3>
            <div className="text-2xl font-black text-purple-600 mb-4">{project.result}</div>
            <p className="text-theme-body text-sm leading-relaxed line-clamp-3">{project.details}</p>
          </div>
          <div className="mt-auto flex items-center text-theme-ink text-sm font-bold group-hover:gap-2 transition-all">
            Learn More <ChevronRight size={18} />
          </div>
        </div>
      </motion.div>

      {/* Modal */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-[#2d1b4d]/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl glass rounded-[40px] overflow-hidden max-h-[90vh] flex flex-col"
            >
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-white/20 border border-white/40 flex items-center justify-center hover:bg-white/40 transition-colors"
              >
                <X size={24} />
              </button>
              <div className="h-64 bg-linear-to-br from-purple-200 to-violet-400 shrink-0" />
              <div className="p-10 overflow-y-auto">
                <span className="inline-block px-3 py-1 bg-purple-50 text-purple-600 text-[10px] font-bold rounded-full mb-4 uppercase tracking-widest">
                  {project.category}
                </span>
                <h3 className="text-3xl md:text-4xl font-display font-bold text-theme-ink mb-4 tracking-tight">{project.title}</h3>
                <div className="text-4xl font-black text-purple-600 mb-6">{project.result}</div>
                <div className="space-y-4 text-theme-body leading-relaxed text-base">
                  <p>{project.details}</p>
                  <p>In this project, I leveraged data-driven insights to maximize efficiency and drive measurable business impact. My focus was on creating a seamless blend of aesthetic design and strategic performance.</p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

// --- Main Pages ---

export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-violet-200">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 px-6">
        <div className="absolute top-0 left-0 w-full h-full -z-10" style={{ background: 'radial-gradient(circle at 10% 20%, rgba(233, 213, 255, 0.6) 0%, rgba(245, 243, 255, 0.3) 90%), #fdfbff' }} />
        
        {/* Animated Background Blobs */}
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-20 -left-20 w-[40rem] h-[40rem] bg-purple-100/30 rounded-full blur-3xl"
        />
        <motion.div 
          animate={{ scale: [1, 1.3, 1], rotate: [0, -90, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-20 -right-20 w-[40rem] h-[40rem] bg-violet-100/30 rounded-full blur-3xl"
        />

        <div className="max-w-5xl mx-auto text-center relative">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-8 inline-block"
          >
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-theme-accent shadow-xl shadow-purple-200 flex items-center justify-center text-white text-3xl md:text-4xl font-display font-black transform rotate-12 transition-transform hover:rotate-0 duration-500">
              RU
            </div>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-purple-600 font-bold tracking-widest uppercase text-xs md:text-sm mb-6"
          >
            Social Media Manager & Graphic Designer
          </motion.p>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-6xl md:text-[92px] font-display font-bold text-theme-ink mb-8 leading-[1.05] tracking-tight"
          >
            Rishali<br/><span className="text-gradient">Upadhyay.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-lg md:text-2xl text-theme-body font-medium mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Crafting digital narratives through strategic marketing and human-centric design. Turning engagement into growth.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col md:flex-row gap-6 justify-center items-center"
          >
            <a href="#work" className="px-10 py-4 bg-theme-accent text-white rounded-xl font-bold text-lg hover:bg-purple-700 transition-all shadow-lg hover:animate-pulse flex items-center gap-2">
              View Work <ChevronRight size={20} />
            </a>
            <button className="px-10 py-4 bg-white/60 border border-purple-100 rounded-xl font-bold text-lg text-purple-700 transition-all hover:bg-white/80 flex items-center gap-2">
              Download CV <Download size={20} />
            </button>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mt-24 text-lavender-400"
          >
            <div className="w-6 h-10 border-2 border-lavender-400 rounded-full mx-auto relative">
              <div className="w-1 h-2 bg-lavender-400 rounded-full absolute top-2 left-1/2 -translate-x-1/2" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square bg-theme-bg rounded-[32px] overflow-hidden relative group shadow-lg">
                <img 
                  src="https://picsum.photos/seed/portrait/800/800" 
                  alt="Rishali Upadhyay" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-theme-ink/10 mix-blend-overlay group-hover:opacity-0 transition-opacity" />
              </div>
              <div className="absolute -bottom-10 -right-10 p-8 glass rounded-[32px] hidden md:block">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-theme-accent rounded-xl flex items-center justify-center text-white shadow-lg">
                    <CheckCircle2 />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-theme-ink tracking-tight">Career Focused</div>
                    <div className="text-xs font-bold text-purple-600 uppercase tracking-widest mt-1">Marketing Expert</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <div>
              <SectionTitle subtitle="About Me">Human-centric strategy</SectionTitle>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="space-y-6 text-base text-theme-body leading-relaxed"
              >
                <p>
                  As a passionate <span className="font-bold text-theme-ink underline decoration-purple-200 underline-offset-4">BBA Digital Marketing</span> student at Inspiria Knowledge Campus, I thrive at the intersection of creativity and performance. My goal is to build impactful digital identities.
                </p>
                <p>
                  My journey is driven by a deep curiosity for social media trends and strategic UI/UX. I don&apos;t just create content; I craft narratives that drive <span className="font-bold text-theme-ink italic">engagement and growth</span>.
                </p>
                <div className="grid grid-cols-2 gap-6 pt-6">
                  <div className="flex gap-4 items-start">
                    <div className="p-3 bg-purple-50 rounded-xl text-theme-accent">
                      <Layout size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-theme-ink text-sm">Graphic Design</h4>
                      <p className="text-[11px] text-gray-500 font-medium">Assets via Canva & Figma.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="p-3 bg-violet-50 rounded-xl text-violet-600">
                      <Smartphone size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-theme-ink text-sm">Social Strategy</h4>
                      <p className="text-[11px] text-gray-500 font-medium">Performance-driven content.</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6 bg-theme-bg relative">
        <div className="max-w-7xl mx-auto">
          <SectionTitle subtitle="Expertise">Skill Matrix</SectionTitle>
          
          <div className="space-y-12">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6 flex items-center gap-2">
                <BarChart3 size={14} className="text-purple-400" /> Digital Marketing
              </h3>
              <div className="flex flex-wrap gap-4">
                {SKILLS.filter(s => s.category === 'Marketing').map(s => <SkillCard key={s.name} skill={s} />)}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6 flex items-center gap-2">
                <Instagram size={14} className="text-purple-400" /> Social & Strategy
              </h3>
              <div className="flex flex-wrap gap-4">
                {SKILLS.filter(s => s.category === 'Social').map(s => <SkillCard key={s.name} skill={s} />)}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6 flex items-center gap-2">
                  <Smartphone size={14} className="text-purple-400" /> Professional Tools
                </h3>
                <div className="flex flex-wrap gap-4">
                  {SKILLS.filter(s => s.category === 'Tools').map(s => <SkillCard key={s.name} skill={s} />)}
                </div>
              </div>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6 flex items-center gap-2">
                  <Palette size={14} className="text-purple-400" /> Creative Qualities
                </h3>
                <div className="flex flex-wrap gap-4">
                  {SKILLS.filter(s => s.category === 'Soft').map(s => <SkillCard key={s.name} skill={s} />)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <SectionTitle subtitle="Professional Journey">Professional Experience</SectionTitle>
          
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-purple-100 transform md:-translate-x-1/2" />

            {EXPERIENCES.map((exp, idx) => (
              <motion.div 
                key={exp.company}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`relative mb-12 flex flex-col md:flex-row ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 top-0 w-6 h-6 bg-theme-accent border-4 border-white rounded-full transform -translate-x-1/2 z-10 shadow-md shadow-purple-200" />
                
                <div className="md:w-1/2 pl-12 md:pl-0 md:px-12">
                  <div className="glass p-8 rounded-[32px] hover:shadow-lg transition-all">
                    <span className="text-gray-400 font-bold text-[10px] uppercase tracking-widest mb-2 block">{exp.period}</span>
                    <h3 className="text-xl font-display font-bold text-theme-ink mb-1 tracking-tight">{exp.role}</h3>
                    <div className="text-sm font-bold text-theme-accent mb-6 uppercase tracking-tight">{exp.company}</div>
                    
                    <ul className="space-y-3 mb-8">
                      {exp.description.map((item, i) => (
                        <li key={i} className="flex gap-3 text-theme-body text-sm leading-relaxed italic">
                          <div className="shrink-0 mt-1.5"><CheckCircle2 size={14} className="text-purple-300" /></div>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {exp.metrics && (
                      <div className="grid grid-cols-2 gap-4 border-t border-purple-100 pt-6">
                        {exp.metrics.map(m => (
                          <div key={m.label}>
                            <div className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">{m.label}</div>
                            <div className="text-lg font-black text-theme-ink tracking-tight">{m.value}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <div className="md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="py-24 px-6 bg-theme-bg">
        <div className="max-w-7xl mx-auto">
          <SectionTitle subtitle="Case Projects">Selected Highlights</SectionTitle>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROJECTS.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>

          <div className="mt-16 text-center">
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="glass p-12 rounded-[40px] bg-theme-accent text-white shadow-xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-10 opacity-10"><Instagram size={200} /></div>
              <h3 className="text-3xl md:text-5xl font-display font-bold mb-6 relative tracking-tight">Ready to scale growth?</h3>
              <p className="text-lg text-purple-100 mb-10 max-w-2xl mx-auto relative font-medium">
                I help brands grow by combining data-driven strategy with human-centric visual storytelling.
              </p>
              <a href="#contact" className="px-12 py-5 bg-white text-purple-700 rounded-xl font-bold text-xl hover:bg-purple-50 transition-all hover:scale-105 active:scale-95 inline-block relative shadow-lg">
                Start a Conversation
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Education & Certs */}
      <section className="py-24 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20">
            {/* Education */}
            <div>
              <SectionTitle subtitle="Academic">Background</SectionTitle>
              <div className="space-y-8">
                {EDUCATION.map((edu, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-6 group"
                  >
                    <div className="w-14 h-14 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600 shrink-0 group-hover:bg-theme-accent group-hover:text-white transition-all shadow-xs">
                      <GraduationCap size={24} />
                    </div>
                    <div>
                      <span className="text-gray-400 font-bold text-[10px] uppercase tracking-widest">{edu.period}</span>
                      <h4 className="text-lg font-display font-bold text-theme-ink tracking-tight mb-1">{edu.degree}</h4>
                      <p className="text-xs text-theme-body font-medium">{edu.institution}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div>
              <SectionTitle subtitle="Recognition">Honors</SectionTitle>
              <div className="grid sm:grid-cols-2 gap-4">
                {ACHIEVEMENTS.map((ach, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.05, rotate: i % 2 === 0 ? 1 : -1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="glass p-6 rounded-[32px] flex items-center gap-4 group"
                  >
                    <div className="w-12 h-12 bg-violet-50 rounded-xl flex items-center justify-center text-violet-600 group-hover:bg-violet-600 group-hover:text-white transition-all shadow-xs">
                      <Award size={22} />
                    </div>
                    <div>
                      <h4 className="font-bold text-theme-ink text-sm tracking-tight">{ach.title}</h4>
                      <p className="text-[9px] text-purple-500 font-bold uppercase tracking-widest">{ach.subtitle}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-12">
                <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">Expert Certifications</h3>
                <div className="flex flex-wrap gap-2">
                  {CERTIFICATIONS.map((cert, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      className="px-4 py-2 bg-white rounded-full border border-purple-100 text-purple-600 text-[10px] font-bold flex items-center gap-2 hover:border-purple-300 transition-colors shadow-xs"
                    >
                      <Trophy size={14} className="text-amber-500" />
                      {cert.title}
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-theme-bg overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <SectionTitle subtitle="Connect">Get in Touch</SectionTitle>
          
          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl md:text-4xl font-display font-bold text-theme-ink mb-8 tracking-tight">Got a project? Let&apos;s build something great.</h3>
              
              <div className="space-y-6 mb-12">
                <div className="flex items-center gap-6 group">
                  <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-theme-accent group-hover:bg-theme-accent group-hover:text-white transition-all shadow-xs">
                    <Mail size={20} />
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Email address</div>
                    <a href="mailto:rishali.u.1624@inspiria.edu.in" className="text-lg font-bold text-theme-ink hover:text-theme-accent transition-colors tracking-tight">
                      rishali.u.1624@inspiria.edu.in
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-6 group">
                  <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-theme-accent group-hover:bg-theme-accent group-hover:text-white transition-all shadow-xs">
                    <Phone size={20} />
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Phone number</div>
                    <a href="tel:9647281768" className="text-lg font-bold text-theme-ink hover:text-theme-accent transition-colors tracking-tight">
                      +91 9647281768
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-6 group">
                  <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-theme-accent group-hover:bg-theme-accent group-hover:text-white transition-all shadow-xs">
                    <Globe size={20} />
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Portfolio site</div>
                    <a href="https://nnwa.in" target="_blank" rel="noopener noreferrer" className="text-lg font-bold text-theme-ink hover:text-theme-accent transition-colors tracking-tight">
                      nnwa.in
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <a href="#" className="w-11 h-11 glass rounded-xl flex items-center justify-center text-theme-accent hover:bg-theme-accent hover:text-white transition-all shadow-xs">
                  <Linkedin size={20} />
                </a>
                <a href="#" className="w-11 h-11 glass rounded-xl flex items-center justify-center text-theme-accent hover:bg-theme-accent hover:text-white transition-all shadow-xs">
                  <Instagram size={20} />
                </a>
                <a href="#" className="w-11 h-11 glass rounded-xl flex items-center justify-center text-theme-accent hover:bg-theme-accent hover:text-white transition-all shadow-xs">
                  <Facebook size={20} />
                </a>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass p-10 rounded-[40px]"
            >
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
                    <input type="text" className="w-full bg-white/50 border border-purple-50 rounded-xl px-6 py-4 outline-hidden focus:border-purple-300 transition-all font-medium text-sm" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
                    <input type="email" className="w-full bg-white/50 border border-purple-50 rounded-xl px-6 py-4 outline-hidden focus:border-purple-300 transition-all font-medium text-sm" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Subject</label>
                  <input type="text" className="w-full bg-white/50 border border-purple-50 rounded-xl px-6 py-4 outline-hidden focus:border-purple-300 transition-all font-medium text-sm" placeholder="Brand Strategy" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Message</label>
                  <textarea rows={5} className="w-full bg-white/50 border border-purple-50 rounded-xl px-6 py-4 outline-hidden focus:border-purple-300 transition-all font-medium resize-none text-sm" placeholder="Tell me about your project..."></textarea>
                </div>
                <button type="submit" className="w-full py-5 bg-theme-accent text-white rounded-xl font-bold text-lg hover:bg-purple-700 transition-all shadow-lg">
                  Send Message
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-purple-50 bg-white text-center">
        <div className="max-w-7xl mx-auto">
          <div className="text-4xl font-display font-black text-theme-ink tracking-tighter mb-6">RU.</div>
          <p className="text-gray-400 mb-8 max-w-md mx-auto font-bold text-xs uppercase tracking-widest">
            Crafting Digital Narratives Since 2024
          </p>
          <div className="flex justify-center gap-8 mb-12 font-bold text-xs uppercase tracking-widest">
            <a href="#about" className="text-theme-body hover:text-theme-ink transition-colors">About</a>
            <a href="#work" className="text-theme-body hover:text-theme-ink transition-colors">Work</a>
            <a href="#contact" className="text-theme-body hover:text-theme-ink transition-colors">Contact</a>
          </div>
          <div className="text-[10px] text-gray-300 font-bold uppercase tracking-widest">
            © {new Date().getFullYear()} Rishali Upadhyay. Built for growth.
          </div>
        </div>
      </footer>
    </div>
  );
}
