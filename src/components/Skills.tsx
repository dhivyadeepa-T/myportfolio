import { Code, Users, Clock, Target, MessageSquare, Zap } from "lucide-react";
import { motion } from "framer-motion";

const Skills = () => {
  const techSkills = [
    "HTML", "CSS", "JavaScript", "React", "PHP", "Python", "Java",
    "WordPress", "Bootstrap", "XAMPP", "Git", "GitHub",
    "Responsive Web Design", "UI/UX fundamentals", "Web Hosting"
  ];

  const softSkills = [
    { name: "Teamwork", icon: Users },
    { name: "Time Management", icon: Clock },
    { name: "Leadership", icon: Target },
    { name: "Effective Communication", icon: MessageSquare },
    { name: "Fast Learner", icon: Zap },
  ];

  return (
    <section id="skills" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-3xl md:text-5xl font-heading font-bold text-center mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Skills & Expertise
        </motion.h2>

        <motion.div
          className="h-1 w-24 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mb-16"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        />

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
          {/* Technical Skills */}
          <motion.div
            className="bg-card p-8 rounded-2xl border border-border shadow-lg"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Code className="text-primary" size={28} />
              </div>
              <h3 className="text-2xl font-heading font-bold">Technical Skills</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {techSkills.map((skill, index) => (
                <motion.span
                  key={skill}
                  className="px-4 py-2 bg-secondary text-foreground rounded-full text-sm font-medium border border-border hover:border-primary hover:bg-primary/10 transition-all cursor-default"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Soft Skills */}
          <motion.div
            className="bg-card p-8 rounded-2xl border border-border shadow-lg"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-accent/10 rounded-lg">
                <Users className="text-accent" size={28} />
              </div>
              <h3 className="text-2xl font-heading font-bold">Soft Skills</h3>
            </div>
            <div className="space-y-4">
              {softSkills.map((skill, index) => {
                const Icon = skill.icon;
                return (
                  <motion.div
                    key={skill.name}
                    className="flex items-center gap-4 p-4 bg-secondary rounded-xl border border-border hover:border-accent hover:bg-accent/5 transition-all"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <div className="p-2 bg-accent/10 rounded-lg">
                      <Icon className="text-accent" size={20} />
                    </div>
                    <span className="font-medium text-foreground">{skill.name}</span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
