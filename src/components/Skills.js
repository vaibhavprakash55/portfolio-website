import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  FaPython, FaJava, FaDatabase, FaHtml5, FaCss3Alt, FaJs, 
  FaGitAlt, FaGithub, FaChartBar, FaServer 
} from 'react-icons/fa';
import { SiFlask, SiPowerbi } from 'react-icons/si';

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const skills = [
    { name: 'Python', icon: <FaPython />, level: 85, color: 'from-blue-500 to-blue-600' },
    { name: 'Flask', icon: <SiFlask />, level: 80, color: 'from-gray-600 to-gray-700' },
    { name: 'API Integration', icon: <FaServer />, level: 75, color: 'from-green-500 to-green-600' },
    { name: 'PowerBI', icon: <SiPowerbi />, level: 70, color: 'from-yellow-500 to-yellow-600' },
    { name: 'MySQL', icon: <FaDatabase />, level: 80, color: 'from-orange-500 to-orange-600' },
    { name: 'HTML', icon: <FaHtml5 />, level: 90, color: 'from-red-500 to-red-600' },
    { name: 'CSS', icon: <FaCss3Alt />, level: 85, color: 'from-blue-500 to-blue-600' },
    { name: 'JavaScript', icon: <FaJs />, level: 75, color: 'from-yellow-400 to-yellow-500' },
    { name: 'Git', icon: <FaGitAlt />, level: 80, color: 'from-orange-500 to-orange-600' },
    { name: 'GitHub', icon: <FaGithub />, level: 85, color: 'from-gray-700 to-gray-800' },
  ];

  const categories = [
    {
      title: "Programming Languages",
      skills: skills.filter(skill => ['Python', 'Java'].includes(skill.name)),
      color: "from-blue-500 to-purple-600"
    },
    {
      title: "Web Technologies",
      skills: skills.filter(skill => ['HTML', 'CSS', 'JavaScript'].includes(skill.name)),
      color: "from-green-500 to-blue-600"
    },
    {
      title: "Databases & Tools",
      skills: skills.filter(skill => ['MySQL', 'PowerBI'].includes(skill.name)),
      color: "from-orange-500 to-red-600"
    },
    {
      title: "Development Tools",
      skills: skills.filter(skill => ['Git', 'GitHub', 'Flask', 'API Integration'].includes(skill.name)),
      color: "from-purple-500 to-pink-600"
    }
  ];

  return (
    <section id="skills" className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive overview of my technical expertise and proficiency levels
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {categories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className={`w-16 h-16 rounded-lg bg-gradient-to-r ${category.color} flex items-center justify-center text-white text-2xl mb-4 mx-auto`}>
                {category.skills[0]?.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">
                {category.title}
              </h3>
              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">{skill.name}</span>
                      <span className="text-sm text-gray-500">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1, delay: 0.5 + categoryIndex * 0.1 + skillIndex * 0.05 }}
                        className={`h-2 rounded-full bg-gradient-to-r ${skill.color}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Individual Skills with Icons */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
              whileHover={{ scale: 1.1, y: -5 }}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 text-center group"
            >
              <div className={`w-16 h-16 rounded-lg bg-gradient-to-r ${skill.color} flex items-center justify-center text-white text-3xl mb-4 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                {skill.icon}
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">{skill.name}</h4>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={inView ? { width: `${skill.level}%` } : {}}
                  transition={{ duration: 1, delay: 1.2 + index * 0.1 }}
                  className={`h-2 rounded-full bg-gradient-to-r ${skill.color}`}
                />
              </div>
              <p className="text-sm text-gray-500 mt-2">{skill.level}%</p>
            </motion.div>
          ))}
        </div>

        {/* Additional Skills Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="mt-16 text-center"
        >
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Always Learning & Growing
            </h3>
            <p className="text-lg text-gray-600 mb-6">
              I'm constantly expanding my skill set and exploring new technologies. 
              Currently focused on mastering React, Node.js, and advanced web development concepts.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <span className="px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                React (Learning)
              </span>
              <span className="px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                Node.js (Learning)
              </span>
              <span className="px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                Advanced Web Development (Learning)
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
