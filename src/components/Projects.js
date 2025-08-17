import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGithub, FaExternalLinkAlt, FaCode, FaDatabase, FaChartBar } from 'react-icons/fa';
import { SiFlask, SiPython } from 'react-icons/si';

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const projects = [
    {
      id: 1,
      title: "Weather App",
      description: "A weather application that integrates with external APIs to provide real-time weather information, forecasts, and location-based services.",
      image: "🌤️",
      technologies: ["Python", "API Integration", "Flask", "JSON"],
      githubUrl: "#",
      liveUrl: "#",
      icon: <FaCode className="text-2xl" />
    },
    {
      id: 2,
      title: "Task Management Tool",
      description: "Web-based task management application with user authentication, task creation, progress tracking, and team collaboration features.",
      image: "✅",
      technologies: ["Python", "Flask", "MySQL", "JavaScript"],
      githubUrl: "#",
      liveUrl: "#",
      icon: <SiPython className="text-2xl" />
    },
    {
      id: 3,
      title: "Land Area Converter Calculator",
      description: "A comprehensive calculator application for converting between different land area units with a user-friendly interface and accurate calculations.",
      image: "🧮",
      technologies: ["Python", "Tkinter", "GUI", "Mathematics"],
      githubUrl: "#",
      liveUrl: "#",
      icon: <FaCode className="text-2xl" />
    },
    {
      id: 4,
      title: "Portfolio Website",
      description: "Modern, responsive portfolio website built with React and TailwindCSS. Features smooth animations, dark mode, and mobile-first design.",
      image: "💼",
      technologies: ["React", "TailwindCSS", "JavaScript", "Responsive Design"],
      githubUrl: "#",
      liveUrl: "#",
      icon: <FaCode className="text-2xl" />
    },
    {
      id: 5,
      title: "Restaurant Website",
      description: "A beautiful and functional restaurant website with menu display, online ordering system, and customer reviews.",
      image: "🍽️",
      technologies: ["HTML", "CSS", "JavaScript", "Responsive Design"],
      githubUrl: "#",
      liveUrl: "#",
      icon: <FaCode className="text-2xl" />
    },
    {
      id: 6,
      title: "Stock Market Dashboard",
      description: "Interactive dashboard for tracking stock market data with real-time updates, charts, and portfolio management features.",
      image: "📈",
      technologies: ["Python", "Data Analysis", "Charts", "API Integration"],
      githubUrl: "#",
      liveUrl: "#",
      icon: <FaChartBar className="text-2xl" />
    },
    {
      id: 7,
      title: "Weather Bot",
      description: "An intelligent chatbot that provides weather information, forecasts, and weather-related recommendations through natural language processing.",
      image: "🤖",
      technologies: ["Python", "Chatbot", "API Integration", "NLP"],
      githubUrl: "#",
      liveUrl: "#",
      icon: <FaCode className="text-2xl" />
    }
  ];

  const handleProjectClick = (url, type) => {
    if (url === "#") {
      alert(`${type} link will be implemented here. This is a demo project.`);
    } else {
      window.open(url, '_blank');
    }
  };

  return (
    <section id="projects" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            My <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A showcase of my work, demonstrating my skills and passion for creating meaningful applications
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="card group overflow-hidden"
            >
              {/* Project Image */}
              <div className="relative h-48 bg-gradient-to-br from-primary-100 to-purple-100 flex items-center justify-center overflow-hidden">
                <div className="text-8xl group-hover:scale-110 transition-transform duration-500">
                  {project.image}
                </div>
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Technology Icon */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg">
                  {project.icon}
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors duration-300">
                  {project.title}
                </h3>
                
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-primary-100 text-primary-700 text-xs font-medium rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleProjectClick(project.githubUrl, 'GitHub')}
                    className="flex-1 bg-gray-800 hover:bg-gray-900 text-white py-2 px-4 rounded-lg transition-colors duration-300 flex items-center justify-center gap-2"
                  >
                    <FaGithub />
                    View Code
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleProjectClick(project.liveUrl, 'Live Demo')}
                    className="flex-1 bg-primary-600 hover:bg-primary-700 text-white py-2 px-4 rounded-lg transition-colors duration-300 flex items-center justify-center gap-2"
                  >
                    <FaExternalLinkAlt />
                    Live Demo
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary-50 to-purple-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Have a Project in Mind?
            </h3>
            <p className="text-lg text-gray-600 mb-6">
              I'm always interested in new opportunities and exciting projects. 
              Let's discuss how we can work together to bring your ideas to life.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                const contactSection = document.querySelector('#contact');
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="btn-primary"
            >
              Let's Talk
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
