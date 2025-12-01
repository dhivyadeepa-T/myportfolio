import { Award, BookOpen, FileText } from "lucide-react";
import { motion } from "framer-motion";

const Certificates = () => {
  const items = [
    {
      icon: BookOpen,
      title: "LearnKonnect Full-Stack Bootcamp",
      description: "Completed comprehensive bootcamp covering HTML, CSS, JavaScript, PHP, and WordPress",
      type: "Course",
    },
    {
      icon: Award,
      title: "Symposium Participation - HIT 2025",
      description: "Participated in code debugging, technical quiz, and paper presentation at Hindusthan Institute of Technology",
      type: "Event",
    },
    {
      icon: FileText,
      title: "Published Research Paper",
      description: '"Smart Patient Monitoring using AI & IoT with NextGen Healthcare Framework" - Bannari Amman Conference (2025)',
      type: "Publication",
    },
  ];

  return (
    <section id="certificates" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        {/* Heading */}
        <motion.h2
          className="text-3xl md:text-5xl font-heading font-bold text-center mb-4"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Courses & Achievements
        </motion.h2>

        <motion.div
          className="h-1 w-24 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mb-16"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        />

        {/* Certificates Grid */}
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">
          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                className="bg-secondary p-6 rounded-2xl border border-border shadow-lg hover:shadow-xl hover:border-primary/50 transition-all group"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.2 }} // Sequential appearance
              >
                <div className="mb-4">
                  <div className="inline-flex p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors mb-4">
                    <Icon className="text-primary" size={32} />
                  </div>
                  <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-xs font-semibold rounded-full mb-3">
                    {item.type}
                  </span>
                  <h3 className="text-lg font-heading font-bold mb-2 text-foreground">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
