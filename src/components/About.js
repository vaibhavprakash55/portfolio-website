import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaCode, FaGraduationCap, FaHeart, FaLightbulb } from 'react-icons/fa';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const features = [
    {
      icon: <FaCode className="text-3xl text-primary-600" />,
      title: "Passionate Coder",
      description: "Love turning ideas into reality through clean, efficient code."
    },
    {
      icon: <FaGraduationCap className="text-3xl text-primary-600" />,
      title: "Continuous Learner",
      description: "Always eager to learn new technologies and improve my skills."
    },
    {
      icon: <FaLightbulb className="text-3xl text-primary-600" />,
      title: "Problem Solver",
      description: "Enjoy tackling complex challenges with innovative solutions."
    },
    {
      icon: <FaHeart className="text-3xl text-primary-600" />,
      title: "Team Player",
      description: "Believe in collaboration and sharing knowledge with others."
    }
  ];

  return (
    <section id="about" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get to know me better and understand what drives my passion for technology
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Photo Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative">
              {/* Placeholder for profile photo */}
              <div className="w-80 h-80 mx-auto bg-gradient-to-br from-primary-200 to-purple-200 rounded-full flex items-center justify-center shadow-2xl">
                <div className="text-center">
                  <div className="text-6xl text-white mb-2">👨‍💻</div>
                  <p className="text-primary-700 font-semibold">Profile Photo</p>
                  <p className="text-primary-600 text-sm">(Replace with your photo)</p>
                </div>
              </div>
              
              {/* Floating elements around photo */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -top-4 -right-4 w-8 h-8 bg-yellow-400 rounded-full opacity-80"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute -bottom-4 -left-4 w-6 h-6 bg-pink-400 rounded-full opacity-80"
              />
            </div>
          </motion.div>

          {/* Text Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Hello! I'm Vaibhav Prakash
            </h3>
            
            <p className="text-lg text-gray-700 leading-relaxed">
              I'm a passionate B.Tech CSE student at GLA University with a strong foundation in 
              programming and web development. My journey in technology began with a curiosity to understand how things work, 
              and it has evolved into a deep passion for creating meaningful applications that solve real-world problems.
            </p>
            
            <p className="text-lg text-gray-700 leading-relaxed">
              Currently, I'm pursuing my Computer Science degree while actively building projects and 
              mastering modern web technologies. I believe in writing clean, maintainable code and 
              continuously learning from every project I work on.
            </p>

            <div className="pt-6">
              <h4 className="text-xl font-semibold text-gray-900 mb-4">What drives me:</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                    className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-300"
                  >
                    <div className="flex-shrink-0 mt-1">
                      {feature.icon}
                    </div>
                    <div>
                      <h5 className="font-semibold text-gray-900 mb-1">{feature.title}</h5>
                      <p className="text-gray-600 text-sm">{feature.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
