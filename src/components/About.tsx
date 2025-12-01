import { motion } from "framer-motion";

const About = () => {
  return (
    <motion.section
      id="about"
      className="py-20 bg-card"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          
          {/* Heading */}
          <motion.h2
            className="text-3xl md:text-5xl font-heading font-bold mb-4"
            variants={{
              hidden: { opacity: 0, y: 50 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
            }}
          >
            Professional Summary
          </motion.h2>

          {/* Divider */}
          <motion.div
            className="h-1 w-24 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mb-12"
            variants={{
              hidden: { scaleX: 0 },
              visible: { scaleX: 1, transition: { duration: 0.6, delay: 0.2 } },
            }}
          />

          {/* Content */}
          <motion.div
            className="bg-secondary p-8 rounded-2xl border border-border shadow-lg"
            variants={{
              hidden: { opacity: 0, y: 50 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.4 } },
            }}
          >
            <p className="text-lg text-foreground leading-relaxed">
              I create responsive, accessible, and future-ready websites that support both user
              needs and business goals. My approach blends structured layout planning, design
              clarity, and advanced development techniques to deliver interfaces that are clean,
              reliable, and engaging. With a strong focus on usability and performance, I build
              web solutions that improve user journeys and enhance overall digital presence.
            </p>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default About;
