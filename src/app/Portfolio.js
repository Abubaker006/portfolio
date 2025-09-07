"use client";
import React, { useState, useEffect } from 'react';
import { ChevronDown, Mail, Phone, MapPin, Github, Linkedin, Globe, Code, Briefcase, GraduationCap, Award, User, Menu, X, ExternalLink, ArrowRight, Download, Link } from 'lucide-react';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState('default');

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);

      const sections = ['hero', 'about', 'skills', 'experience', 'projects', 'contact'];
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });

      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const skills = {
    frontend: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'Vue.js', 'React Native', 'WinUI3', 'Tailwind CSS', 'Material-UI', 'Antd'],
    backend: ['Node.js', 'Express', 'NestJS', 'MongoDB', 'Firebase', 'MySQL', 'MSSQL', 'REST APIs', 'Microservices'],
    tools: ['Git', 'CI/CD', 'Vercel', 'Railway', 'Render', 'Playwright', 'Jest', 'NUnit', 'Selenium'],
    concepts: ['OOP', 'Distributed Systems', 'Full-Stack Development', 'Mobile Development', 'Desktop Development']
  };

  const projects = [
    {
      title: 'HireSwift',
      description: 'AI-powered assessment platform with real-time proctoring, LLM-based evaluation, and face verification',
      tech: ['React', 'Node.js', 'face-api.js', 'AI/ML'],
      status: 'Final Year Project',
      period: '5/2025 - Present',
      highlight: true
    },
    {
      title: 'Report Validator for HireSwift',
      description: 'Blockchain project utilizing Ethereum smart contracts and MetaMask wallet for report validation',
      tech: ['Blockchain', 'Ethereum', 'Smart Contracts', 'MetaMask'],
      status: 'Completed',
      period: '6/2025'
    },
    {
      title: 'DoLife ERP',
      description: 'Frontend modules for mid-scale ERP system with dynamic forms and role-based dashboards',
      tech: ['Next.js', 'React', 'UI/UX'],
      status: 'In Development',
      period: 'Present'
    },
    {
      title: 'Lockstop (Embedded UI)',
      description: 'Frontend integration with map rendering, turn-by-turn navigation, and mobile app maintenance',
      tech: ['React Native', 'Maps API', 'Navigation'],
      status: 'Active',
      period: 'Dec 2024 - Present'
    },
    {
      title: 'Formula-1 Team Manager',
      description: 'Desktop application with complete project management and team coordination features',
      tech: ['WinUI3', 'C#', 'MongoDB', 'NUnit'],
      status: 'Completed',
      period: 'Term Project'
    }
  ];

  const handleMouseEnter = (variant) => {
    setCursorVariant(variant);
  };

  const handleMouseLeave = () => {
    setCursorVariant('default');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 overflow-x-hidden relative">
      {/* Custom Cursor */}
      <div
        className={`fixed top-0 left-0 pointer-events-none z-50 transition-all duration-300 ${cursorVariant === 'text' ? 'w-16 h-16 bg-blue-500/20 rounded-full' :
            cursorVariant === 'button' ? 'w-12 h-12 bg-slate-800 rounded-full' :
              'w-8 h-8 bg-slate-800/50 rounded-full'
          }`}
        style={{
          left: mousePosition.x - (cursorVariant === 'text' ? 32 : cursorVariant === 'button' ? 24 : 16),
          top: mousePosition.y - (cursorVariant === 'text' ? 32 : cursorVariant === 'button' ? 24 : 16),
          transform: cursorVariant === 'button' ? 'scale(1.2)' : 'scale(1)',
        }}
      />

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${scrollY > 50 ? 'bg-white/90 backdrop-blur-xl shadow-xl border-b border-slate-200/50' : 'bg-transparent'
        }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div
              className="text-2xl font-bold text-slate-800 cursor-pointer transition-all duration-300 hover:text-blue-600"
              onMouseEnter={() => handleMouseEnter('text')}
              onMouseLeave={handleMouseLeave}
            >
              Muhammad Abubaker
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {['hero', 'about', 'skills', 'experience', 'projects', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  onMouseEnter={() => handleMouseEnter('button')}
                  onMouseLeave={handleMouseLeave}
                  className={`capitalize transition-all duration-300 hover:text-blue-600 relative group ${activeSection === section ? 'text-blue-600 font-semibold' : 'text-slate-700'
                    }`}
                >
                  {section === 'hero' ? 'home' : section}
                  <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full ${activeSection === section ? 'w-full' : ''
                    }`}></span>
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-slate-800 hover:text-blue-600 transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-slate-200/50 animate-fade-in">
            <div className="px-4 py-2 space-y-1">
              {['hero', 'about', 'skills', 'experience', 'projects', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="block w-full text-left py-3 px-3 capitalize hover:bg-blue-50 hover:text-blue-600 rounded-md transition-all duration-300"
                >
                  {section === 'hero' ? 'home' : section}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="absolute inset-0 bg-white/40"></div>

        {/* Floating elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-blue-100 rounded-full animate-float opacity-60"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-slate-200 rounded-full animate-float-delay opacity-60"></div>
        <div className="absolute bottom-40 left-20 w-12 h-12 bg-blue-200 rounded-full animate-float-delay-2 opacity-60"></div>

        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <div className="animate-slide-up">
            <h1
              className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 text-slate-800 tracking-tight"
              onMouseEnter={() => handleMouseEnter('text')}
              onMouseLeave={handleMouseLeave}
            >
              Muhammad Abubaker
              <span className="block text-4xl sm:text-5xl lg:text-6xl text-blue-600 mt-2">
                Naeem
              </span>
            </h1>
            <p
              className="text-xl sm:text-2xl text-slate-600 mb-8 leading-relaxed font-medium"
              onMouseEnter={() => handleMouseEnter('text')}
              onMouseLeave={handleMouseLeave}
            >
              Full-Stack Engineer & AI Integration Specialist
            </p>
            <p
              className="text-lg text-slate-500 mb-12 max-w-3xl mx-auto leading-relaxed"
              onMouseEnter={() => handleMouseEnter('text')}
              onMouseLeave={handleMouseLeave}
            >
              Crafting intelligent web applications with modern technologies. Specializing in React, Next.js,
              and AI-driven solutions with a focus on scalable architectures and exceptional user experiences.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => scrollToSection('projects')}
                onMouseEnter={() => handleMouseEnter('button')}
                onMouseLeave={handleMouseLeave}
                className="group bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
              >
                View My Work
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href="/muhammad-abubaker-naeem.pdf"
                download
                onMouseEnter={() => handleMouseEnter('button')}
                onMouseLeave={handleMouseLeave}
                className="group border-2 border-slate-300 text-slate-700 hover:bg-slate-800 hover:text-white hover:border-slate-800 px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
              >
                <Download size={20} />
                Download Resume
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown size={32} className="text-blue-600" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className="text-4xl lg:text-5xl font-bold mb-4 text-slate-800"
              onMouseEnter={() => handleMouseEnter('text')}
              onMouseLeave={handleMouseLeave}
            >
              About Me
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <p
                className="text-lg text-slate-600 leading-relaxed"
                onMouseEnter={() => handleMouseEnter('text')}
                onMouseLeave={handleMouseLeave}
              >
                I'm a dedicated Full-Stack Engineer with expertise in building scalable web applications
                using modern technologies. My experience encompasses frontend frameworks like React and Next.js,
                backend development with Node.js, and cutting-edge AI integration using advanced LLM prompts.
              </p>
              <p
                className="text-lg text-slate-600 leading-relaxed"
                onMouseEnter={() => handleMouseEnter('text')}
                onMouseLeave={handleMouseLeave}
              >
                Currently serving as an Associate Software Engineer at Intellicode, where I architect
                and develop complex ERP systems and mobile applications. My passion lies in creating
                AI-driven solutions, embedded systems integration, and delivering exceptional user experiences.
              </p>
              <div className="flex flex-wrap gap-6 pt-6">
                <div className="flex items-center gap-3 text-slate-600">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <MapPin size={20} className="text-blue-600" />
                  </div>
                  <span className="font-medium">Lahore, Pakistan</span>
                </div>
                <div className="flex items-center gap-3 text-slate-600">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <GraduationCap size={20} className="text-blue-600" />
                  </div>
                  <span className="font-medium">Software Engineering Graduate</span>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-8 border border-blue-100 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <h3 className="text-xl font-bold mb-4 text-blue-600">Education</h3>
                <div className="space-y-3">
                  <h4 className="font-semibold text-slate-800">Bachelor of Science in Software Engineering</h4>
                  <p className="text-slate-600">Lahore Garrison University</p>
                  <p className="text-slate-500">CGPA: 3.53 | 2021 - 2025</p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-8 border border-slate-200 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <h3 className="text-xl font-bold mb-4 text-slate-800">Current Role</h3>
                <div className="space-y-3">
                  <h4 className="font-semibold text-slate-800">Associate Software Engineer</h4>
                  <p className="text-slate-600">Intellicode</p>
                  <p className="text-slate-500">Aug 2024 - Present</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className="text-4xl lg:text-5xl font-bold mb-4 text-slate-800"
              onMouseEnter={() => handleMouseEnter('text')}
              onMouseLeave={handleMouseLeave}
            >
              Technical Expertise
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {Object.entries(skills).map(([category, skillList], index) => (
              <div
                key={category}
                className="bg-white rounded-xl p-8 border border-slate-200 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 group"
                style={{ animationDelay: `${index * 0.1}s` }}
                onMouseEnter={() => handleMouseEnter('button')}
                onMouseLeave={handleMouseLeave}
              >
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-300">
                  <Code size={24} className="text-blue-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold mb-6 text-slate-800">
                  {category === 'frontend' ? 'Frontend & UI' :
                    category === 'backend' ? 'Backend & DB' :
                      category === 'tools' ? 'Tools & Testing' : 'Concepts'}
                </h3>
                <div className="space-y-3">
                  {skillList.map((skill, skillIndex) => (
                    <div
                      key={skillIndex}
                      className="flex items-center gap-3 text-slate-600 hover:text-blue-600 transition-colors duration-300"
                    >
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                      <span className="text-sm font-medium">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className="text-4xl lg:text-5xl font-bold mb-4 text-slate-800"
              onMouseEnter={() => handleMouseEnter('text')}
              onMouseLeave={handleMouseLeave}
            >
              Professional Experience
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-10 border border-blue-100 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-8">
                <div className="flex-1">
                  <h3 className="text-3xl font-bold text-blue-600 mb-3">Associate Software Engineer</h3>
                  <p className="text-xl text-slate-700 mb-2 font-semibold">Intellicode</p>
                  <p className="text-slate-500 font-medium">Lahore, Punjab, Pakistan</p>
                </div>
                <div className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold mt-4 lg:mt-0 shadow-lg">
                  August 2024 - Present
                </div>
              </div>

              <div className="grid gap-6 mb-8">
                {[
                  "Architecting DoLife ERP using Next.js with advanced role-based dashboards, dynamic onboarding forms, and responsive UI components following modular frontend architecture principles.",
                  "Leading mobile development initiatives for Asyeh ERP and Lockstop embedded systems using React Native, implementing complex UI components, navigation flows, and sophisticated map integrations.",
                  "Contributed to Algoras (React) and Funelia (Next.js) projects, optimizing form logic, resolving critical UI issues, and enhancing responsive layout implementations.",
                  "Spearheading performance optimization initiatives for Lockstop and DoLife platforms, achieving significant improvements in stability, load times, and user experience across web and mobile platforms."
                ].map((achievement, index) => (
                  <div key={index} className="flex items-start gap-4 group">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 transition-colors duration-300">
                      <div className="w-3 h-3 bg-blue-600 rounded-full group-hover:bg-white transition-colors duration-300"></div>
                    </div>
                    <p className="text-slate-600 leading-relaxed text-lg">{achievement}</p>
                  </div>
                ))}
              </div>

              <div className="border-t border-blue-200 pt-8">
                <h4 className="text-xl font-bold text-slate-800 mb-4">Technology Stack</h4>
                <div className="flex flex-wrap gap-3">
                  {['React', 'Next.js', 'React Native', 'JavaScript', 'TypeScript', 'Git', 'UI/UX', 'Testing'].map((tech, index) => (
                    <span key={index} className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg text-sm font-medium border border-blue-200 hover:bg-blue-600 hover:text-white transition-all duration-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className="text-4xl lg:text-5xl font-bold mb-4 text-slate-800"
              onMouseEnter={() => handleMouseEnter('text')}
              onMouseLeave={handleMouseLeave}
            >
              Featured Projects
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className={`bg-white rounded-xl p-8 border shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 group ${project.highlight ? 'border-blue-200 bg-gradient-to-br from-blue-50 to-white' : 'border-slate-200'
                  }`}
                style={{ animationDelay: `${index * 0.1}s` }}
                onMouseEnter={() => handleMouseEnter('button')}
                onMouseLeave={handleMouseLeave}
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className={`text-xl font-bold mb-2 ${project.highlight ? 'text-blue-600' : 'text-slate-800'}`}>
                    {project.title}
                  </h3>
                  <span className={`text-xs px-3 py-1 rounded-full font-medium ${project.status === 'Completed' ? 'bg-green-100 text-green-700' :
                      project.status === 'In Development' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-blue-100 text-blue-700'
                    }`}>
                    {project.status}
                  </span>
                </div>

                <p className="text-slate-600 mb-6 leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="bg-slate-100 text-slate-700 px-3 py-1 rounded-lg text-sm font-medium border border-slate-200 hover:bg-slate-800 hover:text-white transition-all duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="text-sm text-slate-500 border-t border-slate-200 pt-4 font-medium">
                  {project.period}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className="text-4xl lg:text-5xl font-bold mb-4 text-slate-800"
              onMouseEnter={() => handleMouseEnter('text')}
              onMouseLeave={handleMouseLeave}
            >
              Let's Connect
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
            <p
              className="text-xl text-slate-600 mt-6"
              onMouseEnter={() => handleMouseEnter('text')}
              onMouseLeave={handleMouseLeave}
            >
              Ready to discuss your next project or explore opportunities
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              {[
                { icon: Mail, title: 'Email', value: 'mohammadabubakerpk@gmail.com' },
                { icon: Phone, title: 'Phone', value: '+92-311-4723588' },
                { icon: MapPin, title: 'Location', value: 'Lahore, Pakistan' }
              ].map((contact, index) => (
                <div
                  key={index}
                  className="flex items-center gap-6 p-6 bg-slate-50 rounded-xl border border-slate-200 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                  onMouseEnter={() => handleMouseEnter('button')}
                  onMouseLeave={handleMouseLeave}
                >
                  <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                    <contact.icon size={28} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-800">{contact.title}</h3>
                    <p className="text-slate-600 font-medium">{contact.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-8 border border-blue-100 shadow-lg">
              <h3 className="text-2xl font-bold mb-6 text-slate-800">Professional Links</h3>
              <div className="space-y-4">
                {[
                  { icon: Linkedin, title: 'LinkedIn Profile', url: 'https://linkedin.com/in/abubaker-naeem' },
                  { icon: Github, title: 'GitHub Profile', url: 'https://github.com/Abubaker006' },
                  { icon: Globe, title: 'Personal Website', url: 'https://abubaker-naeem.netlify.app' }
                ].map((link, index) => (
                  <a
                    key={index}
                    href={link.url}
                    target='_blank'
                    className="flex items-center gap-4 text-slate-700 hover:text-blue-600 transition-all duration-300 p-3 rounded-lg hover:bg-white hover:shadow-md group"
                    onMouseEnter={() => handleMouseEnter('button')}
                    onMouseLeave={handleMouseLeave}
                  >
                    <link.icon size={24} />
                    <span className="font-medium">{link.title}</span>
                    <ExternalLink size={18} className="ml-auto group-hover:translate-x-1 transition-transform" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-800 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-slate-400 text-lg">
            © 2025 Muhammad Abubaker Naeem. Crafted with precision and modern web technologies.
          </p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
                @keyframes float-delay {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }

        @keyframes float-delay-2 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-float-delay {
          animation: float-delay 7s ease-in-out infinite;
        }

        .animate-float-delay-2 {
          animation: float-delay-2 8s ease-in-out infinite;
        }

        .animate-slide-up {
          animation: slideUp 1s ease-out;
        }

        @keyframes slideUp {
          from {
            transform: translateY(20px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        .animate-fade-in {
          animation: fadeIn 0.5s ease-in-out;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default Portfolio;
