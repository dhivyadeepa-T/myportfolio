import { ExternalLink, Code } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const Projects = () => {
  const projects = [
    {
      title: "Recreated Website",
      description:
        "Developed a feature-equivalent replica of an existing website using modern web technologies.",
      technologies: ["HTML", "CSS", "JavaScript"],
      link: "https://dhivya.unaux.com/?i=1",
    },
    {
      title: "Company Website",
      description:
        "Developed a complete company website from scratch including service pages and responsive design.",
      technologies: ["WordPress"],
      link: "https://bmesolution.liveblog365.com/?i=1",
    },
    {
      title: "Temple Website",
      description:
        "Built a comprehensive temple website with information about the temple, events, and services.",
      technologies: ["HTML", "CSS", "JavaScript"],
      link: "http://www.pattanarkaruppanar.com/",
    },
    {
      title: "Water Treatment Planning",
      description:
        "Developed a water treatment planning application with interactive features and data visualization.",
      technologies: ["React", "JavaScript"],
      link: "https://dwst-two.vercel.app/",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-3xl md:text-5xl font-heading font-bold text-center mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Featured Projects
        </motion.h2>

        <motion.div
          className="h-1 w-24 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mb-16"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        />

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="bg-card p-8 rounded-2xl border border-border shadow-lg hover:shadow-xl hover:border-primary/50 transition-all group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="mb-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                    <Code className="text-primary" size={28} />
                  </div>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    <ExternalLink size={24} />
                  </a>
                </div>
                <h3 className="text-2xl font-heading font-bold mb-3 text-foreground">
                  {project.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-secondary text-foreground rounded-full text-sm font-medium border border-border"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a href={project.link} target="_blank" rel="noopener noreferrer">
                <Button
                  variant="secondary"
                  className="w-full font-semibold group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                >
                  View Project
                  <ExternalLink size={16} className="ml-2" />
                </Button>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
