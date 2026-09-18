import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code, Brain, Sparkles, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const skills = [
    {
      icon: <Brain className="w-6 h-6" />,
      title: 'AI & Machine Learning',
      description: 'Building intelligent systems that learn and adapt to solve complex problems.'
    },
    {
      icon: <Code className="w-6 h-6" />,
      title: 'Full-Stack Development',
      description: 'Creating robust web applications with modern frameworks and best practices.'
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: 'Brand & Design',
      description: 'Crafting memorable brand identities that resonate with target audiences.'
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Digital Strategy',
      description: 'Data-driven approaches to maximize online presence and engagement.'
    }
  ];

  return (
    <div className="page-about">
      <section className="about-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="page-title">About Fernace Labs Private Ltd</h1>
            <p className="page-description">
              Behind the pseudonym is Subro Ghose (Shubrhajyoti Ghose Biswas), a developer and strategist passionate about creating meaningful digital solutions.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="about-content" ref={ref}>
        <div className="container">
          <div className="about-grid">
            <motion.div
              className="about-story"
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="about-section-title">The Journey</h2>
              <div className="about-text">
                <p>
                  My journey into technology started with a simple question: How can we use innovation to solve real problems? Over the years, I've worked with startups, established businesses, and everything in between.
                </p>
                <p>
                  What drives me is the intersection of artificial intelligence and human needs. I believe technology should be accessible, meaningful, and transformative. Whether it's building an AI receptionist that handles customer inquiries 24/7 or creating a beautiful e-commerce platform that drives sales, every project is an opportunity to make a difference.
                </p>
                <p>
                  Fernace Labs Private Ltd helps businesses leverage cutting-edge technology to streamline operations, increase revenue, and establish strong online presences. Our approach combines technical expertise with strategic thinking to deliver solutions that truly matter.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="about-image"
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ duration: 0.6 }}
            >
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80"
                alt="Technology workspace"
                className="about-main-image"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="about-skills">
        <div className="container">
          <motion.h2
            className="about-section-title"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
          >
            Core Expertise
          </motion.h2>
          <div className="about-skills-grid">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                className="about-skill-card"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="about-skill-icon">{skill.icon}</div>
                <h3 className="about-skill-title">{skill.title}</h3>
                <p className="about-skill-description">{skill.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-cta">
        <div className="container">
          <motion.div
            className="about-cta-card"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="about-cta-title">Let's Work Together</h2>
            <p className="about-cta-description">
              Interested in collaborating on your next project? I'd love to hear about your vision and explore how we can bring it to life.
            </p>
            <Link to="/contact" className="about-cta-button">
              Get in Touch
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
